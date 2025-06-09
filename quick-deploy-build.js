#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, cpSync, rmSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

console.log('Creating deployment build...');

// Clean existing build
if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true });
}

try {
  // Build frontend only (faster approach)
  console.log('Building frontend assets...');
  execSync('npx vite build --mode production', { 
    stdio: 'pipe',
    timeout: 120000 // 2 minute timeout
  });
  
  console.log('Frontend build completed');
  
  // Check current structure
  const publicDir = 'dist/public';
  const rootDir = 'dist';
  
  if (existsSync(publicDir)) {
    console.log('Restructuring files for static deployment...');
    
    // Get all items in public directory
    const items = readdirSync(publicDir);
    
    // Move each item to root
    items.forEach(item => {
      const srcPath = join(publicDir, item);
      const destPath = join(rootDir, item);
      
      if (existsSync(destPath)) {
        rmSync(destPath, { recursive: true, force: true });
      }
      
      cpSync(srcPath, destPath, { recursive: true });
      console.log(`Moved ${item} to root`);
    });
    
    // Remove public directory
    rmSync(publicDir, { recursive: true, force: true });
    console.log('Removed dist/public directory');
  }
  
  // Build server separately
  console.log('Building server...');
  execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outfile=dist/server.js', {
    stdio: 'pipe'
  });
  
  console.log('Server build completed');
  
  // Show final structure
  console.log('\nDeployment files:');
  const finalFiles = readdirSync('dist');
  finalFiles.forEach(file => {
    const filePath = join('dist', file);
    const isDir = statSync(filePath).isDirectory();
    console.log(`  ${isDir ? '📁' : '📄'} ${file}`);
  });
  
  console.log('\nDeployment build successful!');
  console.log('Files are now properly structured for static deployment.');
  
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}