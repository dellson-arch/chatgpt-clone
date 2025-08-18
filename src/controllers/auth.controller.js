const userModel = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function getRegisterController(req, res){
    res.render('register')
}

async function postRegisterController(req, res){
   const{username , email , password} = req.body

   const isUserExist = await userModel.findOne({
     $or:[
        {username : username}
        ,{email : email}
     ]
})

if(isUserExist){
    return res.status(400).json({message : 'User already exist'})
}

const hashedPassword = await bcrypt.hash(password, 10)

const user = await userModel.create({
    username:username,
    email:email,
    password:hashedPassword
})

const token = jwt.sign({id : user._id} , process.env.JWT_SECRET)

res.cookie('token' , token)

return res.status(201).json({
    message : 'User created successfully',
    user:user
})

}

async function getLoginController(req, res){
    res.render('login')
}

async function postLoginController(req, res){
    const{identifier, password } = req.body

    const user = await userModel.findOne({
      $or:[
        {username: identifier},
        {email : identifier}
      ]
    })

    if(!user){
              return res.status(400).json({ error: "Invalid credentials" });
    }
    const isValidPassword = await bcrypt.compare(password, user.password)
    if(!isValidPassword){
              return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({id : user._id} , process.env.JWT_SECRET)
    res.cookie('token' , token)

    return res.status(200).json({
        message : "user logged in sucessfully",
        user : user
    })

}

module.exports = {
    getRegisterController,
    postRegisterController,
    getLoginController,
    postLoginController
}