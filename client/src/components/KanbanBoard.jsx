/**
 * KanbanBoard Component
 * Main Kanban board with drag and drop functionality
 * Uses react-beautiful-dnd for smooth drag-drop experience
 */

import { useState } from 'react'
import { DragDropContext, Droppable } from 'react-beautiful-dnd'
import KanbanColumn from './KanbanColumn'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function KanbanBoard() {
  // Initial board data structure
  const [tasks, setTasks] = useState({
    'task-1': { id: '1', title: 'Design user interface', description: 'Create mockups for dashboard', project: 'Frontend', priority: 'High', assignee: 'Sarah', dueDate: 'May 25', status: 'todo' },
    'task-2': { id: '2', title: 'Setup database schema', description: 'Design MongoDB collections', project: 'Backend', priority: 'High', assignee: 'Mike', dueDate: 'May 24', status: 'todo' },
    'task-3': { id: '3', title: 'Write API documentation', description: 'Document all endpoints', project: 'Backend', priority: 'Medium', assignee: 'John', dueDate: 'May 28', status: 'todo' },
    'task-4': { id: '4', title: 'Implement authentication', description: 'Add JWT-based auth', project: 'Backend', priority: 'High', assignee: 'Mike', dueDate: 'May 26', status: 'in-progress' },
    'task-5': { id: '5', title: 'Build dashboard layout', description: 'Create main dashboard layout', project: 'Frontend', priority: 'High', assignee: 'Sarah', dueDate: 'May 25', status: 'in-progress' },
    'task-6': { id: '6', title: 'Style components with Tailwind', description: 'Apply Tailwind CSS styling', project: 'Frontend', priority: 'Medium', assignee: 'Emma', dueDate: 'May 27', status: 'in-progress' },
    'task-7': { id: '7', title: 'Setup CI/CD pipeline', description: 'Configure GitHub Actions', project: 'DevOps', priority: 'Medium', assignee: 'David', dueDate: 'May 23', status: 'done' },
    'task-8': { id: '8', title: 'Database optimization', description: 'Optimize queries', project: 'Backend', priority: 'Low', assignee: 'John', dueDate: 'May 20', status: 'done' },
  })

  const [tasksByColumn, setTasksByColumn] = useState({
    'column-1': ['task-1', 'task-2', 'task-3'],
    'column-2': ['task-4', 'task-5', 'task-6'],
    'column-3': ['task-7', 'task-8'],
  })

  const columns = {
    'column-1': { id: 'column-1', title: 'Todo' },
    'column-2': { id: 'column-2', title: 'In Progress' },
    'column-3': { id: 'column-3', title: 'Done' },
  }

  /**
   * Handle drag end event
   * Updates task and column state after drag
   */
  const handleDragEnd = (result) => {
    const { source, destination, draggableId } = result

    // If dropped outside a valid droppable area
    if (!destination) {
      return
    }

    // If dropped in the same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return
    }

    // Get the task being dragged
    const task = tasks[draggableId]

    // Update source column
    const sourceColumn = [...tasksByColumn[source.droppableId]]
    sourceColumn.splice(source.index, 1)

    // Update destination column
    const destColumn = [...tasksByColumn[destination.droppableId]]
    destColumn.splice(destination.index, 0, draggableId)

    // Update state
    setTasksByColumn({
      ...tasksByColumn,
      [source.droppableId]: sourceColumn,
      [destination.droppableId]: destColumn,
    })

    // Update task status based on destination column
    const newStatus = destination.droppableId === 'column-1' ? 'todo' :
                     destination.droppableId === 'column-2' ? 'in-progress' :
                     'done'

    setTasks({
      ...tasks,
      [draggableId]: { ...task, status: newStatus },
    })

    console.log(`Task "${task.title}" moved to ${columns[destination.droppableId].title}`)
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64">
        {/* Navbar */}
        <Navbar />

        {/* Kanban Board */}
        <main className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Project Board
            </h1>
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
                  tasks={tasksByColumn[column.id].map((taskId) => tasks[taskId])}
                />
              ))}
            </div>
          </DragDropContext>
        </main>
      </div>

      {/* Responsive Styles */}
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
