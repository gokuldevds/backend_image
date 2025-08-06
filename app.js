
const express=require('express');
const app=express();
const port =5000
 
const userRoute = require('./routes/basicRoutes')
app.use('/api',userRoute);
 

app.listen(port,()=>{
    console.log(`app is listening at port ${port}`)
})

