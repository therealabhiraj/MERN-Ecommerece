const mongoose = require("mongoose")

const cartSchema = new mongoose.Schema({
    items:[
            { 
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"product",
            required:true
        },
        quantity:{
            type:Number,
            required:true,
            default:1
            }
        }
    ],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true

    }
},{timestamps:true})

const cart = mongoose.model("cart",cartSchema)

module.exports = cart