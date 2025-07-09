# Claude Flow v2.0 - AI Agent Orchestration Platform

## Overview

Claude Flow is a sophisticated AI agent orchestration platform that enables distributed swarm coordination, neural processing, and memory management. The application provides a full-stack solution for managing AI agents, coordinating swarms, and automating complex workflows through an intuitive web interface and powerful CLI.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Library**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Real-time Communication**: WebSocket server for live updates
- **CLI Interface**: Commander.js for command-line operations

### Database Architecture
- **ORM**: Drizzle with PostgreSQL dialect
- **Connection**: Neon Database serverless driver
- **Migrations**: Drizzle Kit for schema management
- **Tables**: Users, agents, swarms, tasks, projects, memories, neural models, collaborations

## Key Components

### Core Services
1. **Agent Orchestrator**: Manages AI agent lifecycle, task assignment, and coordination
2. **Swarm Coordinator**: Handles swarm topologies (hierarchical, mesh, ring, star) and inter-agent communication
3. **Neural Processor**: Manages neural models for cognitive processing, coordination, optimization, and prediction
4. **Memory Manager**: Provides distributed memory with cross-session persistence and namespace support
5. **GitHub Integration**: Analyzes repositories and provides optimization recommendations

### Frontend Pages
- **Dashboard**: Central monitoring and control interface
- **Swarm Coordination**: Swarm topology management and visualization
- **AI Agents**: Agent creation, management, and monitoring
- **Memory Systems**: Distributed memory and persistence management
- **Workflows**: Automated workflow templates and execution
- **Templates**: Project templates for rapid deployment
- **Collaboration**: Real-time team collaboration features
- **Analytics**: Performance metrics and system analytics

### Real-time Features
- WebSocket integration for live updates
- Real-time collaboration monitoring
- Live system metrics and performance data
- Command terminal with streaming output

## Data Flow

1. **User Interaction**: Users interact through the web interface or CLI
2. **API Layer**: Express server handles HTTP requests and WebSocket connections
3. **Service Layer**: Core services process business logic and coordinate operations
4. **Database Layer**: Drizzle ORM manages data persistence in PostgreSQL
5. **Real-time Updates**: WebSocket server broadcasts updates to connected clients

## External Dependencies

### Frontend Dependencies
- React ecosystem (React, React DOM)
- UI components (Radix UI primitives)
- State management (TanStack Query)
- Styling (Tailwind CSS, class-variance-authority)
- Form handling (React Hook Form, Zod validation)
- Date handling (date-fns)

### Backend Dependencies
- Express.js for HTTP server
- WebSocket (ws) for real-time communication
- Drizzle ORM and PostgreSQL driver
- Session management (connect-pg-simple)
- Command-line interface (Commander.js, inquirer)

### Development Dependencies
- TypeScript for type safety
- Vite for development and building
- ESBuild for server bundling
- Replit-specific plugins for development environment

## Deployment Strategy

### Development Environment
- Vite dev server for frontend with hot module replacement
- tsx for running TypeScript server code directly
- Replit integration with development banners and error overlays

### Production Build
- Frontend: Vite builds optimized static assets
- Backend: ESBuild bundles server code for Node.js execution
- Database: Drizzle migrations handle schema updates

### Environment Configuration
- Environment variables for database connections
- Separate configurations for development and production
- WebSocket server runs on the same port as HTTP server

### Database Management
- PostgreSQL as primary database
- Drizzle schema definitions in shared directory
- Migration files generated in `/migrations` directory
- Database push command for schema synchronization

The architecture emphasizes modularity, real-time capabilities, and scalability while maintaining a clean separation between frontend presentation, backend services, and data persistence layers.