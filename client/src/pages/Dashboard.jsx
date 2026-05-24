/**
 * Dashboard Page
 * Main dashboard with overview, statistics, and recent tasks
 * Modern Jira-inspired UI with dark theme support
 */

import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import TaskItem from '../components/TaskItem'

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Sample data
  const stats = [
    { title: 'Active Tasks', value: '24', icon: '✓', trend: 12, color: 'purple' },
    { title: 'In Progress', value: '8', icon: '⚙️', trend: 5, color: 'blue' },
    { title: 'Completed', value: '156', icon: '🎉', trend: 8, color: 'green' },
    { title: 'Team Members', value: '12', icon: '👥', trend: 2, color: 'orange' },
  ]

  const recentTasks = [
    {
      id: 1,
      title: 'Design new landing page',
      project: 'Frontend App',
      status: 'In Progress',
      priority: 'High',
      assignee: 'Sarah',
      dueDate: 'May 25',
    },
    {
      id: 2,
      title: 'Fix authentication bug',
      project: 'Backend API',
      status: 'In Progress',
      priority: 'High',
      assignee: 'Mike',
      dueDate: 'May 23',
    },
    {
      id: 3,
      title: 'Update documentation',
      project: 'Mobile App',
      status: 'Todo',
      priority: 'Medium',
      assignee: 'Emma',
      dueDate: 'May 28',
    },
    {
      id: 4,
      title: 'Refactor API endpoints',
      project: 'Backend API',
      status: 'Todo',
      priority: 'Medium',
      assignee: 'John',
      dueDate: 'June 2',
    },
    {
      id: 5,
      title: 'Database optimization',
      project: 'Backend API',
      status: 'Done',
      priority: 'Low',
      assignee: 'David',
      dueDate: 'May 20',
    },
  ]

  const projectStats = [
    { name: 'Frontend App', progress: 65, color: 'bg-blue-500' },
    { name: 'Backend API', progress: 45, color: 'bg-purple-500' },
    { name: 'Mobile App', progress: 80, color: 'bg-pink-500' },
  ]

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="ml-64">
          {/* Navbar */}
          <Navbar />

          {/* Page Content */}
          <main className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Welcome back, John! 👋
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Here's your project overview for today
                </p>
              </div>
              <button className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                + New Task
              </button>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Tasks - Takes 2 columns on large screens */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  {/* Header */}
                  <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Recent Tasks
                    </h2>
                    <a href="#" className="text-purple-600 hover:text-purple-700 dark:hover:text-purple-400 text-sm font-medium">
                      View all →
                    </a>
                  </div>

                  {/* Task List */}
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {recentTasks.map((task) => (
                      <TaskItem key={task.id} task={task} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Project Progress */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Project Progress
                  </h3>
                  <div className="space-y-4">
                    {projectStats.map((project, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {project.name}
                          </span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {project.progress}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${project.color} transition-all duration-500`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Deadlines */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Upcoming Deadlines
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900 dark:bg-opacity-20 rounded-lg">
                      <span className="text-red-600 dark:text-red-400 font-bold">🔴</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Fix auth bug
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Today, 5:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg">
                      <span className="text-yellow-600 dark:text-yellow-400 font-bold">🟡</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Update docs
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          May 28, 2:00 PM
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900 dark:bg-opacity-20 rounded-lg">
                      <span className="text-green-600 dark:text-green-400 font-bold">🟢</span>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Code review
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          June 1, 10:00 AM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg shadow-md p-6 text-white">
                  <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors text-left font-medium">
                      📋 Create Sprint
                    </button>
                    <button className="w-full px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors text-left font-medium">
                      👥 Invite Team
                    </button>
                    <button className="w-full px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors text-left font-medium">
                      📊 Generate Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Mobile Responsive: Hide sidebar on small screens */}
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
    </div>
  )
}
