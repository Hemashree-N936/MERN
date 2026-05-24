# API Utility Quick Reference

## Installation

The axios package should already be installed. If not:

```bash
npm install axios
```

## Quick Start

### 1. Create .env.local

```
VITE_API_URL=http://localhost:5000/api
```

### 2. Import API

```javascript
import api from "./services/api";
```

### 3. Make Requests

```javascript
// Token is automatically attached
const response = await api.get("/tasks");
```

## Common Tasks

### Login

```javascript
import { loginUser } from "./services/authService";

const { user, token } = await loginUser({
  email: "user@example.com",
  password: "password",
});
```

### Check Authentication

```javascript
import { isAuthenticated } from "./services/api";

if (isAuthenticated()) {
  // User is logged in
}
```

### Fetch Data

```javascript
import { fetchProjectTasks } from "./services/taskApi";

const tasks = await fetchProjectTasks("project-id");
```

### Create Data

```javascript
import { createTask } from "./services/taskApi";

const newTask = await createTask({
  title: "Task title",
  description: "Description",
  project: "project-id",
});
```

### Update Data

```javascript
import { updateTask } from "./services/taskApi";

const updated = await updateTask("task-id", {
  title: "Updated title",
  status: "In Progress",
});
```

### Delete Data

```javascript
import { deleteTask } from "./services/taskApi";

await deleteTask("task-id");
```

### Handle Errors

```javascript
try {
  const response = await api.get("/tasks");
} catch (error) {
  console.error("Status:", error.status);
  console.error("Message:", error.message);
}
```

## File Structure

```
src/
├── services/
│   ├── api.js                 # Main API utility
│   ├── authService.js         # Auth operations
│   └── taskApi.js             # Task operations
├── utils/
│   └── kanbanUtils.js         # Helper functions
└── components/
    └── ExampleComponent.jsx   # Usage example
```

## Token Management

```javascript
import { setToken, getToken, clearAuth, isAuthenticated } from "./services/api";

// Set token
setToken("your-token");

// Get token
const token = getToken();

// Check if authenticated
if (isAuthenticated()) {
}

// Clear token
clearAuth();
```

## Request Methods

```javascript
// GET
api.get("/endpoint");
api.get("/endpoint", { params: { key: "value" } });

// POST
api.post("/endpoint", { data: "value" });

// PUT
api.put("/endpoint/id", { data: "value" });

// PATCH
api.patch("/endpoint/id", { field: "value" });

// DELETE
api.delete("/endpoint/id");
```

## Environment Variables

```javascript
// Access in code
import.meta.env.VITE_API_URL;
import.meta.env.VITE_APP_NAME;
import.meta.env.DEV; // true/false
import.meta.env.PROD; // true/false
```

## Response Format

```javascript
const response = await api.get("/tasks");

// response.data contains:
// {
//   success: true,
//   tasks: [...],
//   message: 'Success message'
// }
```

## Error Handling

```javascript
catch (error) {
  // error object:
  // {
  //   status: 401,
  //   message: 'Error message',
  //   data: { /* full response */ }
  // }
}
```

## Interceptors

Request and response interceptors handle:

- ✅ Automatic JWT token attachment
- ✅ 401 error handling (redirect to login)
- ✅ Error logging
- ✅ Network error handling

No additional setup needed!

## TypeScript Support

If using TypeScript, create types for responses:

```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: "Todo" | "In Progress" | "Done";
  priority: "Low" | "Medium" | "High";
  assignee: string;
  dueDate: string;
}

interface TaskResponse {
  success: boolean;
  task: Task;
}
```

## Performance Tips

1. Cache responses when possible
2. Debounce search requests
3. Use pagination for large datasets
4. Batch requests when applicable
5. Implement loading states
6. Handle errors gracefully

## Common Patterns

### With React Hooks

```javascript
useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await api.get("/tasks");
      setData(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);
```

### With async/await

```javascript
async function loadData() {
  try {
    const response = await api.get("/tasks");
    return response.data;
  } catch (error) {
    console.error("Error:", error.message);
  }
}
```

### With Promise chains

```javascript
api
  .get("/tasks")
  .then((response) => console.log(response.data))
  .catch((error) => console.error(error.message));
```

## Debugging

Enable logging:

```javascript
// In api.js or components
if (import.meta.env.DEV) {
  console.log("API Request:", config);
  console.log("API Response:", response);
}
```

Check token:

```javascript
console.log("Current token:", getToken());
console.log("Is authenticated:", isAuthenticated());
```

Monitor API calls:

```javascript
// Open browser DevTools → Network tab
// Look for XHR/Fetch requests
// Check Authorization header in request
```

## Security Notes

- ✅ Token stored securely in localStorage
- ✅ Token automatically sent with requests
- ✅ 401 errors clear token automatically
- ✅ HTTPS recommended for production
- ✅ Validate all user inputs
- ✅ Use CORS properly on backend
