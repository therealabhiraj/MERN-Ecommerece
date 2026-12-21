const express = require("express")
const {handleCreateWishlist,handleDeleteProductFromWishlist,handleGetWishlistProductsById,handleGetAllWishlistProducts} = require("../controllers/wishlistController")
const { verifyBuyer, verifyBuyerAndAdmin } = require("../middlewares/userAuthorization")
const router = express.Router()

router.get("/",verifyBuyerAndAdmin,handleGetAllWishlistProducts)
router.post("/",verifyBuyer,handleCreateWishlist)
router.get("/:productId",verifyBuyerAndAdmin,handleGetWishlistProductsById)
router.delete("/:productId",verifyBuyer,handleDeleteProductFromWishlist)

module.exports = router