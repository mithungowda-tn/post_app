let {Schema,model}=require('mongoose');

let postSchema=new Schema(
    {
        post:{
            type:String,
            required:true
        },
        posted_by:{
            type:String,
            required:true
        },
        desc:{
            type:String,
            required:true
        }
    }
)
module.exports=model('Post',postSchema,'post')