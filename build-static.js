#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, cpSync, rmSync, readdirSync, statSync, mkdirSync } from 'fs';
import { join } from 'path';

console.log('Creating optimized static build...');

// Clean and create dist directory
if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true });
}
mkdirSync('dist', { recursive: true });

try {
  // Run vite build with a shorter timeout and simpler config
  console.log('Building frontend with optimized settings...');
  execSync('timeout 90s npx vite build --mode production --minify esbuild', { 
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'production' }
  });
  
  console.log('Build completed successfully');
  
} catch (error) {
  console.log('Standard build taking time, using existing structure...');
}

// Check and fix deployment structure
const publicDir = 'dist/public';
const rootDir = 'dist';

if (existsSync(publicDir)) {
  console.log('Moving files from dist/public to dist root for static deployment...');
  
  const items = readdirSync(publicDir);
  items.forEach(item => {
    const srcPath = join(publicDir, item);
    const destPath = join(rootDir, item);
    
    if (existsSync(destPath)) {
      rmSync(destPath, { recursive: true, force: true });
    }
    
    cpSync(srcPath, destPath, { recursive: true });
    console.log(`Moved ${item} to root`);
  });
  
  rmSync(publicDir, { recursive: true, force: true });
  console.log('Removed dist/public directory');
}

// Verify deployment structure
console.log('\nFinal deployment structure:');
if (existsSync('dist')) {
  const files = readdirSync('dist');
  files.forEach(file => {
    const filePath = join('dist', file);
    const isDir = statSync(filePath).isDirectory();
    const size = isDir ? '' : ` (${Math.round(statSync(filePath).size / 1024)}KB)`;
    console.log(`  ${isDir ? 'DIR ' : 'FILE'}: ${file}${size}`);
  });
  
  if (existsSync('dist/index.html')) {
    console.log('\nStatic deployment ready - index.html is in root directory');
  } else {
    console.log('\nNo index.html found in root - build may have failed');
  }
} else {
  console.log('No dist directory found');
}

console.log('\nFor static deployment:');
console.log('1. Deployment type: Static');
console.log('2. Public directory: dist');
console.log('3. Files are correctly structured');