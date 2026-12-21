const express = require("express")
const {handleGetSellerIncomingOrders,handleUpdateOrderStatus} = require("../controllers/sellerOrderController")
const { verifySeller, verifySellerAndAdmin } = require("../middlewares/userAuthorization")

const router = express.Router()

router.get("/",verifySeller,handleGetSellerIncomingOrders)
router.patch("/:orderId",verifySellerAndAdmin,handleUpdateOrderStatus)

module.exports = router