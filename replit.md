# Digitalis Digital Marketing Agency

## Overview
A full-stack web application for a Macedonian digital marketing agency. The application serves as a service showcase and lead generation platform, featuring a modern React frontend with an Express.js backend for contact form handling. The site focuses on SEO services, Meta advertising, and social media management with 3-tier pricing packages in Macedonian language.

## Recent Changes
- **January 23, 2025**: Fixed deployment build structure for static hosting
  - Created `build-for-static.js` script to restructure build output
  - Resolved issue where Vite built to `dist/public/` but deployment expected `dist/` root
  - Build now correctly places `index.html` and `assets/` in deployment directory
  - Added comprehensive deployment guide with both static and full-stack options
- **January 23, 2025**: Contact form removed, replaced with simple contact information
  - Removed complex contact form due to deployment challenges
  - Simplified contact section to show only phone (+389 70 123 456) and email (info@digitalis.mk)
  - Maintained professional design with clickable contact cards
  - Previous email functionality working locally but not on live site due to static deployment
- **January 22, 2025**: Major pivot from web design agency to digital marketing services
  - Updated hero section to focus on digital marketing for growing businesses
  - Transformed services section to highlight SEO, Meta Ads, and social media management
  - Replaced web design pricing with 3-tier marketing packages (14,500 / 24,500 / 36,500 MKD monthly)
  - Updated trust signals to reflect Google Ads certification and Meta Marketing Partner status
  - Maintained existing team structure and client testimonials

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: React 18 with TypeScript, Vite for build tooling
- **UI Framework**: Tailwind CSS with shadcn/ui component library
- **Styling**: Modern CSS-in-JS approach with custom CSS variables for theming
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Client-side Routing**: Wouter for lightweight routing
- **State Management**: React Query (TanStack Query) for server state management

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Express middleware for JSON parsing and static file serving
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Development Setup**: Hot reload with Vite integration

### Key Components

#### Frontend Components
1. **Landing Page Sections**: Hero, Services, Clients, Pricing, Team, FAQ, Contact
2. **Navigation**: Smooth scroll navigation with mobile-responsive menu
3. **Contact Form**: Form validation with React Hook Form and Zod schema validation
4. **UI Components**: Reusable shadcn/ui components (Button, Card, Input, etc.)
5. **Responsive Design**: Mobile-optimized layouts and components

#### Backend Services
1. **Contact API**: Handles form submissions with validation
2. **Static File Serving**: Serves frontend assets and public files
3. **Request Logging**: Development-friendly request/response logging
4. **CORS and Security**: Basic security middleware setup

### Data Flow

#### Contact Form Submission
1. User fills out contact form on frontend
2. Form data validated with Zod schema on client-side
3. POST request sent to `/api/contact` endpoint
4. Backend validates data again using shared schema
5. Contact submission stored in memory storage
6. Success/error response sent back to client
7. UI updated with toast notification

#### Asset Management
- Static assets served from `public` directory
- Images and media files referenced via direct URLs
- Build process optimizes and bundles assets

### External Dependencies

#### Frontend Dependencies
- **React Ecosystem**: React, React-DOM, React Hook Form
- **UI/Styling**: Tailwind CSS, shadcn/ui components, Lucide icons
- **State Management**: TanStack React Query
- **Validation**: Zod for schema validation
- **Build Tools**: Vite, TypeScript, PostCSS

#### Backend Dependencies
- **Server Framework**: Express.js
- **Database ORM**: Drizzle ORM (configured for PostgreSQL)
- **Validation**: Zod for request validation
- **Development**: tsx for TypeScript execution

#### Database Configuration
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Contact submissions table with proper TypeScript types
- **Connection**: Environment variable-based database URL configuration
- **Migrations**: Drizzle Kit for database migrations

### Deployment Strategy

#### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public` directory
2. **Static Restructuring**: `build-for-static.js` moves files from `dist/public/` to `dist/` root
3. **Backend Build**: esbuild compiles TypeScript server to `dist/index.js`
4. **Asset Organization**: Final structure matches static deployment expectations

#### Deployment Options
1. **Static Deployment**: Frontend-only deployment (recommended for current setup)
   - Run `node build-for-static.js` to build and restructure files
   - Files automatically moved from `dist/public/` to `dist/` root for compatibility
   - Contact information displayed without backend dependency
2. **Full-Stack Deployment**: Complete application with Express server
   - Requires autoscale deployment type
   - Maintains all functionality including contact form

#### Environment Configuration
- **Development**: Vite dev server with Express middleware integration
- **Production**: Express server serves static files and API endpoints
- **Database**: PostgreSQL connection via environment variables

#### Current Challenges
- **Critical Issue**: Live site (digitalis.mk) deployed as static files only - missing Express backend
- Contact form API endpoints return 404 on live domain
- Email functionality works locally but fails on deployed site
- Need to redeploy using Autoscale deployment type with proper backend build

## Database Schema
The application uses a simple contact submissions table:
- `id`: Serial primary key
- `name`: Required text field
- `email`: Required email field  
- `phone`: Optional phone number
- `company`: Optional company name
- `message`: Required message text
- `created_at`: Timestamp with default now()

## Security Considerations
- Form validation on both client and server sides
- CORS configuration for API endpoints
- Environment variable protection for sensitive data
- Input sanitization through Zod schema validation