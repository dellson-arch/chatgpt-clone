const express = require('express');
const {getRegisterController , postRegisterController, getLoginController,postLoginController,userLogout} = require('../controllers/auth.controller')
const router = express.Router();

// router.get('/register',getRegisterController)
// router.post('/register' ,postRegisterController ). //aise bhi likh sakte hai and neeche wala tarike se bhi likh sakte hai

router.route('/register')
    .get(getRegisterController)
    .post(postRegisterController)

router.route('/login')
  .get(getLoginController)
  .post(postLoginController)

router.route('/logout')
  .get(userLogout)


module.exports = router