/**
 * Task Item Component
 * Individual task row for task lists
 */

export default function TaskItem({ task }) {
  const statusColors = {
    'Todo': 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
    'In Progress': 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    'Done': 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
  }

  const priorityColors = {
    'Low': 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    'Medium': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300',
    'High': 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300',
  }

  return (
    <div className="flex items-center space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
      {/* Checkbox */}
      <input type="checkbox" className="w-5 h-5 text-purple-600 rounded" />

      {/* Task Info */}
      <div className="flex-1">
        <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{task.project}</p>
      </div>

      {/* Status */}
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[task.status]}`}>
        {task.status}
      </span>

      {/* Priority */}
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityColors[task.priority]}`}>
        {task.priority}
      </span>

      {/* Assignee */}
      <div className="flex -space-x-2">
        <img
          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${task.assignee}`}
          alt={task.assignee}
          className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
        />
      </div>

      {/* Due Date */}
      <span className="text-sm text-gray-600 dark:text-gray-400 min-w-fit">{task.dueDate}</span>
    </div>
  )
}
