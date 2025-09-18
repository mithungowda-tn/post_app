let {Router}=require('express');
let {createPost, getAllPost, getSinglePost, deletePost, updatePost} =require('../controller/postController')
let upload=require('../config/multer');
const { protects } = require('../config/protect');


let router=Router();
router.post('/posts',upload.single('post'),createPost)
router.get('/posts',protects,getAllPost)
router.get('/posts/:id',getSinglePost)
router.put('/posts/:id',upload.single('post'),updatePost)
router.delete('/posts/:id',deletePost)

module.exports=router;