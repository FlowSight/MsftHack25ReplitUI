# Personal Tutor Agent - AI-Powered Learning Assistant

## Overview

Personal Tutor Agent is an interactive educational platform that provides AI-powered tutoring across academic subjects. The application offers three core learning modes: Important Topics extraction, Conceptual Q&A, and personalized Study Plan generation. Built as a modern full-stack web application, it features a conversational chat interface where students can select their class, subject, and chapter to receive contextual academic assistance.

The system is designed with an academic hierarchy (Classes → Subjects → Chapters) and supports different interaction modes tailored to various learning needs. The interface prioritizes clarity and accessibility with a Material Design-inspired approach optimized for focused study sessions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type-safe component development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui design system for accessible, composable components
- **Styling**: Tailwind CSS with custom design tokens supporting light/dark themes
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with TypeScript and ES modules
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL storage via connect-pg-simple
- **Development**: Hot module replacement and middleware integration with Vite

### Data Layer
- **Primary Database**: PostgreSQL for persistent data storage
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **ORM Features**: Type-safe queries with automatic TypeScript inference
- **Development Storage**: In-memory storage implementation for rapid prototyping

### UI/UX Design System
- **Component Library**: Custom design system based on shadcn/ui with educational focus
- **Typography**: Inter font for readability during extended study sessions
- **Color Palette**: Academic blue primary colors with accessible contrast ratios
- **Layout**: Chat-focused design with sidebar navigation for content hierarchy
- **Responsive**: Mobile-first approach with collapsible sidebar and drawer navigation

### Chat and Learning Features
- **Feature Modes**: Three distinct learning modes (Topics, Q&A, Study Plans) with mode-specific UI
- **Academic Hierarchy**: Structured content organization by Class → Subject → Chapter
- **Message Types**: Typed chat messages with metadata for contextual responses
- **Session Management**: Persistent chat sessions with message history

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **TypeScript**: Full TypeScript implementation for type safety across frontend and backend
- **Node.js Runtime**: Express server with TypeScript compilation via tsx

### Database and ORM
- **PostgreSQL**: Primary database via Neon serverless PostgreSQL
- **Drizzle ORM**: Type-safe database operations with automatic migrations
- **Database Connection**: @neondatabase/serverless for serverless PostgreSQL connectivity

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible React primitives including dialogs, popovers, accordions, and form controls
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variant management
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development and Build Tools
- **Vite**: Build tool with HMR, plugin system, and optimized production builds
- **ESBuild**: Fast bundling for production server builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Integration**: Development environment optimizations and error handling

### Form and Data Handling
- **React Hook Form**: Form management with @hookform/resolvers for validation
- **Zod**: Schema validation with drizzle-zod integration for type-safe database schemas
- **date-fns**: Date manipulation and formatting utilities

### Development Quality Tools
- **TypeScript Compiler**: Strict type checking with path mapping for clean imports
- **Wouter**: Lightweight routing library for single-page application navigation
- **cmdk**: Command palette interface for enhanced user interactions