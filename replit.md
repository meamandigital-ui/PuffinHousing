# Puffin Housing - Real Estate Broker Website

## Overview

Puffin Housing is a modern real estate broker website for the Indian market. It helps users find properties for buying, investing, or self-use with key selling points of zero brokerage, legally verified projects, and 24/7 customer support. The application is a full-stack TypeScript project with a React frontend and Express backend, backed by PostgreSQL via Drizzle ORM.

The site includes pages for Home, Properties (with filtering), Property Details, Services, About Us, and Contact, along with an inquiry/contact form system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming, custom color palette (Trust Blue primary, Growth Green secondary)
- **Fonts**: DM Sans (body), Playfair Display (display/headings) via Google Fonts
- **Animations**: Framer Motion for page transitions and card animations
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Framework**: Express 5 on Node.js with TypeScript (run via tsx)
- **API Structure**: RESTful JSON API under `/api/` prefix
- **Route Definitions**: Centralized in `shared/routes.ts` with Zod schemas for input validation and response types — shared between client and server
- **Dev Server**: Vite dev server integrated as Express middleware (HMR via `server/vite.ts`)
- **Production**: Client built to `dist/public`, server bundled to `dist/index.cjs` via esbuild

### Database
- **Database**: PostgreSQL (required, connection via `DATABASE_URL` env var)
- **ORM**: Drizzle ORM with `drizzle-zod` for automatic Zod schema generation from table definitions
- **Schema Location**: `shared/schema.ts` — defines `properties` and `inquiries` tables
- **Migrations**: Drizzle Kit with `db:push` command for schema sync
- **Storage Layer**: `server/storage.ts` implements `IStorage` interface with `DatabaseStorage` class using Drizzle queries

### Data Model
- **Properties**: id, title, description, type (Apartment/Villa/Plot/Commercial), status (Ready to Move/Under Construction), purpose (Investment/Self-Use), price, priceDisplay, location, image, bedrooms, bathrooms, area, features (text array), isFeatured
- **Inquiries**: id, name, email, phone, message, propertyId (optional FK), createdAt

### API Endpoints
- `GET /api/properties` — List properties with optional query filters (type, status, purpose, location)
- `GET /api/properties/:id` — Get single property by ID
- `POST /api/properties` — Create a new property (validated via Zod)
- `POST /api/inquiries` — Submit a contact/inquiry form (validated via Zod)

### Build System
- Development: `npm run dev` runs tsx with Vite middleware for HMR
- Production: `npm run build` runs a custom script (`script/build.ts`) that builds the client with Vite and the server with esbuild, bundling key dependencies for faster cold starts
- Type checking: `npm run check` runs tsc with noEmit
- Database: `npm run db:push` syncs schema to PostgreSQL

### Key Design Decisions
1. **Shared types and routes**: The `shared/` directory contains both the database schema and API route definitions, ensuring type safety across client and server with zero duplication
2. **In-memory filtering**: Property filtering currently fetches all records and filters in-memory in the storage layer — suitable for small datasets but should be migrated to SQL-level filtering for scale
3. **No authentication**: The current version has no auth system; property creation and all endpoints are open
4. **SPA with server-side fallback**: All non-API routes fall through to `index.html` for client-side routing

## External Dependencies

### Required Services
- **PostgreSQL Database**: Required. Connection string must be provided via `DATABASE_URL` environment variable. Used with `connect-pg-simple` for session storage support and Drizzle ORM for queries.

### Key npm Packages
- **drizzle-orm / drizzle-kit / drizzle-zod**: ORM, migration tooling, and Zod schema generation
- **express**: HTTP server framework (v5)
- **@tanstack/react-query**: Async state management for the client
- **framer-motion**: Animation library for UI transitions
- **wouter**: Lightweight client-side routing
- **react-hook-form + @hookform/resolvers**: Form management with Zod validation
- **shadcn/ui components**: Full suite of Radix UI-based components (dialog, select, toast, tabs, etc.)
- **zod**: Schema validation used across client and server
- **lucide-react**: Icon library

### External Assets
- Google Fonts: DM Sans, Playfair Display
- Unsplash images: Used for placeholder property and about page images