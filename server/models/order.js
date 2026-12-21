const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"product",
                required:true
            },
            quantity:{
                type:Number,
                required:true
            },
            priceAtPurchase:{
                type:Number,
                required:true
            }
        }
    ],
    totalAmount:{
        type:Number,
        required:true
    },
    orderStatus: {
            type: String,
            required: true,
            enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
            default: "Pending"
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    shippingAddress: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "address",
        required: true
    }
}, 
    {timestamps:true}
)

const order = mongoose.model("order", orderSchema)

module.exports = order