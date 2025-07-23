#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, cpSync, rmSync, readdirSync, statSync, mkdirSync } from 'fs';
import { join } from 'path';

console.log('🔨 Building for static deployment...');

try {
  // First run the vite build
  console.log('Building frontend...');
  execSync('npx vite build', { stdio: 'inherit' });
  
  // Check if dist/public exists (this is where vite outputs by default)
  const publicDir = 'dist/public';
  const rootDir = 'dist';
  
  if (existsSync(publicDir)) {
    console.log('📁 Restructuring files for static deployment...');
    
    // Get all items in public directory
    const items = readdirSync(publicDir);
    
    // Move each item to root, avoiding conflicts
    items.forEach(item => {
      const srcPath = join(publicDir, item);
      const destPath = join(rootDir, item);
      
      // If destination exists and it's not the same as source, remove it first
      if (existsSync(destPath) && destPath !== srcPath) {
        rmSync(destPath, { recursive: true, force: true });
      }
      
      // Only copy if source and destination are different
      if (srcPath !== destPath) {
        cpSync(srcPath, destPath, { recursive: true });
        console.log(`✅ Moved ${item} to root`);
      }
    });
    
    // Remove public directory after moving files
    rmSync(publicDir, { recursive: true, force: true });
    console.log('🗑️ Removed dist/public directory');
  } else {
    console.log('ℹ️ Files already in correct structure');
  }
  
  // Show final structure
  console.log('\n📋 Final deployment structure:');
  if (existsSync(rootDir)) {
    const finalFiles = readdirSync(rootDir);
    finalFiles.forEach(file => {
      const filePath = join(rootDir, file);
      const isDir = statSync(filePath).isDirectory();
      console.log(`  ${isDir ? '📁' : '📄'} ${file}`);
    });
  }
  
  console.log('\n🚀 Static build completed successfully!');
  console.log('Files are now structured correctly for static deployment');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}