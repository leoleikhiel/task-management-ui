# 📋 Task Management UI

A modern, responsive task management application built with React 18, Material-UI, and integrated with ASP.NET Core backend API.

[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5-blue)](https://mui.com/)
[![Vite](https://img.shields.io/badge/Vite-5-purple)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[🎬 Live Demo](#) | [📖 Documentation](#) | [🐛 Report Bug](https://github.com/yourusername/task-management-ui/issues)

---

## 🌟 Features

### ✅ Core Features
- **JWT Authentication** - Secure login with token-based authentication
- **Task Management** - Full CRUD operations for tasks
- **Category System** - Organize tasks with color-coded categories
- **Task Notes** - Add notes to tasks with 1-hour edit window
- **Calendar View** - Visual timeline with React Big Calendar
- **Multiple Views** - Dashboard (Today), All Tasks, Calendar, Overdue
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### 🎨 User Interface
- **Material-UI Components** - Professional, accessible UI
- **Dark Theme** - Purple gradient with frosted glass effects
- **Smooth Animations** - Hover effects and transitions
- **Empty States** - Helpful messages when no data
- **Loading Indicators** - Visual feedback during API calls
- **Snackbar Notifications** - Success/error messages

### 📱 Responsive Features
- **Mobile Navigation** - Hamburger menu with drawer
- **Fullscreen Modals** - Better mobile experience
- **Adaptive Calendar** - Simplified views on small screens
- **Touch-Friendly** - Optimized for touch interactions

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Backend API running (see [backend repo](https://github.com/yourusername/task-management-api))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/task-management-ui.git
cd task-management-ui

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Environment Variables

Create `.env` file in the root directory:

```env
VITE_API_URL=https://localhost:7081
```

For production:
```env
VITE_API_URL=https://your-api-url.azurewebsites.net
```

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # App shell with navigation
│   ├── TaskCard.jsx    # Individual task display
│   ├── TaskList.jsx    # Reusable task list with states
│   ├── TaskFormModal.jsx   # Create/Edit task modal
│   ├── TaskNotes.jsx   # Notes management component
│   └── ManageCategoriesModal.jsx
├── contexts/           # React Context providers
│   ├── AuthContext.jsx    # Authentication state
│   └── TaskContext.jsx    # Task refresh triggers
├── pages/              # Route components
│   ├── Login.jsx       # Authentication page
│   ├── Dashboard.jsx   # Today's tasks
│   ├── AllTasks.jsx    # Complete task list
│   ├── Calendar.jsx    # Calendar view
│   └── Overdue.jsx     # Overdue tasks
├── services/           # API communication (minimal usage)
│   ├── api.js
│   └── taskService.js
├── theme.js            # Material-UI theme configuration
├── calendar-styles.css # React Big Calendar customization
├── App.jsx             # Root component with routing
└── main.jsx            # Entry point
```

---

## 🛠️ Technologies Used

### Core
- **React 18.3** - UI library
- **Vite 5** - Build tool and dev server
- **React Router 6** - Client-side routing

### UI Framework
- **Material-UI (MUI) 6** - Component library
- **Material Icons** - Icon set

### State Management
- **React Context API** - Global state
- **React Hooks** - Local state management

### API & Data
- **Axios** - HTTP client
- **React Big Calendar** - Calendar component
- **Moment.js** - Date manipulation

---

## 🎯 Key Components

### AuthContext
Manages authentication state globally:
```jsx
const { user, token, isAuthenticated, login, logout } = useAuth();
```

Features:
- JWT token storage (localStorage)
- Automatic token injection in API calls
- Auto-logout on 401 responses
- Token expiration handling

### TaskContext
Handles task state refresh across components:
```jsx
const { triggerRefresh, successMessage } = useTaskContext();
```

Pattern:
```jsx
// Any component can trigger refresh
await createTask(data);
triggerRefresh('Task created successfully!');

// All pages with tasks auto-refresh
useEffect(() => {
  fetchTasks();
}, [refreshTrigger]);
```

### TaskList Component
Reusable list component with:
- Loading states
- Error handling
- Empty states
- Task cards rendering
- Toggle completion
- Click to edit

Usage:
```jsx
<TaskList 
  apiEndpoint="https://localhost:7081/api/tasks/today"
  emptyMessage="No tasks for today!"
/>
```

### Layout Component
App shell providing:
- AppBar with navigation
- Responsive drawer menu
- SpeedDial FAB (Create task, Manage categories)
- User info and logout

---

## 🎨 Theme & Styling

### Color Palette
```javascript
{
  primary: '#667eea',        // Purple
  primaryDark: '#764ba2',    // Dark purple
  success: '#4CAF50',        // Green
  error: '#f44336',          // Red
  warning: '#ff9800',        // Orange
  
  categories: {
    Work: '#2196F3',         // Blue
    Personal: '#4CAF50',     // Green
    Shopping: '#FF9800',     // Orange
    Health: '#E91E63',       // Pink
    Finance: '#9C27B0',      // Purple
    Fitness: '#00BCD4',      // Cyan
    Learning: '#673AB7',     // Deep Purple
    Home: '#795548'          // Brown
  }
}
```

### Gradients
- **Primary:** Purple gradient for AppBar
- **Background:** Light gray gradient
- **Dashboard:** Purple text gradient
- **All Tasks:** Green text gradient
- **Overdue:** Red/orange text gradient
- **Calendar:** Red/cyan text gradient

---

## 📱 Responsive Breakpoints

Using Material-UI breakpoints:
- **xs:** 0px - 599px (Phone)
- **sm:** 600px - 899px (Tablet portrait)
- **md:** 900px - 1199px (Tablet landscape)
- **lg:** 1200px - 1535px (Desktop)
- **xl:** 1536px+ (Large desktop)

**Mobile threshold:** `theme.breakpoints.down('md')` (< 900px)

Features:
- Hamburger menu on mobile
- Fullscreen modals on phones
- Simplified calendar views
- Responsive padding/spacing

---

## 🔐 Authentication Flow

```
1. User enters email/password
   ↓
2. POST /api/auth/login
   ↓
3. Backend validates credentials
   ↓
4. Returns { token, user }
   ↓
5. Store in localStorage
   ↓
6. Set axios default Authorization header
   ↓
7. Redirect to Dashboard
   ↓
8. All API calls include token
   ↓
9. On 401 response → Auto logout
```

### Protected Routes
```jsx
{isAuthenticated ? (
  <Layout>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      {/* ... */}
    </Routes>
  </Layout>
) : (
  <Routes>
    <Route path="*" element={<Login />} />
  </Routes>
)}
```

---

## 🗓️ Calendar Integration

### Features
- Multiple views: Month, Week, Day, Agenda
- Color-coded events (upcoming/completed/overdue)
- Click event to edit task
- Navigate between dates
- Responsive views (Day + Agenda on mobile)

### Event Colors
- **Purple** - Upcoming tasks
- **Green** (70% opacity) - Completed tasks
- **Red** - Overdue tasks

### Data Flow
```javascript
// Fetch tasks → Filter by date → Map to calendar events
tasks
  .filter(task => task.scheduledDate || task.dueDate)
  .map(task => ({
    id: task.id,
    title: task.title,
    start: new Date(task.scheduledDate || task.dueDate),
    end: new Date(task.scheduledDate || task.dueDate),
    allDay: true,
    resource: task  // Full task object
  }))
```

---

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Quality
- ESLint configured for React
- Follows React best practices
- Component-based architecture
- Reusable patterns

### Performance Considerations
- Optimistic UI updates
- Lazy loading (potential improvement)
- Memoization (potential improvement)
- Code splitting via routes

---

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

Output: `dist/` directory

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Deploy to Netlify

```bash
# Build
npm run build

# Deploy dist/ folder via Netlify UI
# or use Netlify CLI
```

### Environment Variables in Production
Set in hosting platform:
- `VITE_API_URL` - Backend API URL

---

## 🐛 Troubleshooting

### "API call fails with CORS error"
**Solution:** Ensure backend CORS is configured for your frontend URL

### "Token expired" messages
**Solution:** Normal behavior - user will be redirected to login

### "Calendar buttons don't work"
**Solution:** Hard refresh browser (Ctrl+Shift+R)

### "Mobile menu doesn't open"
**Solution:** Check if `isMobile` is detecting correctly

---

## 🔮 Future Enhancements

### Planned Features
- [ ] Google OAuth integration
- [ ] Google Calendar two-way sync
- [ ] Dark mode toggle
- [ ] Search and advanced filtering
- [ ] Task drag-and-drop reordering
- [ ] Export tasks (CSV/PDF)
- [ ] Keyboard shortcuts
- [ ] Offline support (PWA)

### Performance Optimizations
- [ ] React.memo for expensive components
- [ ] Virtual scrolling for large lists
- [ ] Image optimization
- [ ] Code splitting per route

---

## 📝 API Integration

This frontend connects to the [Task Management API](https://github.com/yourusername/task-management-api).

### Required Endpoints

**Authentication:**
- POST `/api/auth/login`
- POST `/api/auth/register`

**Tasks:**
- GET `/api/tasks` - All tasks
- GET `/api/tasks/today` - Today's tasks
- GET `/api/tasks/week` - This week
- GET `/api/tasks/overdue` - Overdue tasks
- GET `/api/tasks/{id}` - Single task
- POST `/api/tasks` - Create task
- PUT `/api/tasks/{id}` - Update task
- DELETE `/api/tasks/{id}` - Delete task

**Notes:**
- GET `/api/tasks/{id}/notes`
- POST `/api/tasks/{id}/notes`
- PUT `/api/tasks/{id}/notes/{noteId}`
- DELETE `/api/tasks/{id}/notes/{noteId}`

**Categories:**
- GET `/api/categories`
- POST `/api/categories`
- DELETE `/api/categories/{id}`

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
1. Follow existing code style
2. Use Material-UI components
3. Maintain responsive design
4. Add comments for complex logic
5. Test on mobile devices

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Leotero Quirequire**
- LinkedIn: [Leotero Quirequire](https://www.linkedin.com/in/leotero-quirequire-32ab66156/)
- GitHub: [@leoleikhiel](https://github.com/leoleikhiel)
- Portfolio: [Coming Soon](#)

---

## 🙏 Acknowledgments

- Backend API: [Task Management API](https://github.com/yourusername/task-management-api)
- Material-UI for the component library
- React Big Calendar for calendar functionality
- The React community for excellent documentation

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)
*Today's tasks with color-coded categories*

### Calendar View
![Calendar](screenshots/calendar.png)
*Visual timeline of all tasks*

### Mobile Responsive
![Mobile](screenshots/mobile.png)
*Hamburger menu and fullscreen modals*

### Task Notes
![Notes](screenshots/notes.png)
*Add and edit task notes*

---

## 🚀 Getting Started Guide

### For Beginners

1. **Clone both repositories:**
   ```bash
   git clone https://github.com/yourusername/task-management-api.git
   git clone https://github.com/yourusername/task-management-ui.git
   ```

2. **Start backend first:**
   ```bash
   cd task-management-api
   dotnet run
   ```

3. **Then start frontend:**
   ```bash
   cd task-management-ui
   npm install
   npm run dev
   ```

4. **Open browser:** `http://localhost:5173`

5. **Test login:** Use seeded credentials from backend

---

## 💡 Learning Resources

Built this app to learn React? Check out:
- [React Official Tutorial](https://react.dev/learn)
- [Material-UI Documentation](https://mui.com/material-ui/getting-started/)
- [React Router Guide](https://reactrouter.com/en/main)
- [Full-Stack Development Path](#)

---

**⭐ If you found this helpful, please star the repository!**

---

*Last Updated: December 2024*
*Version: 1.0.0*
*Status: ✅ Production Ready*