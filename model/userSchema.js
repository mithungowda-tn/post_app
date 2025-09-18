let {Schema,model}=require('mongoose')
let bcrypt=require('bcrypt')
let jwt=require('jsonwebtoken')

let userSchema=new Schema(
    {
        username:{
            type:String,
            required:true
        },
        password:{
            type:String,
            required:true,
            select:false
        }
    }
)
userSchema.pre('save',async function(){
    let salt=await  bcrypt.genSalt(10)
    this.password=await bcrypt.hash(this.password,salt)
})
userSchema.methods.comparePassword=async function (pass) {
    return await bcrypt.compare(pass,this.password)
}

userSchema.methods.generateToken=async function(){
    return jwt.sign(
        {id:this._id},
        process.env.JWT_SECRET_KEY,
        {expiresIn:'2m'}
    )
}

module.exports=model('user',userSchema,'user')