const express = require("express")
const {handleGetAllAddresses,handleCreateAddress,handleGetAddressByUser,handleGetAddressById,handleUpdateAddress,handleDeleteAddress} = require("../controllers/addressController")
const {verifyBuyer,verifyBuyerAndAdmin} = require("../middlewares/userAuthorization")
const router = express.Router()

router.get("/",verifyBuyerAndAdmin,handleGetAllAddresses)
router.post("/",verifyBuyer,handleCreateAddress)
router.get("/userAddress",verifyBuyerAndAdmin,handleGetAddressByUser)
router.get("/:addressId",verifyBuyerAndAdmin,handleGetAddressById)
router.patch("/:addressId",verifyBuyer,handleUpdateAddress)
router.delete("/:addressId",verifyBuyer,handleDeleteAddress)

module.exports = router