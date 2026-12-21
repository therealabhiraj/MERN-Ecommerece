const express = require("express")
const {handleDeleteReview,handleGetAllReviews,handleGetReviewById,handlePostReview,handleUpdateReview} = require("../controllers/reviewController")
const {verifyBuyer,verifyBuyerAndAdmin,verifyReviewer,verifyReviewerAndAdmin} = require("../middlewares/userAuthorization")
const router = express.Router()

router.get("/",handleGetAllReviews)
router.post("/product/:productId",verifyBuyer,handlePostReview)
router.get("/:reviewId",handleGetReviewById)
router.patch("/:reviewId",verifyReviewerAndAdmin,handleUpdateReview)
router.delete("/:reviewId",verifyReviewerAndAdmin,handleDeleteReview)

module.exports = router