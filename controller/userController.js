let userSchema=require('../model/userSchema');

exports.createUser=async(req,res)=>{
    await userSchema.create(req.body)
    res.status(201)
    .json({success:true,messge:"successfully data inserted"})
}

exports.loginUser=async(req,res)=>{
    let {username,password}=req.body;
    if(!username || !password){
        res.status(401)
        .json({success:false,message:"username or password is missing"})
    }
    else{
      let user=await userSchema.findOne({username}).select("+password")
      if(!user){
        res.status(401)
        .json({success:false,message:"user not found"})
      }
      else{
         let isMatch=await user.comparePassword(password)
         if(!isMatch){
            res.status(401)
            .json({success:true,message:"password mismatched"})
         }
         else{
          let token=await user.generateToken()
            res.status(200)
            .json({success:true,message:"logged in successfully",token})
         }
      }
    }
}