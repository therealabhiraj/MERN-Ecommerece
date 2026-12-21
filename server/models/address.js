const mongoose = require("mongoose")


const addressSchema = new mongoose.Schema({
    
    houseNo:{
        type:String,
        required:true
    },
    streetName:{
        type:String,
        required:true
    },
    area:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    pin:{
        type:Number,
        required:true

    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},{
    timestamps:true
})

const address = mongoose.model("address", addressSchema)

module.exports = address