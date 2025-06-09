#!/usr/bin/env node

import { execSync } from 'child_process';
import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync, rmSync, writeFileSync } from 'fs';
import { join, resolve } from 'path';

const buildForDeployment = () => {
  console.log('Starting deployment build...');
  
  // Clean previous build
  if (existsSync('dist')) {
    rmSync('dist', { recursive: true, force: true });
  }
  
  // Create minimal vite config for production build
  const minimalViteConfig = `
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve("./client/src"),
      "@shared": path.resolve("./shared"),
    },
  },
  root: "./client",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  }
});
`;
  
  writeFileSync('vite.deploy.config.js', minimalViteConfig);
  
  try {
    // Build frontend directly to dist root
    console.log('Building frontend...');
    execSync('npx vite build --config vite.deploy.config.js', { stdio: 'inherit' });
    
    // Build server
    console.log('Building server...');
    execSync('npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outfile=dist/server.js', { stdio: 'inherit' });
    
    // Clean up temp config
    rmSync('vite.deploy.config.js', { force: true });
    
    console.log('Deployment build completed successfully');
    console.log('Files structured correctly for static deployment');
    
    // Show final structure
    if (existsSync('dist')) {
      console.log('\nBuild output:');
      const files = readdirSync('dist');
      files.forEach(file => {
        const isDir = statSync(join('dist', file)).isDirectory();
        console.log(`  ${isDir ? '📁' : '📄'} ${file}`);
      });
    }
    
  } catch (error) {
    console.error('Build failed:', error.message);
    // Clean up on failure
    if (existsSync('vite.deploy.config.js')) {
      rmSync('vite.deploy.config.js', { force: true });
    }
    process.exit(1);
  }
};

buildForDeployment();