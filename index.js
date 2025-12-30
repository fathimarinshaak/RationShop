require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const app = express()

app.set('view engine','ejs')
app.set('views','views')
app.use(express.urlencoded({extended:true}))
app.use(express.json())

const admin = require('./routers/admin')
const product = require('./routers/products')
const card = require('./routers/cards')

app.use('/admin',admin)
app.use('/product',product)
app.use('/cards',card)

app.use((req,res,next)=>{
    return res.send('page not found')
})

const port = process.env.PORT || 3000
app.listen(port,()=>{
    connectDB()
    console.log("app started!!")
})