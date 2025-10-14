# Techethix - IT Startup Website

## Overview

Techethix is a modern, single-page marketing website for an IT startup that combines technology and ethics to help small businesses grow through innovative digital solutions. The application is built as a full-stack MERN-inspired solution with a React frontend, Express backend, and is designed to showcase the company's services, team, portfolio, and facilitate client contact through an animated, professional interface.

The project emphasizes visual storytelling through smooth animations, modern design patterns inspired by Linear, Stripe, and Vercel, and a clean architectural separation between client and server code.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (single-page application)

**UI Component Strategy:**
- Radix UI primitives for accessible, headless component foundations
- Shadcn/ui design system with Tailwind CSS for styling
- Custom-built, reusable section components (Hero, Services, Portfolio, Contact, etc.)
- Framer Motion for declarative animations and page transitions

**State Management:**
- TanStack Query (React Query) for server state management and data fetching
- React hooks for local component state
- Form state managed through React Hook Form with Zod validation

**Styling Approach:**
- Tailwind CSS with custom configuration for design system tokens
- CSS variables for theming (light/dark mode support)
- Custom animations defined in Tailwind config
- Mobile-first responsive design

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for type-safe API development
- Node.js runtime environment
- Modular route registration pattern for API endpoints

**Development vs Production:**
- Vite middleware integration in development for seamless SSR-like experience
- Static file serving in production mode
- Environment-based configuration switching

**API Design:**
- RESTful API structure with `/api` prefix for all backend routes
- JSON request/response format
- Centralized error handling middleware
- Request logging with duration tracking

### Data Layer

**Database Strategy:**
- Drizzle ORM for type-safe database operations
- PostgreSQL support through Neon Database serverless driver
- Schema-first approach with TypeScript inference
- Migration support through Drizzle Kit

**Storage Abstraction:**
- Interface-based storage pattern (`IStorage`) allowing multiple implementations
- In-memory storage (`MemStorage`) for development/testing
- Designed to swap to database-backed storage when needed
- User entity with username/password fields as initial schema

**Current State:**
- Database configured but minimal schema (users table only)
- Storage layer ready but not actively used by application features
- Email functionality handles contact forms client-side (EmailJS)

### External Dependencies

**Email Service:**
- EmailJS for client-side email delivery without backend server
- Configuration through environment variables:
  - `VITE_EMAILJS_SERVICE_ID`
  - `VITE_EMAILJS_TEMPLATE_ID`
  - `VITE_EMAILJS_PUBLIC_KEY`
- Graceful fallback to mock submission when not configured
- Contact form validation with React Hook Form and Zod schemas

**Database:**
- Neon Database (PostgreSQL) as the provisioned database service
- Connection via `DATABASE_URL` environment variable
- Drizzle ORM for schema management and queries
- Connect-pg-simple for potential session storage

**UI Component Libraries:**
- Radix UI primitives (20+ component primitives)
- Lucide React for iconography
- Framer Motion for animations
- cmdk for command palette functionality
- date-fns for date manipulation
- Recharts for potential data visualization

**Fonts:**
- Google Fonts (Inter and Space Grotesk) loaded via CDN
- Inter for body text and general UI
- Space Grotesk for headings and display text

**Development Tools:**
- Replit-specific plugins for runtime error handling and dev experience
- Cartographer for code navigation
- Vite plugin for runtime error modal overlay

### Design System

**Color Palette:**
- Primary: Deep Blue (220 85% 15%) and Electric Teal (180 85% 55%)
- Semantic color tokens via CSS variables
- Dark mode as primary interface theme
- Gradient backgrounds for visual depth

**Typography Scale:**
- Hero headlines: 3.5rem (56px)
- Section headers: 2.5rem (40px)
- Body text: 1rem (16px) with 1.6 line-height
- Font stacks: Inter/Satoshi (primary), Space Grotesk/Cal Sans (headings)

**Animation Strategy:**
- Scroll-triggered animations via Framer Motion `whileInView`
- Particle effects and geometric shapes for visual interest
- Smooth transitions between sections
- Hover and active state micro-interactions

### Security & Validation

**Input Validation:**
- Zod schemas for runtime type checking
- Form validation on both client and server side
- Email format validation for contact forms

**Data Protection:**
- Environment variables for sensitive configuration
- No sensitive data in client-side code
- CORS and security headers (to be implemented)

### Deployment Strategy

**Build Process:**
- Vite builds client code to `dist/public`
- esbuild bundles server code to `dist`
- Separate development and production scripts
- TypeScript compilation checking

**Environment Configuration:**
- Development: Vite dev server with HMR
- Production: Static file serving from built assets
- Environment variable injection for API keys and database URLs