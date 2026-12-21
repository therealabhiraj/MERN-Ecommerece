const { mongoosePopulatedDocumentMarker } = require("mongoose");
const Address = require("../models/address")

async function handleGetAllAddresses(req,res){
    try {
        const allAddresses = await Address.find({})
        if(allAddresses.length <=0) return res.status(404).json({success:false,error:"No Address yet"})
        return res.status(200).json({success:true, message:"All found Address",data:allAddress})
    } catch (error) {
        console.error(`Backend GettingAllAddresses error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleCreateAddress(req,res){
    try {
        const body = req.body 

        if(!body.houseNo||!body.streetName||!body.area||!body.state||!body.pin){
            return res.status(401).json({success:false,error:"Bad Request"})
        }

        const createdAddress = await Address.create({
            houseNo:body.houseNo,
            streetName:body.streetName,
            area:body.area,
            state:body.state,
            pin:body.pin,
            user: req.user._id 
        })

        return res.status(201).json({success:true, message:"Address posted successfully", data:createdAddress})
    } catch (error) {
        console.error(`Backend PostingAddress error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetAddressByUser(req,res){
    try {
        const user = req.user

        if(!user) return res.status(401).json({success:false, error:"User unauthorised"})
        
        const foundAddress = await Address.find({user:user._id})

        if(foundAddress.length <= 0) return res.status(404).json({success:false, error:"No Address found"}) 

        return res.status(200).json({success:true, message:"Address found successfully", data:foundAddress})
    } catch (error) {
        console.error(`Backend gettingAddressByUser error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetAddressById(req,res){
    try {
        const addressId = req.params.addressId

        const foundAddress = await Address.findOne({_id:addressId,user:req.user._id})

        if(!foundAddress) return res.status(404).json({success:false, error:"No address found with such Id"})

        return res.status(200).json({success:true, message:"Addresss found successfully", data:foundAddress})
    } catch (error) {
        console.error(`Backend GettingAddressById error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleUpdateAddress(req,res){
    try {
    
        const addressId = req.params.addressId

        const {houseNo, streetName,area,state,pin} = req.body
        const updatedData = {}

        if(houseNo) updatedData.houseNo = houseNo
        if(streetName) updatedData.streetName = streetName
        if(area) updatedData.area = area
        if(state) updatedData.state = state
        if(pin) updatedData.pin  = pin

        const updatedAddress = await Address.findOneAndUpdate({_id:addressId,user:req.user._id}, {$set:updatedData}, {returnDocument:"after", runValidators:true})

        if (!updatedAddress) {
            return res.status(404).json({ success: false, error: "Address not found or unauthorized access attempt" });
        }

        return res.status(200).json({ success: true, message: "Address updated successfully", data: updatedAddress });

    } catch (error) {
        console.error(`Backend Address updation error:${error}`);
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleDeleteAddress(req,res){

    try {
            const addressId = req.params.addressId
    
            const deletedAddress = await Address.findOneAndDelete({_id:addressId, user:req.user._id})
    
            if(!deletedAddress) return res.status(404).json({success:false, error:"No Address found with such Id"})
    
            return res.status(200).json({success:true, message:"Addresss deleted successfully", data:deletedAddress})
        } catch (error) {
            console.error(`Backend Address deletion error:${error}`);
            return res.status(500).json({success:false,error:`Internal server Error:${error}`})
        }
}

module.exports = {handleGetAllAddresses,handleCreateAddress,handleGetAddressByUser,handleGetAddressById,handleUpdateAddress,handleDeleteAddress}