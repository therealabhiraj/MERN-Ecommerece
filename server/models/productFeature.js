// const mongoose = require("mongoose")


// const productFeatureSchema = new mongoose.Schema({
//     price:{
//         type:Number,
//         required:true
//     },
//     discountPercentage:{
//         type:Number,
//         min:0,
//         max:100,
//         required:true
//     },
//     color:{
//         type:String,
//         required:true
//     },
//     size:{
//         type:String,
//         enum:["xs","s","m","l","xl","xxl","universal"],
//         default:"universal"
//     },
//     brand:{
//         type:String,
//         required:true
//     },
//     productImage:{
//         type:String,
//         required:true
//     },
//     description:{
//         type:String,
//         required:true
//     },
//     categories:{
//         type:String,
//         required:true
//     }
// },{timestamps:true})

// const productFeature = mongoose.model("productFeature",productFeatureSchema)

// module.exports = productFeature


const mongoose = require("mongoose");

const productFeatureSchema = new mongoose.Schema(
    {
        initialPrice: { 
            type: Number, 
            required: true 
    },
        finalPrice: { 
            type: Number, 
            required: true 
    },
    discountPercentage: { 
            type: Number, 
            min: 0, 
            max: 100, 
            required: true 
    },
    color: { 
        type: String, 
        required: true 
    },
    size: [
    {
        type: String,
        enum: ["xs", "s", "m", "l", "xl", "xxl", "universal"],
        default: "universal",
    }
    ],
    brand: { 
        type: String, 
        required: true 
    },
    mainImage: { 
        type: String, 
        required: true 
    },
    images: [
    { 
        type: String, 
    
    }
    ],
    categories: [
    { 
        type: String, 
        required: true 
    }
    ],
    description: { 
        type: String, 
        required: true 
    }
},
{ timestamps: true }
);

const productFeature = mongoose.model("productFeature", productFeatureSchema);
module.exports = productFeature;
