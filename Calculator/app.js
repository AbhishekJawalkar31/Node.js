
const http = require('http')
const express = require('express')

const requestHandler = require('./requestHandler')

const app = express()

app.use((req, res, next) => {
  console.log(req.url, req.method)
})

app.use((req, res, next) => {
  res.send('<p>Hello Abhishek</p>')
})

const server = http.createServer(app)

const PORT = 3000

server.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`)
})
