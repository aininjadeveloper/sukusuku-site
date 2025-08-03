# sukusuku.ai - AI-Powered Creative Platform

## Overview

sukusuku.ai is a modern, minimalistic AI-powered creative platform designed for filmmakers, writers, creators, and educators. The application features a professional Apple-style design with a clean interface showcasing the platform's flagship products "Penora" and "ImageGene" - AI creative suites that offer script writing, AI image generation, music generation, video editing, and visual design capabilities. The project is built as a full-stack web application with a React frontend and Express backend, featuring a marketing landing page with smooth navigation and responsive design.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 2025)

- **Authentication System**: Implemented Replit Auth with Google login/signup functionality
- **Database Integration**: Added PostgreSQL database with user authentication and session management
- **User Management**: Created user authentication hooks and utilities for frontend integration
- **Login/Logout**: Added login button to navigation and authentication flow
- **Protected Routes**: Implemented authentication middleware for protected API endpoints
- **ImageGene Integration**: Added full ImageGene AI image generator integration with dedicated full-screen interface
- **Navigation Updates**: Added "Try ImageGene" to main navigation (desktop and mobile)
- **New Routes**: Created `/imagegene` route for full-screen ImageGene experience
- **Home Page Enhancement**: Added ImageGene showcase section with features and call-to-action
- **Features Update**: Updated features section to highlight ImageGene availability
- **Hostinger Builds**: Created cache-busted builds for deployment with ImageGene functionality

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Comprehensive shadcn/ui component system with Radix UI primitives
- **Styling**: Tailwind CSS with custom sukusuku.ai brand colors (red #F40009, white, black)
- **Logo**: Custom SVG logo featuring AI neural network design with creative spark elements
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Design System**: Modular component architecture with consistent theming and responsive design

### Backend Architecture
- **Runtime**: Node.js with TypeScript and ES modules
- **Framework**: Express.js with middleware for JSON parsing, URL encoding, and request logging
- **Build System**: esbuild for server bundling and Vite for client bundling
- **Development**: Hot module replacement and error overlay for development experience
- **Storage Interface**: Abstracted storage layer with in-memory implementation for user management

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Centralized schema definitions in shared directory with Zod validation
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

### Authentication and Authorization
- **Replit Auth**: OpenID Connect authentication with Google login integration
- **User Schema**: Complete user model with email, names, profile image, and timestamps
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple
- **Database Storage**: User data stored in PostgreSQL with upsert operations
- **Protected Routes**: Authentication middleware for API endpoint protection
- **Frontend Integration**: React hooks for authentication state management

### External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI for accessible, headless components
- **Icons**: Lucide React for consistent iconography
- **Forms**: React Hook Form with Hookform Resolvers for form validation
- **Date Handling**: date-fns for date manipulation and formatting
- **Development Tools**: Replit-specific plugins for development environment integration