const path = require("path")

const express = require("express")
const hostRouter = express.Router()



const rootDir = require("../utils/pathUtil.js")

hostRouter.get("/host/add-home", (req, res, next) => {
  res.sendFile(path.join(rootDir, 'views', 'addHome.html'))
})

hostRouter.post("/host/add-home", (req, res, next) => {
  console.log(`Registered home: `,req.body.houseName)
  res.sendFile(path.join(rootDir, 'views', 'homeAdded.html'))
})

module.exports = hostRouter