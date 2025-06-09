#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync, rmSync } from 'fs';
import { join, resolve } from 'path';

console.log('Starting deployment build process...');

// Clean previous build
if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true });
  console.log('Cleaned previous build');
}

try {
  // Build frontend with vite - produces files in dist/public
  console.log('Building frontend assets...');
  execSync('npx vite build --mode production', { stdio: 'inherit' });
  
  // Build server
  console.log('Building server...');
  execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist', { stdio: 'inherit' });
  
  // Fix directory structure for static deployment
  const publicDir = resolve('dist/public');
  const rootDir = resolve('dist');
  
  if (existsSync(publicDir)) {
    console.log('Restructuring files for deployment...');
    
    // Move all files from dist/public to dist root
    const files = readdirSync(publicDir);
    
    files.forEach(file => {
      const srcPath = join(publicDir, file);
      const destPath = join(rootDir, file);
      
      if (statSync(srcPath).isDirectory()) {
        // Copy directory recursively
        const copyDir = (src, dest) => {
          if (!existsSync(dest)) mkdirSync(dest, { recursive: true });
          const items = readdirSync(src);
          items.forEach(item => {
            const srcItem = join(src, item);
            const destItem = join(dest, item);
            if (statSync(srcItem).isDirectory()) {
              copyDir(srcItem, destItem);
            } else {
              copyFileSync(srcItem, destItem);
            }
          });
        };
        copyDir(srcPath, destPath);
      } else {
        copyFileSync(srcPath, destPath);
      }
      console.log(`Moved ${file} to root`);
    });
    
    // Remove the public directory
    rmSync(publicDir, { recursive: true, force: true });
    console.log('Removed dist/public directory');
  }
  
  // Verify final structure
  console.log('\nFinal build structure:');
  const finalFiles = readdirSync(rootDir);
  finalFiles.forEach(file => {
    const filePath = join(rootDir, file);
    const isDir = statSync(filePath).isDirectory();
    console.log(`  ${isDir ? '📁' : '📄'} ${file}`);
  });
  
  console.log('\nDeployment build completed successfully!');
  console.log('Files are now properly structured for static deployment.');
  
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}