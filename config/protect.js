let userSchema=require('../model/userSchema')
let jwt=require('jsonwebtoken')

exports.protects=async(req,res,next)=>{
  let token;
  if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
    token=req.headers.authorization.split(' ')[1]
    console.log(token);
    try{
        let decoded=jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user=await userSchema.findById(decoded.id)
        if(!req.user){
            res.status(404)
            .json({success:false,message:"user not found"})
        } 
    }
    catch(error){
        res.status(401)
        .json({success:false,message:"invalid token"},error)
    }
    next()
  }
  else{
    res.status(401)
    .json({success:false,message:"please provide token to access this route"})
  }
}