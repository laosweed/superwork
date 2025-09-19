# Task Assignment Application

A modern React.js application for task assignment and management, inspired by a mobile-first design approach.

## Features

- **Dashboard**: Clean, modern interface with module-based navigation
- **Task Assignment**: Create, edit, delete, and assign tasks to team members
- **User Management**: Assign tasks to different team members with roles
- **Priority System**: High, medium, and low priority task classification
- **Status Tracking**: Track task progress (pending, in-progress, completed)
- **Responsive Design**: Mobile-first design that works on all devices
- **Knowledge Sharing**: Educational content carousel

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or extract the project files
2. Navigate to the project directory:
   ```bash
   cd task-assign-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` directory.

## Usage

### Dashboard
- The main dashboard displays various modules (Projects, Documents, Meetings, etc.)
- Click on the "Tasks" module to access task assignment functionality

### Task Assignment
- Click "Add Task" to create a new task
- Fill in the task details:
  - Title and description
  - Assignee (select from available team members)
  - Priority level
  - Due date
- Edit existing tasks by clicking the "Edit" button
- Delete tasks using the "Delete" button
- View task status and priority with color-coded badges

### Navigation
- Use the bottom navigation to switch between different sections
- The home button returns to the dashboard
- Notifications show a badge with the count of unread items

## Project Structure

```
src/
├── components/
│   ├── Header.js              # Top header with user info and navigation
│   ├── ModuleGrid.js          # Dashboard module grid
│   ├── TaskAssignment.js      # Task management interface
│   ├── KnowledgeSharing.js    # Knowledge sharing carousel
│   └── BottomNavigation.js    # Bottom navigation bar
├── App.js                     # Main application component
├── index.js                   # Application entry point
└── index.css                  # Global styles with Tailwind CSS
```

## Technologies Used

- **React.js**: Frontend framework
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Hooks**: State management and lifecycle methods
- **Responsive Design**: Mobile-first approach

## Features Overview

### Task Management
- Create new tasks with detailed information
- Assign tasks to team members
- Set priority levels and due dates
- Track task status
- Edit and delete existing tasks

### User Interface
- Clean, modern design inspired by mobile applications
- Dark blue theme with professional appearance
- Responsive grid layout for modules
- Interactive forms with validation
- Modal dialogs for task creation/editing

### State Management
- Local state management using React hooks
- Task data persistence during session
- User management with roles

## Customization

### Adding New Modules
To add new modules to the dashboard, edit `src/components/ModuleGrid.js` and add new items to the `modules` array.

### Styling
The application uses Tailwind CSS. You can customize colors and styling by modifying the `tailwind.config.js` file.

### Adding New Users
To add new team members, modify the `users` array in `src/App.js`.

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
