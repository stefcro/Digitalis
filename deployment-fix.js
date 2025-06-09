#!/usr/bin/env node

import { existsSync, cpSync, rmSync } from 'fs';
import { join } from 'path';

console.log('Fixing deployment structure...');

const distDir = './dist';
const publicDir = './dist/public';

// Check if the problematic structure exists
if (existsSync(publicDir)) {
  console.log('Found dist/public directory - moving files to dist root');
  
  // Copy all files from dist/public to dist
  const items = ['index.html', 'assets'];
  
  items.forEach(item => {
    const src = join(publicDir, item);
    const dest = join(distDir, item);
    
    if (existsSync(src)) {
      if (existsSync(dest)) {
        rmSync(dest, { recursive: true, force: true });
      }
      cpSync(src, dest, { recursive: true });
      console.log(`Moved ${item} to dist root`);
    }
  });
  
  // Remove the public directory
  rmSync(publicDir, { recursive: true, force: true });
  console.log('Removed dist/public directory');
  
  console.log('Deployment structure fixed successfully');
} else {
  console.log('No deployment structure issues found');
}