let mongoose =require('mongoose');

exports.dbConnection=async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('database connected');
        
    }
    catch(err){
        console.log(err.message);
        process.exit(1)
    }
}