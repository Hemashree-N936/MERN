/**
 * Kanban State Management Utilities
 * Helper functions for managing Kanban board state
 */

/**
 * Transform API task data to component format
 * @param {Array} apiTasks - Tasks from backend API
 * @returns {Object} - { tasks, tasksByColumn }
 */
export const transformTasksData = (apiTasks) => {
  const tasks = {}
  const tasksByColumn = {
    'column-1': [], // Todo
    'column-2': [], // In Progress
    'column-3': [], // Done
  }

  apiTasks.forEach((task) => {
    const taskKey = `task-${task.id}`
    tasks[taskKey] = task

    // Map status to column
    const columnMap = {
      'todo': 'column-1',
      'in-progress': 'column-2',
      'done': 'column-3',
    }

    const columnId = columnMap[task.status] || 'column-1'
    tasksByColumn[columnId].push(taskKey)
  })

  return { tasks, tasksByColumn }
}

/**
 * Create a new task object
 * @param {Object} taskData - Task data
 * @returns {Object} - Formatted task
 */
export const createTaskObject = (taskData) => {
  return {
    id: taskData.id,
    title: taskData.title,
    description: taskData.description || '',
    project: taskData.project || 'Unassigned',
    priority: taskData.priority || 'Medium',
    assignee: taskData.assignee || '',
    dueDate: taskData.dueDate || '',
    status: taskData.status || 'todo',
  }
}

/**
 * Get tasks by column status
 * @param {Object} tasks - All tasks
 * @param {String} status - Status filter
 * @returns {Array} - Filtered tasks
 */
export const getTasksByStatus = (tasks, status) => {
  return Object.values(tasks).filter((task) => task.status === status)
}

/**
 * Get task statistics
 * @param {Object} tasksByColumn - Tasks organized by column
 * @returns {Object} - Statistics
 */
export const getTaskStats = (tasksByColumn) => {
  return {
    todo: tasksByColumn['column-1'].length,
    inProgress: tasksByColumn['column-2'].length,
    done: tasksByColumn['column-3'].length,
    total: Object.values(tasksByColumn).reduce((sum, col) => sum + col.length, 0),
  }
}

/**
 * Export tasks to CSV
 * @param {Object} tasks - All tasks
 * @returns {String} - CSV content
 */
export const exportTasksToCSV = (tasks) => {
  const headers = ['ID', 'Title', 'Project', 'Priority', 'Status', 'Assignee', 'Due Date']
  const rows = Object.values(tasks).map((task) => [
    task.id,
    `"${task.title}"`,
    task.project,
    task.priority,
    task.status,
    task.assignee,
    task.dueDate,
  ])

  const csv = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n')

  return csv
}

/**
 * Sort tasks by property
 * @param {Array} tasks - Tasks to sort
 * @param {String} property - Property to sort by
 * @param {String} order - 'asc' or 'desc'
 * @returns {Array} - Sorted tasks
 */
export const sortTasks = (tasks, property, order = 'asc') => {
  const sorted = [...tasks].sort((a, b) => {
    if (property === 'priority') {
      const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 }
      return order === 'asc'
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : priorityOrder[b.priority] - priorityOrder[a.priority]
    }

    if (a[property] < b[property]) return order === 'asc' ? -1 : 1
    if (a[property] > b[property]) return order === 'asc' ? 1 : -1
    return 0
  })

  return sorted
}

/**
 * Filter tasks by multiple criteria
 * @param {Object} tasks - All tasks
 * @param {Object} filters - Filter conditions
 * @returns {Array} - Filtered tasks
 */
export const filterTasks = (tasks, filters) => {
  return Object.values(tasks).filter((task) => {
    if (filters.project && task.project !== filters.project) return false
    if (filters.priority && task.priority !== filters.priority) return false
    if (filters.assignee && task.assignee !== filters.assignee) return false
    if (filters.status && task.status !== filters.status) return false
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      return (
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower)
      )
    }
    return true
  })
}
