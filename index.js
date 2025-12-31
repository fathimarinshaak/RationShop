require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const app = express()
const cookieParser = require('cookie-parser')

app.set('view engine','ejs')
app.set('views','views')
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser());

const admin = require('./routers/admin')
const product = require('./routers/products')
const card = require('./routers/cards')
const auth = require('./routers/auth')
const { adminOnly } = require('./middleware/auth')

app.use('/auth',auth)
app.use('/admin',admin,adminOnly)
app.use('/product',product,adminOnly)
app.use('/cards',card,adminOnly)

app.use((req,res,next)=>{
    return res.send('page not found')
})

const port = process.env.PORT || 3000
app.listen(port,()=>{
    connectDB()
    console.log("app started!!")
})