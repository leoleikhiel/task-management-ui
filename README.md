# 📱 Task Management UI

A modern, responsive frontend application for the Task Management System, built with React and designed for seamless task organization and productivity.

[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0+-06B6D4?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

> **Frontend Interface for the Task Management System** | [API Repository](https://github.com/leoleikhiel/TaskManagementAPI)

---

## 🌟 Overview

A beautiful and intuitive task management interface featuring calendar views, advanced filtering, note-taking, and real-time analytics. Built with modern React patterns and best practices.

**Key Highlights:**
- 📅 Multiple calendar views (daily, weekly, monthly)
- 📝 Rich task notes with editing capabilities
- 🔍 Advanced search and filtering
- 📊 Interactive analytics dashboard
- 🎨 Modern, responsive UI design
- 🔐 Secure JWT authentication

---

## ✨ Features

### Task Management
- ✅ Create, edit, and delete tasks
- ✅ Task categorization with custom categories
- ✅ Priority levels (Low, Medium, High)
- ✅ Due dates and scheduled dates
- ✅ Task completion tracking
- ✅ Bulk operations (complete all, delete multiple)

### Calendar & Scheduling
- 📅 **Today View** - Focus on today's tasks
- 📆 **Week View** - Monday to Sunday overview
- 🗓️ **Month View** - Full calendar grid
- ⚠️ **Overdue View** - Prioritized overdue tasks
- 🔄 **Custom Date Ranges** - Flexible date filtering

### Task Notes
- 📝 Add detailed notes to tasks
- ⏱️ Edit notes within 1-hour window
- 📜 View note history with timestamps
- 🗑️ Delete notes when needed

### Search & Filter
- 🔍 Full-text search across tasks
- 🏷️ Filter by category
- ✔️ Filter by completion status
- ⭐ Filter by priority level
- 🎯 Combined multi-criteria filtering

### Analytics Dashboard
- 📊 Task completion statistics
- 📈 Category breakdown
- 🎯 Productivity trends
- ⏰ Overdue task insights

### User Experience
- 🎨 Clean, modern interface
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast and smooth interactions
- 🌙 Dark mode support (planned)
- ♿ Accessible components

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18+ | UI framework |
| TypeScript | Type safety and developer experience |
| React Router | Client-side routing |
| Axios | HTTP client for API calls |
| Tailwind CSS | Utility-first styling |
| date-fns | Date manipulation |
| React Hook Form | Form handling |
| Context API | State management |
| Lucide React | Icon library |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm
- [Task Management API](https://github.com/leoleikhiel/TaskManagementAPI) running locally or deployed

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/leoleikhiel/task-management-ui.git
cd task-management-ui
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API endpoint**

Create `.env` file:
```env
REACT_APP_API_URL=https://localhost:7001/api
```

Or update `src/config/api.ts`:
```typescript
export const API_BASE_URL = 'https://localhost:7001/api';
```

4. **Start development server**
```bash
npm start
```

5. **Open in browser**
```
http://localhost:3000
```

---

## 📁 Project Structure

```
task-management-ui/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── auth/           # Authentication components
│   │   ├── tasks/          # Task-related components
│   │   ├── calendar/       # Calendar views
│   │   ├── notes/          # Note components
│   │   └── common/         # Shared components
│   ├── pages/              # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Tasks.tsx
│   │   └── Calendar.tsx
│   ├── services/           # API service layer
│   │   ├── authService.ts
│   │   ├── taskService.ts
│   │   └── noteService.ts
│   ├── context/            # React Context providers
│   │   └── AuthContext.tsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useTasks.ts
│   │   └── useCalendar.ts
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Helper functions
│   ├── config/             # Configuration files
│   ├── App.tsx             # Main app component
│   └── index.tsx           # Entry point
├── package.json
└── tailwind.config.js
```

---

## 🎨 UI Components

### Core Components
- **TaskCard** - Individual task display
- **TaskForm** - Create/edit task form
- **TaskList** - Scrollable task collection
- **CalendarGrid** - Monthly calendar view
- **CalendarDayView** - Single day detail
- **NoteCard** - Task note display
- **NoteForm** - Add/edit note form
- **SearchBar** - Task search input
- **FilterPanel** - Multi-criteria filter controls
- **AnalyticsDashboard** - Statistics and charts
- **CategoryBadge** - Colored category labels
- **PriorityIndicator** - Visual priority markers

### Authentication
- **LoginForm** - User login
- **RegisterForm** - New user registration
- **ProtectedRoute** - Route guarding

---

## 🔐 Authentication Flow

```typescript
// Login flow
1. User submits credentials
2. API returns JWT token
3. Token stored in localStorage
4. Token added to API requests
5. Auto-redirect to dashboard

// Protected routes
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

// Token refresh
- Token expires after 2 hours
- User redirected to login
- Previous route saved for post-login redirect
```

---

## 📡 API Integration

### Service Layer Architecture
```typescript
// services/taskService.ts
export const taskService = {
  getAllTasks: () => api.get('/tasks'),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  createTask: (data) => api.post('/tasks', data),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
  getTodayTasks: () => api.get('/tasks/today'),
  getWeekTasks: () => api.get('/tasks/week'),
  getOverdueTasks: () => api.get('/tasks/overdue'),
  // ... more methods
};
```

### Axios Configuration
```typescript
// Automatic token injection
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
    return Promise.reject(error);
  }
);
```

---

## 🎯 Key Features Implementation

### Calendar Integration
```typescript
// Get tasks for a specific date range
const { data } = await taskService.getCalendarTasks(startDate, endDate);

// Group tasks by date
const tasksByDate = groupBy(data, (task) => 
  format(new Date(task.scheduledDate || task.dueDate), 'yyyy-MM-dd')
);

// Render calendar grid
<CalendarGrid tasks={tasksByDate} />
```

### Real-time Search
```typescript
// Debounced search input
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearch = useDebounce(searchTerm, 300);

useEffect(() => {
  if (debouncedSearch) {
    searchTasks(debouncedSearch);
  }
}, [debouncedSearch]);
```

### Task Notes with Edit Window
```typescript
// Check if note is editable (1-hour window)
const isEditable = (note) => {
  const hoursSinceCreation = differenceInHours(
    new Date(),
    new Date(note.createdAt)
  );
  return hoursSinceCreation < 1;
};

// Show edit button conditionally
{isEditable(note) && (
  <button onClick={() => editNote(note.id)}>Edit</button>
)}
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
sm: 640px   /* Tablets */
md: 768px   /* Small laptops */
lg: 1024px  /* Desktops */
xl: 1280px  /* Large screens */
2xl: 1536px /* Extra large */
```

### Example Usage
```jsx
<div className="
  grid 
  grid-cols-1 
  md:grid-cols-2 
  lg:grid-cols-3 
  gap-4
">
  {/* Responsive grid layout */}
</div>
```

---

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Test Coverage
```bash
npm run test:coverage
```

### End-to-End Testing (Planned)
- Cypress for E2E tests
- Component testing with React Testing Library

---

## 🎨 Styling Guide

### Tailwind Utility Classes
```jsx
// Common patterns
<button className="
  bg-blue-600 
  hover:bg-blue-700 
  text-white 
  font-semibold 
  py-2 px-4 
  rounded-lg 
  transition-colors
">
  Click Me
</button>
```

### Color Palette
```javascript
// tailwind.config.js
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
}
```

---

## 🚀 Building for Production

### Build Application
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Environment Variables
```env
# Production
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ENV=production
```

---

## 🐛 Common Issues & Solutions

### Issue: "Network Error / API not reachable"
```bash
# Check API is running
# Verify REACT_APP_API_URL in .env
# Check CORS settings in API
```

### Issue: "Token expired"
```bash
# Tokens expire after 2 hours
# Re-login to get new token
# Implement token refresh (future enhancement)
```

### Issue: "Build fails"
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 🛣️ Roadmap

### ✅ Phase 1: Core Features (Completed)
- [x] Authentication UI
- [x] Task CRUD interface
- [x] Basic calendar view
- [x] Search and filter
- [x] Task notes interface

### 🔄 Phase 2: Enhanced UX (In Progress)
- [ ] Drag-and-drop task reordering
- [ ] Keyboard shortcuts
- [ ] Toast notifications
- [ ] Loading skeletons
- [ ] Error boundaries

### 📋 Phase 3: Advanced Features (Planned)
- [ ] Dark mode toggle
- [ ] Export tasks (CSV, PDF)
- [ ] Task templates
- [ ] Recurring tasks
- [ ] Task sharing/collaboration
- [ ] Mobile app (React Native)

### 🚀 Phase 4: Optimization (Future)
- [ ] PWA capabilities
- [ ] Offline mode
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Internationalization (i18n)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Leotero Quirequire**
- LinkedIn: [linkedin.com/in/leotero-quirequire-32ab66156](https://www.linkedin.com/in/leotero-quirequire-32ab66156/)
- GitHub: [@leoleikhiel](https://github.com/leoleikhiel)
- Portfolio: [Coming Soon]

---

## 🙏 Acknowledgments

Built to demonstrate:
- Modern React development patterns
- TypeScript integration
- Clean component architecture
- Responsive design principles
- API integration best practices
- User experience design

---

## 📖 Resources

**Official Documentation:**
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com/)

**Learning Resources:**
- React Patterns
- TypeScript Best Practices
- Web Accessibility Guidelines

---

## 🔗 Related Repositories

- **Backend API:** [TaskManagementAPI](https://github.com/leoleikhiel/TaskManagementAPI)

---

## 📞 Support

Having issues? Check out:
- [GitHub Issues](https://github.com/leoleikhiel/task-management-ui/issues)
- [API Documentation](https://github.com/leoleikhiel/TaskManagementAPI)

---

**Built with ❤️ using React & Tailwind CSS**

*A modern, responsive task management interface demonstrating professional frontend development and user-centric design.*

**Version:** 1.0.0  
**Last Updated:** December 2025  
**Status:** Active Development