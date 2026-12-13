const express = require("express")
const userRouter = require("./routes/userRouter")
const hostRouter = require("./routes/hostRouter")
const app = express()
const PORT = 3000
 
app.use((req, res, next) => {
  console.log(req.url, req.method)
  next()
})

app.use(express.urlencoded())
app.use(userRouter)
app.use(hostRouter)

app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`)
})