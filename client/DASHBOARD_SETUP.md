# Dashboard Documentation

## Overview

A modern, responsive Jira-inspired dashboard built with React and Tailwind CSS. Features a collapsible sidebar, top navigation, statistics cards, task management interface, and dark mode support.

## Components

### 1. **Dashboard.jsx** (Main Page)

The complete dashboard page with all sections integrated.

**Features:**

- Welcome header with dynamic greeting
- 4 statistics cards showing key metrics
- Recent tasks list (5 tasks displayed)
- Project progress tracking
- Upcoming deadlines widget
- Quick actions panel
- Dark mode toggle
- Responsive grid layout

**Usage:**

```jsx
import Dashboard from "./pages/Dashboard";

// In your App.jsx
<Route path="/dashboard" element={<Dashboard />} />;
```

### 2. **Sidebar.jsx**

Collapsible navigation sidebar with project list.

**Features:**

- Logo with gradient text
- Main menu items (Dashboard, Projects, Tasks, Team, Reports)
- Collapse/expand toggle
- Active route highlighting
- Recent projects list
- Status indicator dots

**Props:** None (uses React Router's `useLocation`)

**Usage:**

```jsx
import Sidebar from "./components/Sidebar";

<Sidebar />;
```

### 3. **Navbar.jsx**

Top navigation bar with search, notifications, theme, and user profile.

**Features:**

- Search functionality
- Notification bell with indicator
- Dark/Light theme toggle
- User profile dropdown
- Responsive design

**Props:** None

**Usage:**

```jsx
import Navbar from "./components/Navbar";

<Navbar />;
```

### 4. **StatCard.jsx**

Reusable statistics card component.

**Props:**

- `title` (string): Card title
- `value` (string/number): Main value displayed
- `icon` (string): Emoji icon
- `trend` (number): Percentage trend (positive/negative)
- `color` (string): One of 'purple', 'blue', 'green', 'orange'

**Example:**

```jsx
<StatCard title="Active Tasks" value="24" icon="✓" trend={12} color="purple" />
```

### 5. **TaskItem.jsx**

Individual task row component for task lists.

**Props:**

- `task` (object): Task object with properties:
  - `title`: Task name
  - `project`: Project name
  - `status`: 'Todo', 'In Progress', or 'Done'
  - `priority`: 'Low', 'Medium', or 'High'
  - `assignee`: Assignee name
  - `dueDate`: Due date string

**Example:**

```jsx
const task = {
  id: 1,
  title: 'Design new landing page',
  project: 'Frontend App',
  status: 'In Progress',
  priority: 'High',
  assignee: 'Sarah',
  dueDate: 'May 25'
}

<TaskItem task={task} />
```

### 6. **DashboardLayout.jsx**

Wrapper layout component for consistent page structure.

**Features:**

- Combines Sidebar and Navbar
- Handles responsive margins
- Template for creating new dashboard pages

**Usage:**

```jsx
import DashboardLayout from "./components/DashboardLayout";

export default function CustomPage() {
  return <DashboardLayout>{/* Your page content here */}</DashboardLayout>;
}
```

## Styling

### Tailwind Classes Used

- **Spacing**: `p-`, `m-`, `gap-`
- **Colors**: `bg-`, `text-`, `border-`
- **Typography**: `text-`, `font-`
- **Layout**: `flex`, `grid`, `lg:col-span-`
- **Responsive**: `md:`, `lg:`, `hidden sm:inline`
- **Effects**: `shadow-`, `hover:`, `transition-`, `rounded-`

### Color Palette

- **Primary**: Purple (`#a855f7` / `#9333ea`)
- **Secondary**: Blue, Green, Orange
- **Dark Mode**: Supported with `dark:` prefix
- **Backgrounds**: White (light), Gray-800/950 (dark)

## Responsive Breakpoints

- **Mobile** (< 640px): Single column, collapsed sidebar
- **Tablet** (640px - 1024px): Collapsed sidebar (5rem width)
- **Desktop** (> 1024px): Full sidebar (16rem width), multi-column grid

## Dark Mode

Dark mode is controlled by the `darkMode` state in Dashboard:

```jsx
const [darkMode, setDarkMode] = useState(true);

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [darkMode]);
```

Toggle dark mode by clicking the theme button in Navbar.

## Sample Data

### Statistics

```javascript
const stats = [
  { title: "Active Tasks", value: "24", icon: "✓", trend: 12, color: "purple" },
  { title: "In Progress", value: "8", icon: "⚙️", trend: 5, color: "blue" },
  { title: "Completed", value: "156", icon: "🎉", trend: 8, color: "green" },
  { title: "Team Members", value: "12", icon: "👥", trend: 2, color: "orange" },
];
```

### Project Progress

```javascript
const projectStats = [
  { name: "Frontend App", progress: 65, color: "bg-blue-500" },
  { name: "Backend API", progress: 45, color: "bg-purple-500" },
  { name: "Mobile App", progress: 80, color: "bg-pink-500" },
];
```

### Tasks

```javascript
const recentTasks = [
  {
    id: 1,
    title: "Design new landing page",
    project: "Frontend App",
    status: "In Progress",
    priority: "High",
    assignee: "Sarah",
    dueDate: "May 25",
  },
  // ... more tasks
];
```

## Integration Steps

### 1. Import Dashboard in App.jsx

```jsx
import Dashboard from "./pages/Dashboard";
```

### 2. Add Route

```jsx
<Route path="/dashboard" element={<Dashboard />} />
```

### 3. Update Main Navigation

```jsx
<Link to="/dashboard">Dashboard</Link>
```

## Customization

### Change Colors

Edit the color values in component className attributes:

```jsx
// Change from purple to blue
className = "bg-blue-600 hover:bg-blue-700";
```

### Add Menu Items

Update the `menuItems` array in Sidebar.jsx:

```javascript
const menuItems = [
  { id: 1, label: "Dashboard", path: "/dashboard", icon: "📊" },
  // Add new item
  { id: 6, label: "Analytics", path: "/analytics", icon: "📊" },
];
```

### Modify Statistics

Update the `stats` array in Dashboard.jsx with your own metrics.

### Add Task Filters

Extend TaskItem or create a FilterBar component:

```jsx
<select onChange={(e) => setStatusFilter(e.target.value)}>
  <option value="">All Status</option>
  <option value="Todo">Todo</option>
  <option value="In Progress">In Progress</option>
  <option value="Done">Done</option>
</select>
```

## Performance Considerations

1. **Lazy Loading**: Import Dashboard pages with React.lazy()
2. **Memoization**: Use React.memo() for StatCard and TaskItem
3. **Virtualization**: For large task lists, use react-window
4. **Image Optimization**: Use Next.js Image component or optimized image service

## Accessibility

- Semantic HTML elements used throughout
- ARIA labels for icons and buttons
- Keyboard navigation support
- High contrast dark mode
- Focus indicators on interactive elements

## Future Enhancements

- [ ] Real-time data integration with backend API
- [ ] Drag-and-drop task management
- [ ] Advanced filtering and search
- [ ] Custom dashboard widgets
- [ ] Export data to CSV/PDF
- [ ] Email notifications
- [ ] Team collaboration features
- [ ] Analytics and reporting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- React 18+
- React Router DOM 7+
- Tailwind CSS 4+
- JavaScript (ES6+)

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Router Documentation](https://reactrouter.com)
- [Jira UI Inspiration](https://www.atlassian.com/software/jira)
- [Heroicons (Icons)](https://heroicons.com)
