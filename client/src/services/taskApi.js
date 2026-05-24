/**
 * API Service for Kanban Board
 * Handles all API calls for task management
 * Uses centralized API utility with automatic token attachment
 */

import api from './api'

/**
 * Fetch all tasks for a project
 * @param {String} projectId - Project ID
 * @returns {Promise<Array>} - Tasks array
 */
export const fetchProjectTasks = async (projectId) => {
  try {
    const response = await api.get(`/tasks/project/${projectId}`)
    return response.data.tasks
  } catch (error) {
    console.error('Error fetching tasks:', error)
    throw error
  }
}

/**
 * Fetch Kanban board view (grouped by status)
 * @param {String} projectId - Project ID
 * @returns {Promise<Object>} - Tasks grouped by status
 */
export const fetchKanbanBoard = async (projectId) => {
  try {
    const response = await api.get(`/tasks/kanban/${projectId}`)
    return response.data.kanbanBoard
  } catch (error) {
    console.error('Error fetching Kanban board:', error)
    throw error
  }
}

/**
 * Get single task details
 * @param {String} taskId - Task ID
 * @returns {Promise<Object>} - Task object
 */
export const fetchTask = async (taskId) => {
  try {
    const response = await api.get(`/tasks/${taskId}`)
    return response.data.task
  } catch (error) {
    console.error('Error fetching task:', error)
    throw error
  }
}

/**
 * Create new task
 * @param {Object} taskData - Task data
 * @returns {Promise<Object>} - Created task
 */
export const createTask = async (taskData) => {
  try {
    const response = await api.post('/tasks', taskData)
    return response.data.task
  } catch (error) {
    console.error('Error creating task:', error)
    throw error
  }
}

/**
 * Update task (all fields)
 * @param {String} taskId - Task ID
 * @param {Object} updates - Updated fields
 * @returns {Promise<Object>} - Updated task
 */
export const updateTask = async (taskId, updates) => {
  try {
    const response = await api.put(`/tasks/${taskId}`, updates)
    return response.data.task
  } catch (error) {
    console.error('Error updating task:', error)
    throw error
  }
}

/**
 * Update task status (quick update for drag-drop)
 * @param {String} taskId - Task ID
 * @param {String} status - New status
 * @returns {Promise<Object>} - Updated task
 */
export const updateTaskStatus = async (taskId, status) => {
  try {
    const response = await api.patch(`/tasks/${taskId}/status`, { status })
    return response.data.task
  } catch (error) {
    console.error('Error updating task status:', error)
    throw error
  }
}

/**
 * Delete task
 * @param {String} taskId - Task ID
 * @returns {Promise<void>}
 */
export const deleteTask = async (taskId) => {
  try {
    await api.delete(`/tasks/${taskId}`)
  } catch (error) {
    console.error('Error deleting task:', error)
    throw error
  }
}

/**
 * Bulk update tasks
 * @param {Array<String>} taskIds - Task IDs to update
 * @param {Object} updates - Fields to update
 * @returns {Promise<Array>} - Updated tasks
 */
export const bulkUpdateTasks = async (taskIds, updates) => {
  try {
    const responses = await Promise.all(
      taskIds.map((id) => api.put(`/tasks/${id}`, updates))
    )
    return responses.map((res) => res.data.task)
  } catch (error) {
    console.error('Error bulk updating tasks:', error)
    throw error
  }
}

/**
 * Search tasks
 * @param {String} projectId - Project ID
 * @param {Object} filters - Search filters
 * @returns {Promise<Array>} - Filtered tasks
 */
export const searchTasks = async (projectId, filters) => {
  try {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })

    const response = await api.get(`/tasks/project/${projectId}?${params}`)
    return response.data.tasks
  } catch (error) {
    console.error('Error searching tasks:', error)
    throw error
  }
}

export default api
