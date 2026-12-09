const express = require("express")
const app = express()
const PORT = 3000

app.use((req, res, next) => {
  console.log(req.method)
  next()
})

app.use((req, res, next) => {
  console.log(req.url)
  next()
})


app.get("/", (req, res, next) => {
  res.send(`<p>Welcome to Home Page</p>`)
})

app.get("/contact-us", (req, res, next) => {
  res.send(`
      <p>Welcome to Contact Us page</p>
      <form action="/contact-us" method="post">
        <input type="text" name="name" placeholder="name"></input>
        <input type="email" name="email" placeholder="email"></input>
        <button type="submit">Submit</button>
      </form>
  `)
})

app.post("/contact-us", (req, res, next) => {
  res.send(`<p>Thanks we will contact you</p>`)
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})