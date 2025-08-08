const express = require('express')
const router = require('./Routes/userRoutes')
const routercandidate = require('./Routes/candidateRoutes')
require("./db")
require("dotenv").config ()
const app = express()
const port = process.env.PORT || 5000

app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use("/", router)
app.use("/", routercandidate)

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on http://localhost:${port}`))