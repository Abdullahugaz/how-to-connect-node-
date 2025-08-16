
const express = require('express') 
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const sequelize = require('./config/db')



const app = express()
const PORT = process.env.PORT || 5000


// Start server & connect DB
async function start() {
  try {
    await sequelize.authenticate()
    console.log('✅ MySQL connection established')

    await sequelize.sync() // or { alter: false } in prod
    console.log('✅ Models synced with MySQL')

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('❌ Failed to start server:', err.message)
    process.exit(1)
  }
}

start()
