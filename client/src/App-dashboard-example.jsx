/**
 * Example App.jsx showing how to integrate the Dashboard
 * This shows the routing structure for the dashboard
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        {/* Add more routes here */}
      </Routes>
    </Router>
  )
}

export default App
