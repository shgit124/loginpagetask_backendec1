require('dotenv').config()
require('./connection/connection')

const express = require('express')
const cors = require('cors')
const router = require('./routes/route')

const app = express()
app.use(cors())
app.use(express.json())
app.use(router)


const PORT = process.env.PORT || 3000 

app.listen(PORT,()=>{
    console.log("server running at:",PORT)
})