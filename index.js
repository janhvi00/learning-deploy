const express = require("express")
require('dotenv').config()
const app = express()

const port = 4000

app.get('/',(req, res) => {   //kya request daalne par kya response aayega // callback
    res.send('Hello World')
})

app.get('/github',(req, res) => {
    res.send('janhvi00')
})

app.get('/linkdln', (req,res) => {
    res.send('<h1>Here is my Linkdln</h1>')
})

app.get('/login',(req,res)=>{
    res.send('<h2>Kindly Login here</h2>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on ${process.env.PORT}`)
})
