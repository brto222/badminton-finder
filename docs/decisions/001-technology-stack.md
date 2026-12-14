# ADR-001: Technology Stack Selection

## Status
Accepted

## Context
Badminton Finder is a responsive web application
that helps players discover suitable badminton rackets.

The project is also intended to develop practical
full-stack software engineering skills while
maintaining a manageable scope for a solo developer.

## Decision

### Frontend
- React
- TypeScript
- Vite
- CSS Modules

### Backend and Database
- Supabase
- PostgreSQL

### Testing and Automation
- Vitest
- React Testing Library
- GitHub Actions

## Rationale
React supports reusable UI components, while
TypeScript provides type safety and maintainability.

Supabase provides managed PostgreSQL and backend
services, reducing infrastructure complexity while
allowing relational database design and SQL practice.

Vitest and React Testing Library support automated
testing throughout development.

## Alternatives Considered
- Vanilla JavaScript instead of React
- Express with a separately managed PostgreSQL database

## Consequences
- Requires learning React and relational database design.
- Reduces initial backend infrastructure work.
- Introduces a dependency on Supabase services.
- Allows custom backend functionality to be added
  as project requirements evolve.

## Future Considerations
- Custom recommendation services
- AI-powered racket recognition
- End-to-end testing with Playwright
- Enhanced mobile functionality
