# Digitalis Digital Marketing Agency Website

A professional single-page website for a Macedonian digital marketing agency featuring modern React design, responsive layout, and optimized deployment structure.

## Quick Start

### Development
```bash
npm run dev
```

### Deployment Build
```bash
node build-for-static.js
```

This will:
- Build the frontend using Vite
- Restructure files from `dist/public/` to `dist/` root for static deployment compatibility
- Output production-ready files in correct directory structure

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Proper meta tags and performance optimization
- **Macedonian Language**: Fully localized content
- **Service Showcase**: Digital marketing services with pricing tiers
- **Contact Information**: Phone and email contact options

## Services Highlighted

- SEO Optimization
- Meta (Facebook/Instagram) Advertising
- Social Media Management
- 3-tier pricing packages (14,500 / 24,500 / 36,500 MKD monthly)

## Deployment

The build system is configured for static deployment with files structured correctly for hosting services. The deployment build resolves the Vite output structure mismatch issue.

## Technologies

- React 18 + TypeScript
- Vite build system
- Tailwind CSS
- shadcn/ui components
- Express.js backend (development)

For detailed deployment instructions, see `DEPLOYMENT_GUIDE.md`.