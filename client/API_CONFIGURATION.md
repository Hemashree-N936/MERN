# API Configuration Guide

## Environment Variables Setup

### .env.local (Development)

```
VITE_API_URL=http://localhost:5000/api
```

### .env.production

```
VITE_API_URL=https://api.yourdomain.com/api
```

## Using the API Utility

### Basic Setup

The Axios API utility automatically:

- Sets base URL from `VITE_API_URL` environment variable
- Attaches JWT token from localStorage to all requests
- Handles common HTTP errors (401, 403, 404, 500)
- Redirects to login on authentication failure

### Import & Usage

```javascript
import api from "./services/api";

// Make API calls - token is automatically attached
const response = await api.get("/tasks");
const newTask = await api.post("/tasks", taskData);
```

## Common Patterns

### Authentication Flow

```javascript
import { loginUser, getCurrentUser, logoutUser } from "./services/authService";

// Login
const { user, token, success } = await loginUser({
  email: "user@example.com",
  password: "password123",
});

// Check authentication status
const isAuth = isUserAuthenticated();

// Logout
logoutUser();
```

### API Requests with Token

```javascript
// GET request - token automatically included
const tasks = await api.get("/tasks");

// POST request - token automatically included
const newTask = await api.post("/tasks", {
  title: "New Task",
  description: "Task description",
});

// PUT request - token automatically included
const updated = await api.put(`/tasks/${id}`, updateData);

// DELETE request - token automatically included
await api.delete(`/tasks/${id}`);
```

### Error Handling

```javascript
try {
  const response = await api.post("/auth/login", credentials);
  console.log("Login successful:", response.data);
} catch (error) {
  // Error object includes:
  // - error.status: HTTP status code
  // - error.message: Error message
  // - error.data: Full error response
  console.error("Login failed:", error.message);
}
```

### Query Parameters

```javascript
// With query parameters
const tasks = await api.get("/tasks/project/123", {
  params: {
    status: "Todo",
    priority: "High",
    limit: 10,
  },
});
```

### Request Headers

```javascript
import { getAuthHeader } from "./services/api";

// For custom headers or file uploads
const config = {
  headers: {
    ...getAuthHeader(),
    "X-Custom-Header": "value",
  },
};

const response = await api.post("/upload", formData, config);
```

### File Upload

```javascript
const formData = new FormData();
formData.append("file", file);
formData.append("description", "File description");

const response = await api.post("/upload", formData, {
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
```

## Token Management

### Set Token

```javascript
import { setToken } from "./services/api";

setToken("your-jwt-token");
```

### Get Token

```javascript
import { getToken } from "./services/api";

const token = getToken();
```

### Clear Token

```javascript
import { clearAuth } from "./services/api";

clearAuth(); // Clears token and user data
```

### Check Authentication

```javascript
import { isAuthenticated } from "./services/api";

if (isAuthenticated()) {
  console.log("User is logged in");
}
```

## Service Examples

### Task Service

```javascript
import api from "./api";

export const fetchTasks = (projectId) => api.get(`/tasks/project/${projectId}`);

export const createTask = (taskData) => api.post("/tasks", taskData);

export const updateTask = (taskId, data) => api.put(`/tasks/${taskId}`, data);

export const deleteTask = (taskId) => api.delete(`/tasks/${taskId}`);
```

### Project Service

```javascript
import api from "./api";

export const fetchProjects = () => api.get("/projects");

export const fetchProject = (projectId) => api.get(`/projects/${projectId}`);

export const createProject = (projectData) =>
  api.post("/projects", projectData);

export const updateProject = (projectId, data) =>
  api.put(`/projects/${projectId}`, data);

export const deleteProject = (projectId) =>
  api.delete(`/projects/${projectId}`);
```

## Error Scenarios

### 401 Unauthorized

```
Token is expired or invalid
→ User is redirected to login page
→ Token is cleared from localStorage
```

### 403 Forbidden

```
User doesn't have permission
→ Log error to console
→ Return error to component
```

### 404 Not Found

```
Resource doesn't exist
→ Return error details
→ Handle in component UI
```

### 500 Server Error

```
Server error occurred
→ Log error to console
→ Return error details
→ Show error message to user
```

### Network Error

```
No response from server
→ Return error with message "No response from server"
→ Suggest checking connection
```

## React Component Integration

### Using with Hooks

```javascript
import { useState, useEffect } from "react";
import api from "../services/api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const response = await api.get("/tasks");
        setTasks(response.data.tasks);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}
```

### Custom Hook for API Calls

```javascript
import { useState, useCallback } from "react";
import api from "../services/api";

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (method, url, data = null) => {
    setLoading(true);
    setError(null);

    try {
      const config = data ? { data } : {};
      const response = await api[method](url, config);
      setLoading(false);
      return response.data;
    } catch (err) {
      setError(err.message);
      setLoading(false);
      throw err;
    }
  }, []);

  return { request, loading, error };
};

// Usage
const { request, loading, error } = useApi();
const tasks = await request("get", "/tasks");
```

## Production Considerations

### Base URL Configuration

- Development: `http://localhost:5000/api`
- Staging: `https://staging-api.yourdomain.com/api`
- Production: `https://api.yourdomain.com/api`

### Security

- Always use HTTPS in production
- Store token securely (not in URL params)
- Implement token refresh mechanism
- Handle CORS properly on backend
- Validate all user inputs

### Error Handling

- Log errors to monitoring service (Sentry, LogRocket)
- Show user-friendly error messages
- Retry failed requests (with exponential backoff)
- Handle network timeouts

### Performance

- Cache API responses when possible
- Implement request debouncing
- Use React Query for advanced caching
- Implement pagination for large datasets

## API Interceptor Reference

### Request Interceptor

```javascript
// Modifies every outgoing request
api.interceptors.request.use(
  (config) => {
    // Add token
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
```

### Response Interceptor

```javascript
// Handles responses and errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  },
);
```

## Troubleshooting

### Token Not Attached

- Check localStorage key: `token` or `authToken`
- Verify token format (should be valid JWT)
- Check if request interceptor is running

### CORS Errors

- Backend must allow your frontend origin
- Configure CORS headers on server
- Check credentials in request headers

### 401 After Login

- Verify token is saved to localStorage
- Check token expiration time
- Ensure backend validates token correctly

### API URL Not Working

- Verify VITE_API_URL environment variable
- Check .env file is loaded
- Try hardcoded URL for testing

## Resources

- [Axios Documentation](https://axios-http.com/)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [JWT Authentication](https://jwt.io/)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
