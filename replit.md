# Overview

InvoiceGen is a beautifully simple, lightning-fast invoice generator designed for freelancers and creatives. The application allows users to create professional PDF invoices without the complexity and cost of full-blown accounting software. Built as a full-stack web application, it features a React frontend with a Node.js/Express backend, focusing on simplicity and speed for the core task of generating invoices.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript, built using Vite for fast development and builds
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming, using a "new-york" style variant
- **State Management**: React Hook Form for form validation with Zod schema validation, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **PDF Generation**: @react-pdf/renderer for client-side PDF creation, eliminating server dependencies for the core feature

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for development server with hot reloading
- **Build System**: esbuild for production builds targeting Node.js
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) for development

## Data Management
- **Database**: PostgreSQL configured via Drizzle ORM with Neon serverless database
- **Schema**: Zod schemas for runtime validation of invoice data including line items, client info, and invoice details
- **Local Storage**: Browser localStorage for persisting draft invoices client-side
- **Migrations**: Drizzle Kit for database schema management

## Development & Deployment
- **Environment**: Designed for Replit deployment with specific Replit integrations
- **Development Tools**: Runtime error overlay, cartographer for development insights
- **Asset Management**: Custom alias system for clean imports (@/, @shared/, @assets/)
- **Hot Reloading**: Vite middleware integration with Express for seamless development

## Design Patterns
- **Monorepo Structure**: Shared types and schemas between client and server via /shared directory
- **Component Architecture**: Atomic design with reusable UI components, form components, and business logic hooks
- **Validation**: Centralized validation using Zod schemas shared between frontend and backend
- **Error Handling**: Comprehensive error boundaries and toast notifications for user feedback

# External Dependencies

## Core Libraries
- **@react-pdf/renderer**: Client-side PDF generation eliminating server processing needs
- **drizzle-orm & drizzle-kit**: Type-safe database ORM with PostgreSQL support
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **@tanstack/react-query**: Server state management and caching

## UI & Styling
- **@radix-ui/***: Complete suite of accessible UI primitives (dialog, dropdown, form components)
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Modern icon library

## Development Tools
- **vite**: Build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Replit-specific development enhancements
- **tsx**: TypeScript execution for Node.js development
- **wouter**: Lightweight React router

## Form & Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Integration layer for validation libraries
- **zod**: Schema validation for runtime type safety
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

The application is architected to start as a no-account MVP with client-side PDF generation, then scale to include user accounts, saved data, and enhanced features while maintaining the core principle of simplicity and speed.