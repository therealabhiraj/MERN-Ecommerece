const Product = require("../models/product")
const Wishlist = require("../models/wishlist")

async function handleGetAllWishlistProducts(req,res){
    try {
        const allWishlistProducts = await Wishlist.findOne({user:req.user._id}).populate("items.product")

        if (!allWishlistProducts || allWishlistProducts.items.length === 0) return res.status(404).json({success:false, errors:"wishlist is empty"})

        return res.status(200).json({success:true, message:"Wishlist Products found", data:allWishlistProducts})

    } catch (error) {
        console.error(`Backend GetAllWishlistProducts error:${error}`);
        return res.status(500).json({success:false, error:`Internal Server Error :${error}`})   
    }
}

async function handleCreateWishlist(req,res){
    try {
        const {productId} = req.body

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        

        const foundProduct = await Product.findById(productId).populate("feature")

        if(!foundProduct) return res.status(404).json({success:false,error:"No product found with such id "})

        let wishlist = await Wishlist.findOne({user:req.user._id})

        if (!wishlist) {
            wishlist = new Wishlist({ user:req.user._id,items: [] });
        }

        const findCurrentProductIndex = wishlist.items.findIndex(
            item => item.product.toString() === productId
        )

        if(findCurrentProductIndex === -1){
            wishlist.items.push({product:productId})
        }else{
            return res.status(400).json({success:false, error:"Product already in wishlist"})
        }

        await wishlist.save()

        return res.status(201).json({success:true, message:"Product added to wishlist successfully", data:wishlist})
    } catch (error) {
        console.error(`Backend Wishlist Products creation error:${error}`);
        return res.status(500).json({success:false, error:`Internal Server Error :${error}`})
    }
}

async function handleGetWishlistProductsById(req,res){
    try {
        const {productId} = req.params

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        const wishlist = await Wishlist.findOne({user:req.user._id}).populate("items.product")
        if (!wishlist) return res.status(404).json({ success: false, error: "No wishlist found" })

        const foundProduct = wishlist.items.find(item => item.product.toString() === productId)
        if (!foundProduct) return res.status(404).json({ success: false, error: "Product not found inside your wishlist" })
        

        return res.status(200).json({success:true, message:"Product Found", data:foundProduct})

    } catch (error) {
        console.error(`Backend getWishlistProductsById error:${error}`);
        return res.status(500).json({success:false, error:`Internal Server Error :${error}`})
    }
}

async function handleDeleteProductFromWishlist(req,res){
    try {
        const {productId} = req.params

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        const foundProduct = await Product.findById(productId)

        if(!foundProduct) return res.status(404).json({success:false,error:"No product found with such id "})

        
        const wishlist = await Wishlist.findOne({user:req.user._id})

        if(!wishlist){
            return res.status(404).json({success:false,error:"No wishlist found"})
        }

        wishlist.items = wishlist.items.filter(
            item => item.product.toString() !== productId
        )

        await wishlist.save()

        await wishlist.populate("items.product")

        return res.status(200).json({success: true,message:"Product removed successfully from wishlist",data:wishlist});


    } catch (error) {
        console.error(`Backend Wishlist Product deletion error:${error}`);
        return res.status(500).json({success:false, error:`Internal Server Error :${error}`})
    }
}

module.exports = {handleCreateWishlist,handleDeleteProductFromWishlist,handleGetWishlistProductsById,handleGetAllWishlistProducts}