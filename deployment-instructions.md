# Deployment Instructions for Digitalis Website

## Problem
Your website digitalis.mk is deployed as **static files only** - it doesn't include the Express server that handles contact form submissions and email functionality.

## Solution
You need to deploy the website as a **full-stack application** (not static) to include the backend API.

## How to Deploy with Backend

### Option 1: Replit Deployments (Recommended)
1. In your Replit project, click "Deploy" 
2. Choose **"Autoscale"** deployment (NOT Static)
3. Make sure the start command is: `npm start`
4. Add environment variable: `SENDGRID_API_KEY` with your SendGrid API key
5. Deploy

### Option 2: Build for Full-Stack Deployment
Run this command to build both frontend and backend:
```bash
npm run build-fullstack
```

## Current Issue
Your live site (digitalis.mk) returns 404 for `/api/contact` because:
- It's deployed as static files only
- No Express server is running to handle API requests
- Contact form submissions fail silently

## What Works Now
✅ Local development (localhost:5000) - full email functionality  
❌ Live site (digitalis.mk) - missing backend API  

## Next Steps
1. Redeploy using Autoscale deployment type
2. Add SENDGRID_API_KEY environment variable
3. Test contact form on live site