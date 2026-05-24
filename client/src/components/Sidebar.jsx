/**
 * Sidebar Navigation Component
 * Jira-inspired sidebar with project navigation
 */

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const menuItems = [
  { id: 1, label: 'Dashboard', path: '/dashboard', icon: '📊' },
  { id: 2, label: 'Projects', path: '/projects', icon: '📁' },
  { id: 3, label: 'Tasks', path: '/tasks', icon: '✓' },
  { id: 4, label: 'Team', path: '/team', icon: '👥' },
  { id: 5, label: 'Reports', path: '/reports', icon: '📈' },
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const location = useLocation()

  return (
    <div className={`bg-gray-900 text-white h-screen transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} fixed left-0 top-0 z-40 overflow-y-auto`}>
      {/* Logo Section */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          {isOpen && (
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              SprintBoard
            </h1>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {isOpen ? '←' : '→'}
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="mt-8">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`flex items-center space-x-4 px-4 py-3 transition-all duration-200 ${
              location.pathname === item.path
                ? 'bg-purple-600 text-white border-l-4 border-purple-400'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {isOpen && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Projects Section */}
      {isOpen && (
        <div className="mt-8 px-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Recent Projects
          </h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 p-2 rounded hover:bg-gray-800 cursor-pointer transition-colors">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-300">Frontend App</span>
            </div>
            <div className="flex items-center space-x-2 p-2 rounded hover:bg-gray-800 cursor-pointer transition-colors">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-sm text-gray-300">Backend API</span>
            </div>
            <div className="flex items-center space-x-2 p-2 rounded hover:bg-gray-800 cursor-pointer transition-colors">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-sm text-gray-300">Mobile App</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
