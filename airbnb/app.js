const path = require("path")
const PORT = 3000

const express = require("express")

const userRouter = require("./routes/userRouter")
const hostRouter = require("./routes/hostRouter")
const rootDir = require("./utils/pathUtil.js")

const app = express()

app.set("view engine", "ejs")
app.set("views", "views")
 
app.use((req, res, next) => {
  console.log(req.url, req.method)
  next()
})

app.use(express.urlencoded())
app.use(userRouter)
app.use(hostRouter)

app.use(express.static(path.join(rootDir, 'public')))

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir, 'views', '404.html'))
})

app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`)
})