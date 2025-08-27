# Geometric Evolution Curriculum Platform

## Overview

This is an educational platform that teaches the evolution of complex geometric figures across different civilizations and historical periods. The application combines 3D visualization with interactive curriculum content to help students understand how geometric patterns, motifs, and architectural designs have developed throughout history. The platform is designed to serve different grade levels (K-1 through 6-8) with age-appropriate content and activities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using React with TypeScript and leverages several key technologies:

- **React Three Fiber**: Provides 3D rendering capabilities for geometric shapes and interactive visualizations
- **Radix UI Components**: Comprehensive UI component library for consistent design system
- **Tailwind CSS**: Utility-first CSS framework for styling with custom design tokens
- **TanStack Query**: Handles data fetching and state management for API interactions
- **Zustand Store**: Client-side state management for curriculum progress and user preferences

The application uses a component-based architecture with clear separation between:
- 3D visualization components (GeometricViewer, ShapeManipulator)
- Educational content components (CulturalContext, ActivityPanel, HistoricalTimeline)
- UI infrastructure components (grade selection, progress tracking, teacher resources)

### Backend Architecture
The server is implemented as an Express.js application with TypeScript:

- **Express Server**: RESTful API server handling educational content and user progress
- **Modular Route Structure**: API routes are organized with `/api` prefix for clear separation
- **Memory Storage**: Initial implementation uses in-memory storage with interface for future database integration
- **Middleware Pipeline**: Request logging, JSON parsing, and error handling

The backend follows a layered architecture pattern with:
- Route handlers for API endpoints
- Storage interface abstraction for data persistence
- Shared schema definitions between client and server

### Data Storage Solutions
Currently implements a hybrid approach:

- **In-Memory Storage**: Initial user data and session management using MemStorage class
- **Database Ready**: Drizzle ORM configuration for PostgreSQL with schema definitions in place
- **File-Based Content**: Educational curriculum data stored as TypeScript modules for version control and easy updates

The storage layer uses an interface-based design allowing seamless transition from memory to database storage without changing business logic.

### Authentication and Authorization
Basic user management system with:

- **User Schema**: Defined using Drizzle ORM with username/password fields
- **Session Management**: Prepared for implementation with storage interface
- **Role-Based Access**: Teacher/Student mode switching in the frontend

### State Management
Multi-layered state management approach:

- **Global State**: Zustand store for curriculum progress, selected civilizations, and user preferences
- **Component State**: Local React state for UI interactions and temporary data
- **Server State**: TanStack Query for caching and synchronizing server data
- **3D Scene State**: React Three Fiber state management for 3D interactions and animations

## External Dependencies

### Core Framework Dependencies
- **Vite**: Build tool and development server with React plugin and runtime error overlay
- **React**: Frontend framework with React DOM for rendering
- **TypeScript**: Type safety across the entire application stack
- **Express**: Backend web server framework

### 3D Graphics and Visualization
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Helper components and utilities for React Three Fiber
- **@react-three/postprocessing**: Post-processing effects for enhanced visuals
- **vite-plugin-glsl**: GLSL shader support for custom graphics

### UI and Design System
- **@radix-ui/react-***: Comprehensive suite of accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **cmdk**: Command menu component
- **lucide-react**: Icon library

### Data Management
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: TypeScript ORM for database operations
- **@neondatabase/serverless**: PostgreSQL database adapter
- **drizzle-kit**: Database migration and schema management

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error handling

### Fonts and Assets
- **@fontsource/inter**: Web font for consistent typography
- Support for 3D model formats (GLTF, GLB) and audio files (MP3, OGG, WAV)

The application is designed to be easily deployable to various platforms with environment-based configuration for database connections and external services.