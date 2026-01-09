const mongoose=require("mongoose");

const mySchma= new mongoose.Schema({
        bname:{
         type:String,
         required:true
        },
        bemail:{
         type:String,
         required:true
        },
        bparty:{
         type:String,
         required:true
        },
        bpeople:{
         type:String,
         required:true
        },
        bdate:{
        type:Date,
         required:true
        },
        binfo:{
        type:String,
         required:true
        }
    },{
        collection:"pizza"  
})
module.exports = mongoose.model("pizza",mySchma);
