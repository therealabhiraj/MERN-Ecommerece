const express = require("express")
const {handleGetAllProducts,handleCreateProduct,handleGetProductById,handleDeleteProduct,handleUpdateProduct} = require("../controllers/productController")
const {verifySeller,verifySellerAndAdmin} = require("../middlewares/userAuthorization")

const upload = require("../services/multerService")
const router = express.Router()

router.get("/",handleGetAllProducts)
router.post("/",verifySellerAndAdmin,upload.single("productImage"),handleCreateProduct)
router.get("/:productId",handleGetProductById)
router.patch("/:productId", verifySellerAndAdmin,handleUpdateProduct)
router.delete("/:productId", verifySellerAndAdmin,handleDeleteProduct)

module.exports = router