/**
 * TaskCard Component
 * Individual draggable task card for Kanban board
 */

import { Draggable } from 'react-beautiful-dnd'

export default function TaskCard({ task, index }) {
  const priorityColors = {
    'Low': 'border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20',
    'Medium': 'border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20',
    'High': 'border-l-4 border-red-500 bg-red-50 dark:bg-red-900 dark:bg-opacity-20',
  }

  const statusColors = {
    'Todo': 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
    'In Progress': 'bg-blue-200 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    'Done': 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200',
  }

  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            p-4 rounded-lg mb-3 cursor-move transition-all duration-200
            ${priorityColors[task.priority]}
            ${snapshot.isDragging ? 'shadow-lg scale-105 rotate-3' : 'shadow-sm hover:shadow-md'}
            dark:text-white
          `}
        >
          {/* Task Title */}
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {task.title}
          </h3>

          {/* Task Description */}
          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Task Metadata */}
          <div className="flex items-center justify-between mb-3">
            {/* Project Badge */}
            <span className="text-xs font-medium px-2 py-1 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white rounded-full">
              {task.project}
            </span>

            {/* Priority Badge */}
            <span className={`text-xs font-semibold px-2 py-1 rounded ${
              task.priority === 'High' ? 'bg-red-500 text-white' :
              task.priority === 'Medium' ? 'bg-yellow-500 text-white' :
              'bg-blue-500 text-white'
            }`}>
              {task.priority}
            </span>
          </div>

          {/* Assignee and Due Date */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              {task.assignee && (
                <>
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${task.assignee}`}
                    alt={task.assignee}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-gray-600 dark:text-gray-400">{task.assignee}</span>
                </>
              )}
            </div>
            {task.dueDate && (
              <span className="text-gray-600 dark:text-gray-400">
                📅 {task.dueDate}
              </span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  )
}
