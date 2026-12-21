const User = require("../models/user")

async function handleGetAllUsers(req,res){
    try {
        const allUsers = await User.find({}).select("-password")
        if(allUsers.length <=0) return res.status(404).json({success:false,error:"No users found"})
        
        return res.status(200).json({success:true,message:"All found users", data:allUsers})
    } catch (error) {
        console.error(`Backend gettingAllUsers error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
        
    }
}
async function handleSignUp(req,res){
    try {
        const body = req.body

        if(!body.name|| !body.email|| !body.password || !body.role ||!body.mobileNo){
            return res.status(401).json({success:false, error:"Bad Request"})
        }

        const createdUser = await User.create({
            name:body.name,
            email:body.email,
            password:body.password,
            mobileNo:body.mobileNo,
            role:body.role
        })

        const safeUser = createdUser.toObject()
        delete safeUser.password

        return res.status(201).json({success:true, message:"User created sucessfully", data:safeUser})
    } catch (error) {
        console.error(`Backend User signup error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleLogin(req,res){
    try {
        const {email,password} = req.body
    
        const token = await User.matchPasswordAndGenerateToken({email,password})
        const userProfile = await User.findOne({email}).select("-password")
        return res.cookie("token", token, 
            {httpOnly:true,secure:true,sameSite:"strict",maxAge:24*60*60*1000 })
            .status(201).json({success:true, message:"User logged in Successfully", token:token,data:userProfile })
        
    } catch (error) {
        console.error(`Backend User login error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetProfile(req,res){
    try {
        const user = req.user

        if(!user) return res.status(401).json({success:false, error:"User not logged in"})

        return res.status(200).json({success:true,message:"User details", data:user})
    } catch (error) {
        console.error(`Backend getting User profile error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleLogout(req,res){
    try {
        return res.clearCookie("token").json({success:true,message:"User logged out successfully"})
    } catch (error) {
        console.error(`Backend user logout error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetUserById(req,res){
    try {
        const userId = req.user?._id

        const foundUser = await User.findById(userId).select("-password")

        if(!foundUser) return res.status(401).json({success:false, error:"User not found"})
        
        return res.status(200).json({success:true,message:"User found successfully", data:foundUser})
    } catch (error) {
        console.error(`Backend gettingUserById error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleUpdateUserProfile(req,res){
    try {
        const body = req.body
        const userId = req.user?._id;

        const updatedData = {}

        if(req.file){
            updatedData.profileImage = `/uploads/profileImage/${req.file.filename}`
        }

        if(body.name){
            updatedData.name = body.name
        }

        if(body.email){
            updatedData.email = body.email
        }

        if(body.mobileNo){
            updatedData.mobileNo = body.mobileNo
        }

        const updatedProfile = await User.findByIdAndUpdate(userId, {$set:updatedData}, {new:true,runValidators:true}).select("-password")

        if(!updatedProfile) return res.status(404).json({success:false, error:"No User found with such id"})


        return res.status(200).json({success:true,message:"User updated successfully", data:updatedProfile})

    } catch (error) {
        console.error(`Backend user profile updation error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}


async function handleDeleteUserProfile(req,res){
    try {
        const userId = req.user?._id

        const deletedProfile = await User.findByIdAndDelete(userId).select("-password")

        if(!deletedProfile) return res.status(404).json({success:false, error:"No User found with such id"})

        return res.clearCookie("token").status(200).json({success:true, message:"User deleted successfully", data:deletedProfile})

    } catch (error) {
        console.error(`Backend user profile deletion error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

module.exports = {handleGetAllUsers, handleSignUp,handleLogin,handleGetProfile,handleLogout,handleDeleteUserProfile,handleUpdateUserProfile,handleGetUserById}