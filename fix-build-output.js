#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, cpSync, rmSync, mkdirSync } from 'fs';

console.log('Creating optimized build for deployment...');

// Clean any existing build
if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true });
}

try {
  // Build with simplified output structure
  console.log('Building application...');
  
  // First run vite build which creates dist/public/
  execSync('npx vite build --outDir dist/public', { stdio: 'inherit' });
  
  // Then build server into dist/
  execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outfile=dist/index.js', { stdio: 'inherit' });
  
  // Move files from dist/public to dist root for static deployment
  if (existsSync('dist/public')) {
    console.log('Restructuring for static deployment...');
    
    // Copy index.html to root
    if (existsSync('dist/public/index.html')) {
      cpSync('dist/public/index.html', 'dist/index.html');
    }
    
    // Copy assets folder to root
    if (existsSync('dist/public/assets')) {
      cpSync('dist/public/assets', 'dist/assets', { recursive: true });
    }
    
    // Remove the public directory
    rmSync('dist/public', { recursive: true, force: true });
    
    console.log('Files restructured successfully');
  }
  
  console.log('Build completed - ready for deployment');
  
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}