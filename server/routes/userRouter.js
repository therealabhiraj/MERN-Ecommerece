const express = require("express")
const {handleGetAllUsers, handleSignUp,handleLogin,handleGetProfile,handleLogout,handleDeleteUserProfile,handleUpdateUserProfile,handleGetUserById} = require("../controllers/userController")
const upload = require("../services/multerService")
const router = express.Router()

router.get("/",handleGetAllUsers)
router.get("/myProfile",handleGetProfile)
router.post("/signup",handleSignUp)
router.post("/login",handleLogin)
router.post("/logout",handleLogout)
router.get("/userById",handleGetUserById)
router.patch("/",upload.single("profileImage"),handleUpdateUserProfile)
router.delete("/",handleDeleteUserProfile)

module.exports = router