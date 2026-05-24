/**
 * Advanced KanbanBoard with API Integration
 * This is an example showing how to connect the Kanban board to a backend API
 * Uncomment and modify as needed for your project
 */

import { useState, useEffect } from 'react'
import { DragDropContext } from 'react-beautiful-dnd'
import KanbanColumn from './KanbanColumn'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { fetchKanbanBoard, updateTaskStatus } from '../services/taskApi'
import { transformTasksData } from '../utils/kanbanUtils'

/**
 * Advanced example with API integration
 * Uncomment to use with real backend
 */
export default function KanbanBoardAdvanced({ projectId = '1' }) {
  const [tasks, setTasks] = useState({})
  const [tasksByColumn, setTasksByColumn] = useState({
    'column-1': [],
    'column-2': [],
    'column-3': [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const columns = {
    'column-1': { id: 'column-1', title: 'Todo' },
    'column-2': { id: 'column-2', title: 'In Progress' },
    'column-3': { id: 'column-3', title: 'Done' },
  }

  // Fetch tasks on component mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true)
        // Uncomment to use real API
        // const kanbanData = await fetchKanbanBoard(projectId)
        // const { tasks: tasksData, tasksByColumn: columnsData } = transformTasksData(
        //   Object.values(kanbanData).flat()
        // )
        // setTasks(tasksData)
        // setTasksByColumn(columnsData)
        
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    loadTasks()
  }, [projectId])

  /**
   * Handle drag end with API update
   */
  const handleDragEnd = async (result) => {
    const { source, destination, draggableId } = result

    if (!destination) return
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return
    }

    const task = tasks[draggableId]

    // Update source column
    const sourceColumn = [...tasksByColumn[source.droppableId]]
    sourceColumn.splice(source.index, 1)

    // Update destination column
    const destColumn = [...tasksByColumn[destination.droppableId]]
    destColumn.splice(destination.index, 0, draggableId)

    // Update local state immediately (optimistic update)
    setTasksByColumn({
      ...tasksByColumn,
      [source.droppableId]: sourceColumn,
      [destination.droppableId]: destColumn,
    })

    const newStatus =
      destination.droppableId === 'column-1' ? 'Todo' :
      destination.droppableId === 'column-2' ? 'In Progress' :
      'Done'

    setTasks({
      ...tasks,
      [draggableId]: { ...task, status: newStatus },
    })

    // Update backend
    try {
      // Uncomment to use real API
      // await updateTaskStatus(task.id, newStatus)
      console.log(`Task "${task.title}" status updated to "${newStatus}"`)
    } catch (err) {
      // Revert on error
      console.error('Error updating task status:', err)
      setTasksByColumn(tasksByColumn)
      setError('Failed to update task. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading Kanban board...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Sidebar />

      <div className="ml-64">
        <Navbar />

        <main className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Project Board
            </h1>
            {error && (
              <div className="mt-2 p-4 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100 rounded">
                {error}
              </div>
            )}
            <p className="text-gray-600 dark:text-gray-400">
              Drag and drop tasks to manage your workflow
            </p>
          </div>

          {/* Board Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Todo</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tasksByColumn['column-1'].length}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
              <p className="text-gray-600 dark:text-gray-400 text-sm">In Progress</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tasksByColumn['column-2'].length}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Done</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tasksByColumn['column-3'].length}
              </p>
            </div>
          </div>

          {/* Kanban Columns */}
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-max">
              {Object.values(columns).map((column) => (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  tasks={tasksByColumn[column.id].map((taskId) => tasks[taskId]).filter(Boolean)}
                />
              ))}
            </div>
          </DragDropContext>
        </main>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .ml-64 {
            margin-left: 5rem;
          }
        }
        @media (max-width: 640px) {
          .ml-64 {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  )
}
