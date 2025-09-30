# Task Management Application

A modern, responsive task management application built with Next.js, React, and TypeScript. This application closely replicates the provided UI design with full functionality for task management.

## Features

### Core Functionality

- ✅ Create, read, update, and delete tasks
- ✅ Task assignment to users
- ✅ Multiple labels/tags per task
- ✅ Due date management
- ✅ Task completion tracking

### UI Features

- ✅ Responsive design matching the provided interface
- ✅ Group tasks by Person (assignee) or Label
- ✅ Search and filtering capabilities
- ✅ Modern, clean interface with Plus Jakarta Sans font
- ✅ Interactive sidebar with navigation
- ✅ Task creation modal

### Technical Features

- ✅ Next.js 15 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Lucide React icons (no emoji icons)
- ✅ Mock API with in-memory storage
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── tasks/          # API routes for task management
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page component
├── components/
│   ├── Header.tsx          # Top navigation and search
│   ├── Sidebar.tsx         # Left navigation sidebar
│   ├── TaskList.tsx        # Main task list container
│   ├── TaskGroup.tsx       # Task grouping component
│   ├── TaskItem.tsx        # Individual task component
│   └── TaskModal.tsx       # Task creation modal
├── data/
│   └── mockData.ts         # Mock data and sample tasks
└── types/
    └── index.ts            # TypeScript type definitions
```

## API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks with optional filtering
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/[id]` - Get a specific task
- `PUT /api/tasks/[id]` - Update a task
- `DELETE /api/tasks/[id]` - Delete a task

### Query Parameters

- `search` - Search tasks by title/description
- `assignee` - Filter by assignee ID
- `label` - Filter by label ID
- `groupBy` - Group by 'assignee' or 'label'

## Usage

### Creating Tasks

1. Click the "+" button in the header
2. Fill in the task details in the modal
3. Select assignee and labels
4. Set due date if needed
5. Click "Create Task"

### Grouping Tasks

- Use the "Group by" buttons in the header
- Choose between "Person" (assignee) or "Label"
- Tasks will be automatically grouped and displayed

### Searching Tasks

- Use the search bar in the header
- Search by task title or description
- Results update in real-time

### Managing Tasks

- Click on tasks to select them
- Check/uncheck tasks to mark as complete
- Tasks are automatically saved

## Design System

### Colors

- Background: #eeeeee
- Primary buttons: Black
- Text: Various grays for hierarchy

### Typography

- Font: Plus Jakarta Sans (Google Fonts)
- Weights: 300, 400, 500, 600, 700

### Icons

- All icons use Lucide React
- No emoji icons for better accessibility

## Development

### Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date handling**: date-fns

### Key Dependencies

- `next`: React framework
- `react`: UI library
- `typescript`: Type safety
- `tailwindcss`: Styling
- `lucide-react`: Icons
- `date-fns`: Date utilities

## Model Used

This project was built using the Claude Sonnet 4 model for code generation and implementation.

---

Built with ❤️ using Next.js and TypeScript
