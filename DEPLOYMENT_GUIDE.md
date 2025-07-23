# Deployment Guide for Digitalis Website

## Build Configuration Fixed

The deployment build structure has been optimized to work with static deployment services.

### Issue Resolved
- **Problem**: Vite was building to `dist/public/` but static deployment expected files in `dist/` root
- **Solution**: Created `build-for-static.js` script that restructures files after build

### How to Deploy

#### Option 1: Static Deployment (Recommended for Frontend-Only)
1. Run the build script:
   ```bash
   node build-for-static.js
   ```

2. The script will:
   - Build the frontend using Vite
   - Move all files from `dist/public/` to `dist/` root
   - Ensure `index.html` and `assets/` are in the correct location

3. Deploy the `dist/` folder to your static hosting service

#### Option 2: Full-Stack Deployment
If you need backend functionality (contact forms, API endpoints):
1. Change deployment type from "static" to "autoscale" in Replit
2. Use the standard `npm run build` command
3. The server will handle both frontend and backend

### Build Output Structure
After running `build-for-static.js`:
```
dist/
├── index.html          # Main HTML file
└── assets/            # CSS and JavaScript bundles
    ├── index-[hash].css
    └── index-[hash].js
```

### Key Files
- `build-for-static.js` - Main build script for static deployment
- `vite.config.ts` - Vite configuration (builds to dist/public by default)
- `dist/` - Final deployment directory

### Troubleshooting
- If build fails, check that Node.js dependencies are installed
- Ensure the `dist/` directory is included in deployment
- For contact form functionality, use autoscale deployment instead of static

### Performance Notes
- Assets are optimized and minified for production
- CSS and JavaScript are bundled with content hashes for caching
- Total bundle size: ~320KB JS + ~73KB CSS (gzipped: ~99KB + ~12KB)