#!/usr/bin/env node

import { spawn } from 'child_process';
import { existsSync, cpSync, rmSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const buildWithTimeout = (command, args, timeout = 90000) => {
  return new Promise((resolve, reject) => {
    const process = spawn(command, args, { stdio: 'inherit' });
    
    const timer = setTimeout(() => {
      process.kill('SIGTERM');
      reject(new Error('Build timeout'));
    }, timeout);
    
    process.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(`Process exited with code ${code}`));
    });
  });
};

const main = async () => {
  console.log('Starting deployment build fix...');
  
  // Clean existing build
  if (existsSync('dist')) {
    rmSync('dist', { recursive: true, force: true });
  }
  
  try {
    // Build with timeout
    console.log('Building application...');
    await buildWithTimeout('npm', ['run', 'build']);
    
    console.log('Build completed, fixing structure...');
    
  } catch (error) {
    if (error.message === 'Build timeout') {
      console.log('Build timed out, checking partial results...');
    } else {
      console.error('Build error:', error.message);
    }
  }
  
  // Fix structure regardless of build status
  const publicDir = 'dist/public';
  const rootDir = 'dist';
  
  if (existsSync(publicDir)) {
    console.log('Found dist/public - restructuring for deployment...');
    
    try {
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
      console.log('Structure fixed for static deployment');
      
      // Show final structure
      console.log('\nDeployment structure:');
      const files = readdirSync(rootDir);
      files.forEach(file => {
        const isDir = statSync(join(rootDir, file)).isDirectory();
        console.log(`  ${isDir ? 'DIR' : 'FILE'}: ${file}`);
      });
      
    } catch (err) {
      console.error('Structure fix failed:', err.message);
    }
  } else {
    console.log('No dist/public found - structure may already be correct');
  }
};

main().catch(console.error);