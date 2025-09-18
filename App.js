let express=require('express');
let app=express();
require('dotenv').config()
let {dbConnection}=require('./config/Database')
let routing=require('./router/postRouter')
let router=require('./router/userRouter')

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/postapi',routing)
app.use('/userapi',router)
dbConnection()
app.get('/',(req,res)=>{
    res.send('home page');
})

app.get('/about',(req,res)=>{
    res.send('about page');
})

app.listen(process.env.PORT,err=>{
    if(err) throw err;
    console.log('server is running');
})