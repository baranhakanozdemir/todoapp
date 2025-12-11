# TaskFlow - Todo Application

A full-stack todo application built with Node.js, Express, React, Redux Toolkit, and TypeScript. This application allows users to manage tasks across multiple categories with features like filtering, sorting, and grouping.

![TaskFlow Screenshot](screenshot.png)

## Features

### User Stories Implemented

- ✅ Create a new todo item with a title, description, and due date
- ✅ Assign a category to each todo item
- ✅ View all todo items grouped by their categories
- ✅ Mark a todo item as complete or incomplete
- ✅ Edit the details of an existing todo item
- ✅ Delete a todo item
- ✅ Create new categories for organizing todo items
- ✅ Filter todo items by their completion status (all, active, completed)
- ✅ Sort todo items by due date or creation date

### Additional Features

- 🎨 Modern, responsive dark theme UI
- 🏷️ Color-coded categories with customizable colors
- 📱 Mobile-friendly design with collapsible sidebar
- ⚡ Real-time progress tracking
- 🔔 Visual overdue task indicators
- ✨ Smooth animations and transitions

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **In-memory database** - Simple data storage (can be replaced with a traditional DB)

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **TypeScript** - Type-safe JavaScript
- **CSS3** - Custom styling with CSS variables

## Project Structure

```
├── backend/                # Backend API
│   ├── src/
│   │   ├── db/            # In-memory database
│   │   ├── routes/        # API routes (todos, categories)
│   │   ├── types/         # TypeScript type definitions
│   │   ├── utils/         # Validation utilities
│   │   └── index.ts       # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   ├── store/         # Redux store and slices
│   │   ├── types/         # TypeScript type definitions
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hakan-to-do-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server** (in the backend directory)
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:6000`

2. **Start the frontend development server** (in a new terminal, in the frontend directory)
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get a single todo |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| PATCH | `/api/todos/:id/toggle` | Toggle todo completion |
| DELETE | `/api/todos/:id` | Delete a todo |

### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | Get all categories |
| GET | `/api/categories/:id` | Get a single category |
| GET | `/api/categories/:id/todos` | Get todos for a category |
| POST | `/api/categories` | Create a new category |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

## State Management

The application uses Redux Toolkit for state management with the following structure:

### Todos Slice
- `items` - Array of todo items
- `loading` - Loading state
- `error` - Error message
- `filter` - Current filter (all/active/completed)
- `sortBy` - Sort field (createdAt/dueDate)
- `sortOrder` - Sort direction (asc/desc)
- `selectedCategoryId` - Currently selected category filter

### Categories Slice
- `items` - Array of categories
- `loading` - Loading state
- `error` - Error message

## Type Definitions

### Todo
```typescript
interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  categoryId: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Category
```typescript
interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}
```

## Error Handling

- Backend validates all input and returns appropriate error messages
- Frontend displays error states and handles API failures gracefully
- Form validation prevents invalid submissions

## Responsive Design

The application is fully responsive:
- **Desktop**: Full sidebar visible with all features
- **Mobile**: Collapsible sidebar with hamburger menu
- **Touch-friendly**: Larger touch targets on mobile devices

## Code Quality

- TypeScript for type safety throughout the codebase
- Consistent code style and formatting
- Modular component architecture
- Separation of concerns (API layer, state management, UI)
- Comprehensive input validation

## Future Improvements

- Add user authentication
- Implement persistent database (PostgreSQL/MongoDB)
- Add drag-and-drop task reordering
- Implement task reminders/notifications
- Add dark/light theme toggle
- Add task search functionality
- Export/import tasks feature

## License

MIT License

