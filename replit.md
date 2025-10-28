# Acesse Medic - Healthcare Appointment Platform

## Overview

Acesse Medic is an accessible healthcare appointment booking platform designed for the Brazilian market. The application enables patients to find healthcare professionals, view availability, and schedule appointments through a streamlined, accessibility-focused user interface. The platform emphasizes progressive disclosure, guiding users through a multi-step process: questionnaire → professional selection → calendar scheduling → confirmation.

The application features speech synthesis for accessibility, WhatsApp integration for direct communication, and a dark theme optimized for reduced eye strain while maintaining medical professionalism.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- React Router (Wouter) for lightweight client-side routing
- Single-page application (SPA) architecture with component-based design

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Local component state using React hooks for UI state
- Query client configured with conservative refetch settings (no window focus refetch, infinite stale time) to minimize unnecessary API calls

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom color system supporting light/dark modes via CSS variables
- Component variants using class-variance-authority (CVA)
- Design system follows "new-york" style from shadcn/ui

**Accessibility Features**
- Web Speech API integration for text-to-speech functionality (Portuguese BR)
- High-contrast design with WCAG-compliant color ratios
- Keyboard navigation support through Radix UI primitives
- Semantic HTML with proper ARIA labels and roles
- Large touch targets and clear visual hierarchy

**Progressive Multi-Step Flow**
1. Welcome screen with call-to-action
2. Patient questionnaire (name, age, specialty, symptoms)
3. Professional listing filtered by specialty
4. Calendar view with 14-day availability
5. Time slot selection
6. Confirmation with WhatsApp contact option

### Backend Architecture

**Server Framework**
- Express.js REST API with TypeScript
- HTTP server created via Node's built-in `http` module
- Custom middleware for request logging with timing
- JSON body parsing with raw body preservation for potential webhook integrations

**Data Layer**
- In-memory storage implementation (MemStorage class) for development/demo
- Drizzle ORM configured for PostgreSQL (production-ready setup)
- Schema-first design with Zod validation
- Database credentials managed via environment variables

**API Design**
- RESTful endpoints following resource-based conventions
- `/api/professionals` - GET with optional specialty filter
- `/api/professionals/:id` - GET individual professional
- `/api/appointments` - POST to create, GET to list
- Standardized error responses with appropriate HTTP status codes
- Input validation using Zod schemas with friendly error messages via zod-validation-error

**Data Validation**
- Shared schema definitions between client and server
- Runtime type checking with Zod
- Type inference for TypeScript from Drizzle schemas
- Validation at API boundaries before database operations

### External Dependencies

**Database**
- PostgreSQL via Neon serverless driver (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries
- Migration system via drizzle-kit
- Connection pooling handled by serverless driver

**Third-Party Services**
- WhatsApp Business integration for direct patient-professional communication
- Phone number: 5511973096256 (configured as constant)
- URL construction for pre-filled messages with appointment context

**UI Libraries**
- Radix UI component primitives (20+ packages) for accessible, unstyled components
- Lucide React for consistent icon system
- date-fns for date formatting and manipulation (Portuguese locale)
- Embla Carousel for potential image/content carousels
- cmdk for command palette functionality

**Development Tools**
- Vite plugins for Replit integration (runtime error modal, cartographer, dev banner)
- TypeScript with strict mode enabled
- ESBuild for production server bundling
- Path aliases for cleaner imports (@/, @shared/, @assets/)

**Design Assets**
- Google Fonts CDN for Inter typography
- Static logo asset (logo_1761680535014.jpg)
- Attached HTML/CSS/JS prototype files for design reference

**Styling System**
- Tailwind CSS with PostCSS processing
- Autoprefixer for cross-browser CSS compatibility
- Custom theme extending Tailwind defaults
- CSS variables for dynamic theming (HSL color space)