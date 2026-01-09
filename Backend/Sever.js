const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const database = require('./database/Database');
const port = 5000;
const app = express();


app.use(cors());
app.use(express.json());


// mongoose.connect("mongodb://localhost:27017/pizza")
mongoose.connect("mongodb+srv://mtamilselvan169_db_user:tamil12345@cluster0.qcfowfc.mongodb.net/pizza?appName=Cluster0")
  .then(() => console.log("DB Connected Successfully"))
  .catch((err) => console.log("DB is not connected", err));

app.get("/", (req, res) => {
  res.send("Hello world backend is running correctly ready to receive");
});

app.post("/pizza",async(req,res)=>{
 try{
   const{bname,bemail,bparty,bpeople,bdate,binfo}=req.body;
   const fd={bname,bemail,bparty,bpeople,bdate,binfo};
   console.log(fd);
   if(!bname || !bemail || !bpeople || !bdate || !binfo){
      console.log("Please fill the data, data is not coming on frontend")
      return res.status(404).json({Error:"Client error is 404"})
   }
   else{
    const datas = new database({bname,bemail,bparty,bpeople,bdate,binfo}) 
    await datas.save();
    return res.status(200).json({sucessMessage:"data will be stored"})
   }
 }
 catch(err){
    console.log("Backend is error",err);
    return res.status(500).json({Error:"Server error is 505"})
 }
});

app.listen(port, (err) => {
  if(err){
    console.error(err);
  }
  else{
  console.log(`Server Running on port ${port}`);
  }
});


















