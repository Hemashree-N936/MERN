# Kanban Board Component Documentation

## Overview

A fully functional Kanban board component built with React and `react-beautiful-dnd`. Features smooth drag-and-drop functionality, responsive design, dark mode support, and real-time state updates.

## Components

### 1. **KanbanBoard.jsx** (Main Component)

The complete Kanban board with state management and drag-drop logic.

**Features:**

- Three columns: Todo, In Progress, Done
- 8 sample tasks with realistic data
- Drag-and-drop between columns
- Real-time state updates
- Task statistics display
- Console logging for debugging
- Sidebar and navbar integration

**State Structure:**

```javascript
tasks: {
  'task-1': {
    id: '1',
    title: 'Task title',
    description: 'Task description',
    project: 'Project name',
    priority: 'High|Medium|Low',
    assignee: 'Name',
    dueDate: 'May 25',
    status: 'todo|in-progress|done'
  }
}

tasksByColumn: {
  'column-1': ['task-1', 'task-2'],
  'column-2': ['task-3'],
  'column-3': ['task-4']
}
```

**Key Methods:**

- `handleDragEnd()` - Manages drag operations, updates state

**Usage:**

```jsx
import KanbanBoard from "./components/KanbanBoard";

<Route path="/kanban" element={<KanbanBoard />} />;
```

### 2. **KanbanColumn.jsx**

Column container for displaying tasks with drop zone.

**Props:**

- `column` (object): Column metadata
  - `id`: Column identifier
  - `title`: Display name (Todo, In Progress, Done)
- `tasks` (array): Task objects to display

**Features:**

- Drop zone with visual feedback
- Column header with task count
- "Add Task" button
- Empty state message
- Color-coded by column type
- Dark mode support

**Usage:**

```jsx
<KanbanColumn column={columns["column-1"]} tasks={columnTasks} />
```

### 3. **TaskCard.jsx**

Individual draggable task card.

**Props:**

- `task` (object): Task data
- `index` (number): Position in column

**Task Object Structure:**

```javascript
{
  id: '1',
  title: 'Task title',
  description: 'Optional description',
  project: 'Project name',
  priority: 'High|Medium|Low',
  assignee: 'Assignee name',
  dueDate: 'May 25'
}
```

**Features:**

- Draggable with smooth animations
- Priority color-coded left border
- Project badge
- Priority badge
- Assignee avatar
- Due date display
- Hover effects
- Drag feedback with scale/rotate

**Usage:**

```jsx
<TaskCard task={taskObject} index={0} />
```

### 4. **KanbanPage.jsx**

Page wrapper for routing.

**Usage:**

```jsx
import KanbanPage from "./pages/KanbanPage";

<Route path="/board" element={<KanbanPage />} />;
```

## Drag-and-Drop Logic

### How It Works:

1. **Drag Start**: User picks up a task card
2. **Drag Over**: Column highlights with ring effect
3. **Drop**: Task moves to new column
4. **State Update**:
   - Remove task from source column
   - Add task to destination column
   - Update task status
   - Persist to state

### Code Example:

```javascript
const handleDragEnd = (result) => {
  const { source, destination, draggableId } = result;

  // Skip if no valid destination
  if (!destination) return;

  // Skip if dropped in same position
  if (
    source.droppableId === destination.droppableId &&
    source.index === destination.index
  )
    return;

  // Update columns and task status
  // ... state updates ...
};
```

## State Management

### Initial State:

```javascript
const [tasks, setTasks] = useState({
  "task-1": {
    /* task data */
  },
  // ... more tasks
});

const [tasksByColumn, setTasksByColumn] = useState({
  "column-1": ["task-1", "task-2", "task-3"],
  "column-2": ["task-4", "task-5", "task-6"],
  "column-3": ["task-7", "task-8"],
});
```

### Update After Drag:

```javascript
// Update task status
setTasks({
  ...tasks,
  [draggableId]: { ...task, status: newStatus },
});

// Update column task list
setTasksByColumn({
  ...tasksByColumn,
  [source.droppableId]: sourceColumn,
  [destination.droppableId]: destColumn,
});
```

## Styling with Tailwind CSS

### Color Schemes:

**Task Priority:**

- `High`: Red border (`border-red-500`)
- `Medium`: Yellow border (`border-yellow-500`)
- `Low`: Blue border (`border-blue-500`)

**Column Headers:**

- `Todo`: Gray (`bg-gray-500`)
- `In Progress`: Blue (`bg-blue-500`)
- `Done`: Green (`bg-green-500`)

**Drag States:**

- `isDragging`: Scale-105, rotate-3, shadow-lg
- `isDraggingOver`: Ring effect, purple highlight

### Responsive Classes:

- `grid-cols-1 lg:grid-cols-3`: Single column on mobile, 3 columns on desktop
- `min-h-screen lg:min-h-[600px]`: Full height mobile, fixed height desktop
- `w-full lg:w-96`: Full width mobile, fixed width desktop

## Integration Steps

### 1. Install Dependencies

```bash
npm install react-beautiful-dnd
```

### 2. Import in App.jsx

```jsx
import KanbanPage from "./pages/KanbanPage";
```

### 3. Add Route

```jsx
<Route path="/board" element={<KanbanPage />} />
```

### 4. Add Navigation Link

```jsx
<Link to="/board">Board</Link>
```

## Customization

### Change Column Names

Edit the `columns` object in KanbanBoard.jsx:

```javascript
const columns = {
  "column-1": { id: "column-1", title: "Backlog" },
  "column-2": { id: "column-2", title: "Ready" },
  "column-3": { id: "column-3", title: "Shipped" },
};
```

### Add Custom Task Data

Replace sample tasks in initial state:

```javascript
'task-9': {
  id: '9',
  title: 'Your custom task',
  // ... other properties
  status: 'todo'
}
```

### Change Column Colors

Update `columnColors` in KanbanColumn.jsx:

```javascript
const columnColors = {
  Todo: { header: "bg-indigo-500", text: "text-indigo-700" },
  "In Progress": { header: "bg-cyan-500", text: "text-cyan-700" },
  Done: { header: "bg-lime-500", text: "text-lime-700" },
};
```

### Adjust Card Styling

Modify priority color mapping in TaskCard.jsx:

```javascript
const priorityColors = {
  Low: "border-l-4 border-slate-500 bg-slate-50 dark:bg-slate-900",
  // ... more colors
};
```

## Sample Data Format

```javascript
{
  id: '1',
  title: 'Design user interface',
  description: 'Create mockups for dashboard',
  project: 'Frontend',
  priority: 'High',
  assignee: 'Sarah',
  dueDate: 'May 25',
  status: 'todo'
}
```

## API Integration

### Fetch Tasks from Backend:

```javascript
useEffect(() => {
  const fetchTasks = async () => {
    const response = await fetch("/api/tasks");
    const data = await response.json();

    // Transform data to component format
    const tasksMap = {};
    const columnMap = { "column-1": [], "column-2": [], "column-3": [] };

    data.forEach((task) => {
      tasksMap[`task-${task.id}`] = task;
      if (task.status === "todo") columnMap["column-1"].push(`task-${task.id}`);
      // ... handle other statuses
    });

    setTasks(tasksMap);
    setTasksByColumn(columnMap);
  };

  fetchTasks();
}, []);
```

### Update Task on Backend After Drag:

```javascript
const handleDragEnd = async (result) => {
  // ... existing logic ...

  // Update backend
  await fetch(`/api/tasks/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus }),
  });
};
```

## Features & Capabilities

- ✅ Drag and drop between columns
- ✅ Real-time state updates
- ✅ Smooth animations
- ✅ Visual feedback during drag
- ✅ Empty column state
- ✅ Task statistics
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Tailwind CSS styling
- ✅ Console logging

## Performance Optimization

1. **Memoization**: Wrap TaskCard with React.memo()

```javascript
export default React.memo(TaskCard);
```

2. **Virtual Scrolling**: For large task lists, use react-window

```javascript
import { FixedSizeList } from "react-window";
```

3. **Debouncing**: Debounce state updates if needed

```javascript
const debouncedUpdate = useCallback(
  debounce((newState) => setTasks(newState), 300),
  [],
);
```

## Accessibility

- Keyboard navigation support (built into react-beautiful-dnd)
- ARIA labels on interactive elements
- Color contrast compliance
- Focus indicators
- Semantic HTML structure

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers with touch support

## Common Issues & Solutions

### Issue: Tasks not updating

**Solution**: Ensure state objects are properly spread/immutable:

```javascript
// ❌ Wrong
tasksByColumn["column-1"].push(taskId);

// ✅ Correct
const newColumn = [...tasksByColumn["column-1"], taskId];
setTasksByColumn({ ...tasksByColumn, "column-1": newColumn });
```

### Issue: Drag animation janky

**Solution**: Use `will-change` CSS property:

```css
.dragging {
  will-change: transform;
}
```

### Issue: Columns not aligned

**Solution**: Ensure grid uses consistent heights:

```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-max">
```

## Dependencies

- react (18+)
- react-dom (18+)
- react-beautiful-dnd (13+)
- react-router-dom (7+)
- tailwindcss (4+)

## Future Enhancements

- [ ] Add/edit/delete tasks
- [ ] Task filtering and search
- [ ] Advanced sorting options
- [ ] Multi-select tasks
- [ ] Bulk operations
- [ ] Sprint planning view
- [ ] Timeline view
- [ ] Team collaboration
- [ ] Task comments
- [ ] Activity history
- [ ] Export board
- [ ] Custom columns

## Resources

- [react-beautiful-dnd Documentation](https://github.com/atlassian/react-beautiful-dnd)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Hooks Guide](https://react.dev/reference/react)
- [Drag and Drop Best Practices](https://www.smashingmagazine.com/2024/01/accessible-drag-drop-lists-keyboard-navigation-aria-live-regions/)
