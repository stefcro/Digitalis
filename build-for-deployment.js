#!/usr/bin/env node

import { execSync } from 'child_process';
import { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log('🔨 Building for deployment...');

try {
  // Run vite build only (faster)
  console.log('Building frontend...');
  execSync('npx vite build', { stdio: 'inherit', cwd: __dirname });
  
  // Build server
  console.log('Building server...');
  execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist', { stdio: 'inherit', cwd: __dirname });
  
  // Check if dist/public exists and copy files
  const publicDir = join(__dirname, 'dist', 'public');
  const distDir = join(__dirname, 'dist');
  
  if (existsSync(publicDir)) {
    console.log('📁 Moving files from dist/public to dist for static deployment...');
    
    function copyRecursive(src, dest) {
      const items = readdirSync(src);
      
      for (const item of items) {
        const srcPath = join(src, item);
        const destPath = join(dest, item);
        
        if (statSync(srcPath).isDirectory()) {
          if (!existsSync(destPath)) {
            mkdirSync(destPath, { recursive: true });
          }
          copyRecursive(srcPath, destPath);
        } else {
          copyFileSync(srcPath, destPath);
        }
      }
    }
    
    copyRecursive(publicDir, distDir);
    console.log('✅ Files copied successfully');
  }
  
  console.log('🚀 Build completed successfully!');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}