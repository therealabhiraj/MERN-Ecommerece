
const Review = require("../models/productReview")
const Product = require("../models/product")

async function handleGetAllReviews(req,res){
    try {
        const allReviews = await Review.find({})
        if(allReviews.length <=0) return res.status(404).json({success:false,error:"No reviews yet"})
        return res.status(200).json({success:true, message:"All found reviews",data:allReviews})
    } catch (error) {
        console.error(`Backend GettingAllReviews error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handlePostReview(req,res){
    try {
        const body = req.body 

        const productId =  req.params.productId
        if(!body.comment || !body.rating){
            return res.status(401).json({success:false,error:"Bad Request"})
        }

        const createdReview = await Review.create({
            comment:body.comment,
            rating:body.rating,
            reviewer:req.user._id,
            product:productId
        })

        await Product.findByIdAndUpdate(productId, { $push: { reviews: createdReview._id } });

        return res.status(201).json({success:true, message:"Reviews posted successfully", data:createdReview})
    } catch (error) {
        console.error(`Backend PostingReviews error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetReviewById(req,res){
    try {
        const reviewId = req.params.reviewId

        const foundReview = await Review.findById(reviewId)

        if(!foundReview) return res.status(404).json({success:false, error:"No review found with such Id"})

        return res.status(200).json({success:true, message:"Reviews found successfully", data:foundReview})
    } catch (error) {
        console.error(`Backend GettingReviewById error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleUpdateReview(req,res){
    try {
        const reviewId = req.params.reviewId

        const body = req.body
        
        const { comment, rating } = body;
        const updatedReview = await Review.findByIdAndUpdate(reviewId,{ $set: { comment, rating } },{ new: true, runValidators: true })

        if(!updatedReview) return res.status(404).json({success:false, error:"No review found with such Id"})

        return res.status(200).json({success:true, message:"Reviews updated successfully", data:updatedReview})
    } catch (error) {
        console.error(`Backend Review updation error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleDeleteReview(req,res){
    try {
        const reviewId = req.params.reviewId

        const deletedReview = await Review.findByIdAndDelete(reviewId)

        if(!deletedReview) return res.status(404).json({success:false, error:"No review found with such Id"})

        return res.status(200).json({success:true, message:"Reviews deleted successfully", data:deletedReview})
    } catch (error) {
        console.error(`Backend Review deletion error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

module.exports = {handleDeleteReview,handleGetAllReviews,handleGetReviewById,handlePostReview,handleUpdateReview}