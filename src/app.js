require('dotenv').config()
const express = require('express');
const indexRoutes = require('./routes/index.routes')
const authRoutes = require('./routes/auth.routes')
const cookieParser  = require('cookie-parser')

const app = express();

app.set("view engine" , "ejs"); //bas app pe ye likhna hota hai ejs install karne ke baad 
app.use(express.static('public'));//matlab public folder ke andar jo bhi files rahengi usko ye serve karna start kar deta hai

app.use(express.json())
app.use(express.urlencoded({extended : true})) 
app.use(cookieParser())

app.use('/', indexRoutes)
app.use('/auth' , authRoutes)

module.exports = app;