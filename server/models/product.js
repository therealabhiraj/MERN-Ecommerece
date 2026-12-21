const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    feature:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"productFeature",
        required:true
    },
    productOwner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true

    }

},{timestamps:true})

const product = mongoose.model("product", productSchema)

module.exports = product