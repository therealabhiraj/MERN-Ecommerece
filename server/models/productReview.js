const mongoose = require("mongoose")


const productReviewSchema = new mongoose.Schema({
    comment:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        required:true
        
    },
    reviewer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true
    },
},{timeStamps:true})

const productReview = mongoose.model("productReview", productReviewSchema)

module.exports = productReview