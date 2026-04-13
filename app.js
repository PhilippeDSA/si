const express= require("express");
const app = express();


app.use(express.json());
const adoptionRouter=require("./src/routes/adoption.router");
app.use("/adoption", adoptionRouter);
app.get("/",(req,res)=>{
    res.status(200).send("API its working correctly");
});





module.exports=app;