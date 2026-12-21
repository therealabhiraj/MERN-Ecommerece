const express = require("express")
const {handleAddToCart,handleDeleteProductFromCart,handleGetAllCartProducts,handleUpdateCartQuantity,handleGetCartProdductById} = require("../controllers/cartController")
const {verifyBuyer,verifyBuyerAndAdmin} = require("../middlewares/userAuthorization")
const router = express.Router()

router.get("/",verifyBuyerAndAdmin,handleGetAllCartProducts)
router.post("/",verifyBuyer, handleAddToCart)
router.get("/:productId",verifyBuyerAndAdmin,handleGetCartProdductById)
router.patch("/:productId",verifyBuyer,handleUpdateCartQuantity)
router.delete("/:productId",verifyBuyer,handleDeleteProductFromCart)

module.exports= router