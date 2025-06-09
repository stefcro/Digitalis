#!/bin/bash

echo "Starting deployment fix..."

# Run the build command
echo "Building the application..."
npm run build

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "Build failed, exiting..."
    exit 1
fi

echo "Build completed successfully"

# Check the current structure
echo "Current dist directory structure:"
ls -la dist/

# If dist/public exists, copy its contents to dist root for static deployment
if [ -d "dist/public" ]; then
    echo "Copying files from dist/public/ to dist/ for static deployment..."
    
    # Copy all files from public to root dist
    cp -r dist/public/* dist/ 2>/dev/null || true
    
    # Ensure index.html is in the root
    if [ -f "dist/public/index.html" ]; then
        cp dist/public/index.html dist/index.html
        echo "index.html copied to dist root"
    fi
    
    echo "File reorganization complete"
else
    echo "dist/public directory not found, checking for direct dist structure..."
fi

# Show final structure
echo "Final dist directory structure:"
ls -la dist/

echo "Deployment fix completed successfully!"