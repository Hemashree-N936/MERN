/**
 * DashboardLayout Component
 * Wrapper layout for pages with sidebar and navbar
 * Ensures consistent structure across all dashboard pages
 */

import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function DashboardLayout({ children }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 transition-all duration-300">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="p-8">
          {children}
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
