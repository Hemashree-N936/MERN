const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI

    if (!mongoURI) {
      throw new Error('MONGO_URI environment variable is not defined')
    }

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })

    console.log(`✓ MongoDB Connected: ${conn.connection.host}`)
    return conn
  } catch (error) {
    console.error(`✗ MongoDB Connection Error: ${error.message}`)
    throw error
  }
};

module.exports = connectDB
