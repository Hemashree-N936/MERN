/**
 * Authentication Service
 * Example service using the Axios API utility
 * Handles user authentication operations
 */

import api, { setToken, getToken, clearAuth } from './api'

/**
 * Register new user
 * @param {Object} userData - { name, email, password, confirmPassword }
 * @returns {Promise<Object>} - { user, token }
 */
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData)
    const { token, user } = response.data

    if (token) {
      setToken(token)
    }

    return { user, token, success: true }
  } catch (error) {
    return { error: error.message, success: false }
  }
}

/**
 * Login user
 * @param {Object} credentials - { email, password }
 * @returns {Promise<Object>} - { user, token }
 */
export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials)
    const { token, user } = response.data

    if (token) {
      setToken(token)
      localStorage.setItem('user', JSON.stringify(user))
    }

    return { user, token, success: true }
  } catch (error) {
    return { error: error.message, success: false }
  }
}

/**
 * Get current user profile
 * @returns {Promise<Object>} - User object
 */
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me')
    return response.data.user
  } catch (error) {
    return null
  }
}

/**
 * Logout user
 * Clears token from localStorage
 */
export const logoutUser = () => {
  clearAuth()
  return true
}

/**
 * Check if user is authenticated
 * @returns {Boolean}
 */
export const isUserAuthenticated = () => {
  return !!getToken()
}

/**
 * Refresh authentication token
 * @returns {Promise<String>} - New token
 */
export const refreshToken = async () => {
  try {
    const response = await api.post('/auth/refresh')
    const { token } = response.data

    if (token) {
      setToken(token)
    }

    return token
  } catch (error) {
    clearAuth()
    throw error
  }
}

export default {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
  isUserAuthenticated,
  refreshToken,
}
