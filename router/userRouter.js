let {Router}= require('express');
const { createUser, loginUser } = require('../controller/userController');

let router=Router();

router.post('/user',createUser)
router.post('/users',loginUser)

module.exports=router;