# Notes App - Development Guidelines

## Project Overview
This is a full-stack notes application built with Next.js 16 (App Router), MongoDB, and Tailwind CSS.

## Architecture
- **Frontend**: React components with Next.js App Router
- **Backend**: Next.js API routes
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS

## Key Files
- `src/lib/mongodb.ts` - Database connection singleton
- `src/models/Note.ts` - Mongoose schema for notes
- `src/app/api/notes/` - RESTful API endpoints
- `src/components/` - Reusable React components

## Development Commands
- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run lint` - Check for linting errors

## Environment Variables
Required in `.env.local`:
- `MONGODB_URI` - MongoDB connection string

## Code Conventions
- Use TypeScript for all new files
- Components should be in `src/components/`
- API routes follow RESTful conventions
- Use Tailwind CSS utility classes for styling
