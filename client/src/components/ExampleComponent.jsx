/**
 * Complete Example: Using API Services in a React Component
 * Demonstrates authentication, data fetching, and error handling
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { isAuthenticated, getToken } from '../services/api'
import { loginUser, getCurrentUser } from '../services/authService'
import { fetchProjectTasks, createTask, updateTaskStatus } from '../services/taskApi'

/**
 * Example: Protected Component with API Integration
 */
export default function ExampleComponent() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [projectId] = useState('1')

  /**
   * Initialize: Check authentication and fetch data
   */
  useEffect(() => {
    const initialize = async () => {
      if (!isAuthenticated()) {
        navigate('/login')
        return
      }

      try {
        // Fetch current user
        const userData = await getCurrentUser()
        setUser(userData)

        // Fetch tasks
        await loadTasks()
      } catch (err) {
        setError('Failed to load data')
        console.error(err)
      }
    }

    initialize()
  }, [navigate])

  /**
   * Load tasks from API
   */
  const loadTasks = async () => {
    setLoading(true)
    try {
      const tasksData = await fetchProjectTasks(projectId)
      setTasks(tasksData)
      setError(null)
    } catch (err) {
      setError('Failed to load tasks')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  /**
   * Handle creating a new task
   */
  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask({
        ...taskData,
        project: projectId,
      })
      setTasks([...tasks, newTask])
    } catch (err) {
      setError('Failed to create task')
      console.error(err)
    }
  }

  /**
   * Handle updating task status
   */
  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      const updated = await updateTaskStatus(taskId, newStatus)
      setTasks(tasks.map(t => t.id === taskId ? updated : t))
    } catch (err) {
      setError('Failed to update task')
      console.error(err)
    }
  }

  /**
   * Example: Direct API call
   */
  const handleCustomApiCall = async () => {
    try {
      const response = await api.get('/tasks/project/1')
      console.log('Custom API response:', response.data)
    } catch (err) {
      console.error('Custom API error:', err)
    }
  }

  if (!isAuthenticated()) {
    return <div>Redirecting to login...</div>
  }

  if (loading && !tasks.length) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>Welcome, {user?.name || 'User'}</h1>
      
      {error && <div className="text-red-600">{error}</div>}

      <div>
        <h2>Tasks ({tasks.length})</h2>
        {tasks.map(task => (
          <div key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <button onClick={() => handleUpdateStatus(task.id, 'Done')}>
              Mark as Done
            </button>
          </div>
        ))}
      </div>

      <button onClick={handleCustomApiCall}>
        Make Custom API Call
      </button>
    </div>
  )
}
