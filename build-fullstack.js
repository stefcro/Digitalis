#!/usr/bin/env node

import { execSync } from 'child_process';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log('🔨 Building full-stack application for deployment...');

try {
  // Build frontend
  console.log('Building frontend...');
  execSync('npx vite build', { stdio: 'inherit', cwd: __dirname });
  
  // Build server
  console.log('Building server...');
  execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist', { stdio: 'inherit', cwd: __dirname });
  
  console.log('🚀 Full-stack build completed successfully!');
  console.log('📦 Output: frontend in dist/public/, server in dist/index.js');
  console.log('🎯 Ready for Autoscale deployment');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}