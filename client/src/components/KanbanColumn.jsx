/**
 * KanbanColumn Component
 * Column container for Kanban board
 */

import { Droppable } from 'react-beautiful-dnd'
import TaskCard from './TaskCard'

export default function KanbanColumn({ column, tasks }) {
  const columnColors = {
    'Todo': { header: 'bg-gray-500', text: 'text-gray-700' },
    'In Progress': { header: 'bg-blue-500', text: 'text-blue-700' },
    'Done': { header: 'bg-green-500', text: 'text-green-700' },
  }

  const colors = columnColors[column.title] || columnColors['Todo']

  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 h-full min-h-screen lg:min-h-[600px] flex flex-col w-full lg:w-96">
      {/* Column Header */}
      <div className={`${colors.header} text-white rounded-lg p-3 mb-4 flex items-center justify-between`}>
        <h2 className="font-bold text-lg">{column.title}</h2>
        <span className="bg-white bg-opacity-30 text-white px-2.5 py-1 rounded-full text-sm font-semibold">
          {tasks.length}
        </span>
      </div>

      {/* Drop Zone */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`
              flex-1 rounded-lg transition-all duration-200
              ${snapshot.isDraggingOver ? 'bg-opacity-50 ring-2 ring-purple-500 bg-purple-100 dark:bg-purple-900' : 'bg-gray-50 dark:bg-gray-700 bg-opacity-50'}
            `}
          >
            {/* Tasks Container */}
            <div className="p-3 space-y-2">
              {tasks.length > 0 ? (
                tasks.map((task, index) => (
                  <TaskCard key={task.id} task={task} index={index} />
                ))
              ) : (
                <div className="flex items-center justify-center h-32 text-gray-500 dark:text-gray-400">
                  <div className="text-center">
                    <p className="text-sm">No tasks yet</p>
                    <p className="text-xs mt-1">Drag tasks here to get started</p>
                  </div>
                </div>
              )}
            </div>

            {/* Drag Preview Placeholder */}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add Task Button */}
      <button className="mt-4 w-full py-2 px-4 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-900 dark:text-white rounded-lg font-medium transition-colors">
        + Add Task
      </button>
    </div>
  )
}
