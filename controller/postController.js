let postSchema=require('../model/postSchema')
 
exports.createPost=async(req,res)=>{
    let payload={
        post:req.file.path,
        posted_by:req.body.posted_by,
        desc:req.body.desc
    }

    await postSchema.create(payload)
    res.status(201)
    .json({success:true,message:"successfully post uploaded",payload});
    
};

exports.getAllPost=async(req,res)=>{
    let payload=await postSchema.find()
    res.status(200)
    .json({success:true,message:"successfully posts fetched",payload})
}

exports.getSinglePost=async(req,res)=>{
    let payload=await postSchema.findOne({_id:req.params.id})
    res.status(200)
    .json({success:true,message:"successfully post fetched",payload})
}

exports.updatePost=async(req,res)=>{
    let post=req.file.path
    let data=req.body

    await postSchema.updateOne({_id:req.params.id},{$set:{post,...data}})
    res.status(200)
    .json({success:true,message:'post updated successfully'})
}

exports.deletePost=async(req,res)=>{
    await postSchema.deleteOne({_id:req.params.id})
    res.status(200)
    .json({success:true,message:"successfully posts deleted"})
}




