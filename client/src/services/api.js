/**
 * Axios API Utility
 * Configures axios with base URL and JWT token interceptors
 * Provides a reusable axios instance for all API calls
 */

import axios from 'axios'

/**
 * Base URL from Vite environment variable
 * Falls back to localhost API if not defined
 */
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

/**
 * Create axios instance with base configuration
 */
const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

/**
 * Request Interceptor
 * Automatically attach JWT token from localStorage to all requests
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('authToken')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    console.error('Request configuration error:', error)
    return Promise.reject(error)
  }
)

/**
 * Response Interceptor
 * Handle common response scenarios and errors
 */
api.interceptors.response.use(
  (response) => {
    // Success response
    return response
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with error status
      const status = error.response.status

      if (status === 401) {
        // Unauthorized - token expired or invalid
        console.warn('Unauthorized access - clearing token')
        localStorage.removeItem('token')
        localStorage.removeItem('authToken')
        localStorage.removeItem('user')

        // Redirect to login if not already there
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
      } else if (status === 403) {
        // Forbidden - insufficient permissions
        console.error('Access forbidden')
      } else if (status === 404) {
        // Not found
        console.error('Resource not found')
      } else if (status === 500) {
        // Server error
        console.error('Internal server error')
      }

      // Return error details
      return Promise.reject({
        status: error.response.status,
        message: error.response.data?.error || error.response.statusText,
        data: error.response.data,
      })
    } else if (error.request) {
      // Request made but no response received
      console.error('No response received:', error.request)
      return Promise.reject({
        status: 0,
        message: 'No response from server. Check your connection.',
      })
    } else {
      // Error in request setup
      console.error('Error:', error.message)
      return Promise.reject({
        status: 0,
        message: error.message,
      })
    }
  }
)

/**
 * Helper function to get authorization header
 * Useful for file uploads or multipart requests
 */
export const getAuthHeader = () => {
  const token = localStorage.getItem('token') || localStorage.getItem('authToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * Helper function to check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!(localStorage.getItem('token') || localStorage.getItem('authToken'))
}

/**
 * Helper function to clear authentication
 */
export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
}

/**
 * Helper function to set token
 */
export const setToken = (token) => {
  if (token) {
    localStorage.setItem('token', token)
  }
}

/**
 * Helper function to get current token
 */
export const getToken = () => {
  return localStorage.getItem('token') || localStorage.getItem('authToken')
}

export default api
