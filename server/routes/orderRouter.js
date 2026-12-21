const express = require("express")
const {handleCreateOrder,handleGetAllOrders,handleGetOrderById,handleGetOrderProdductById} =require("../controllers/orderController")
const {verifyBuyer,verifyBuyerAndAdmin} = require("../middlewares/userAuthorization")
const router = express.Router()

router.get("/",verifyBuyerAndAdmin,handleGetAllOrders)
router.post("/",verifyBuyer,handleCreateOrder)
router.get("/order/:orderId",verifyBuyerAndAdmin,handleGetOrderById)
router.get("/product/:productId",verifyBuyerAndAdmin,handleGetOrderProdductById)

module.exports =router