# Overview

This is a personal portfolio website for Muhammad Azeem, a Lead Mobile Applications Developer with 10+ years of experience in iOS and React Native development. The application showcases his professional experience, skills, projects, education, and provides a contact form for potential employers or clients to reach out.

The website is built as a full-stack application with a React frontend and Express.js backend, featuring a modern, responsive design with smooth animations and professional presentation of career information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing with a single-page application structure
- **Styling**: Tailwind CSS for utility-first styling with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon Database serverless connection
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development and database implementation for production
- **API Design**: RESTful endpoints for contact form submissions and message retrieval

## Data Layer
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema**: Two main entities - users and contact messages with proper relationships and constraints
- **Validation**: Zod schemas for runtime type validation on both client and server
- **Migrations**: Drizzle Kit for database schema management and migrations

## Component Architecture
- **UI Library**: shadcn/ui providing pre-built, customizable components following Radix UI patterns
- **Layout**: Responsive design with mobile-first approach using Tailwind's responsive utilities
- **Animations**: CSS-based scroll animations and smooth transitions for enhanced user experience
- **Accessibility**: Semantic HTML and ARIA attributes through Radix UI primitives

## Development Workflow
- **Hot Reload**: Vite's HMR for instant development feedback
- **Code Quality**: TypeScript strict mode for compile-time error checking
- **Path Aliases**: Configured import aliases for clean, maintainable code organization
- **Error Handling**: Centralized error handling with user-friendly toast notifications

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Build tool and development server with React plugin
- **TypeScript**: Static type checking and enhanced development experience
- **PostCSS**: CSS processing with Tailwind CSS integration

## Runtime Libraries
- **React Query**: Server state management and data fetching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

## Production Services
- **Replit**: Hosting platform with integrated development environment
- **Neon**: Serverless PostgreSQL database service