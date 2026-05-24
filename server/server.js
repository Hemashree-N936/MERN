require('dotenv').config()
const express = require('express')
const cors = require('cors')

// Import config and routes
const connectDB = require('./config/db')
const apiRoutes = require('./routes')

console.log('Server starting...')
console.log('Connecting to database...')

// Initialize app
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api', apiRoutes)

// Basic health check route
app.get('/', (req, res) => {
  res.json({
    message: 'SprintBoard API Server',
    status: 'active',
    version: '1.0.0',
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    status: err.status || 500,
  })
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()
  } catch (error) {
    console.error('Database startup error:', error.message)
  }

  app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
  })
}

startServer()
