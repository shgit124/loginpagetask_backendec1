const express = require('express')

const usercontroller = require('../controller/usercontroller')

const router = express.Router()


//login
router.post('/signup',usercontroller.addsignup)
router.post('/signin',usercontroller.signin)






module.exports = router