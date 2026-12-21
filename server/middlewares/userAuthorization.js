const Product = require("../models/product") 
const Review = require("../models/productReview")

async function verifyBuyer(req,res,next){
    try {
        
        if(!req.user){
            return res.status(401).json({success:false,error:"Unauthorised User"})
        }

        if(req.user.role !== "buyer"){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        next()
    } catch (error) {
        console.error(`Backend Buyer verification Error: ${error}`);
    return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}

async function verifyBuyerAndAdmin(req,res,next){
    try {
        
        if(!req.user){
            return res.status(401).json({success:false,error:"Unauthorised User"})
        }

        if(req.user.role !== "buyer" && req.user.role !== "admin"){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        next()
    } catch (error) {
        console.error(`Backend Buyer and Admin verification Error: ${error}`);
    return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}


async function verifySeller(req,res,next){
    try {
        
        if(!req.user){
            return res.status(401).json({success:false,error:"Unauthorised User"})
        }

        const productId  = req.params.productId
        const product = await Product.findById(productId) 

        if(!product) return res.status(404).json({success:false, error:"Product not found in store catalog"})

        if(!product.productOwner || !product.productOwner.equals(req.user._id)){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        next()
    } catch (error) {
        console.error(`Backend Seller verification Error: ${error}`);
    return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}


async function verifySellerAndAdmin(req,res,next){
    try {
        
        if(!req.user){
            return res.status(401).json({success:false,error:"Unauthorised User"})
        }

        if (req.user.role === "admin") return next();

        const productId  = req.params.productId
        const product = await Product.findById(productId) 

        if(!product) return res.status(404).json({success:false, error:"Product not found in store catalog"})

        if(!product.productOwner || !product.productOwner.equals(req.user._id) ){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        next()
    } catch (error) {
        console.error(`Backend Seller and Admin verification Error: ${error}`);
        return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}


async function verifyReviewer(req,res,next){
    try {
        if(!req.user) return res.status(401).json({success:false,error:"Unauthorised User"})

        const reviewId = req.params.reviewId
        const review = await Review.findById(reviewId)

        if (!review) return res.status(404).json({ success: false, error: "Review not found" })

        if (!review.reviewer || !review.reviewer.equals(req.user._id)){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        return next()
    } catch (error) {
        console.error(`Backend Reviewer verification Error: ${error}`);
        return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}


async function verifyReviewerAndAdmin(req,res,next){
    try {
        if(!req.user) return res.status(401).json({success:false,error:"Unauthorised User"})

        if(req.user.role ==="admin") return next()

        const reviewId = req.params.reviewId
        const review = await Review.findById(reviewId)

        if (!review) return res.status(404).json({ success: false, error: "Review not found" })
            
        if (!review.reviewer || !review.reviewer.equals(req.user._id)){
            return res.status(401).json({success:false, error:"Unauthorised user"})
        }

        return next()
    } catch (error) {
        console.error(`Backend Reviewer verification Error: ${error}`);
        return res.status(500).json({success:false ,error:"Internal Server error"})
    }
}

module.exports = {verifyBuyer,verifyBuyerAndAdmin,verifySeller,verifySellerAndAdmin,verifyReviewer,verifyReviewerAndAdmin}