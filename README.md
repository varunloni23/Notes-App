# Notes App

A simple full-stack notes application built with Next.js, MongoDB, and Tailwind CSS.

## Features

- ✅ Create new notes with title and content
- ✅ View a list of all notes
- ✅ View individual note details
- ✅ Edit existing notes
- ✅ Delete notes
- ✅ Timestamps for each note
- ✅ Responsive design with Tailwind CSS

## Tech Stack

- **Frontend & Backend**: Next.js 16 (App Router)
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ installed
- MongoDB installed locally or a MongoDB Atlas account

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure MongoDB

Edit the `.env.local` file and update the MongoDB connection string:

```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/notesdb

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/notesdb?retryWrites=true&w=majority
```

### 3. Start MongoDB (if running locally)

Make sure MongoDB is running on your machine:

```bash
# macOS with Homebrew
brew services start mongodb-community

# Or run directly
mongod
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── notes/
│   │       ├── route.ts          # GET all, POST new note
│   │       └── [id]/
│   │           └── route.ts      # GET, PUT, DELETE by ID
│   ├── notes/
│   │   ├── new/
│   │   │   └── page.tsx          # Create new note page
│   │   └── [id]/
│   │       ├── page.tsx          # View note details
│   │       └── edit/
│   │           └── page.tsx      # Edit note page
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx                  # Home page (notes list)
├── components/
│   ├── NoteCard.tsx              # Note card component
│   ├── NoteForm.tsx              # Create/Edit form component
│   └── NotesList.tsx             # Notes list component
├── lib/
│   └── mongodb.ts                # Database connection utility
└── models/
    └── Note.ts                   # Mongoose Note model
```

## API Endpoints

| Method | Endpoint           | Description         |
|--------|-------------------|---------------------|
| GET    | `/api/notes`      | Get all notes       |
| POST   | `/api/notes`      | Create a new note   |
| GET    | `/api/notes/:id`  | Get a note by ID    |
| PUT    | `/api/notes/:id`  | Update a note by ID |
| DELETE | `/api/notes/:id`  | Delete a note by ID |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT
