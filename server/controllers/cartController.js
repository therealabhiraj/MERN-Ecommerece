const Cart = require("../models/cart")
const products = require("../models/product")
const { getReferenceId, populateProductReferences } = require("../util/populateProductReferences")

async function handleGetAllCartProducts(req,res){
    try {

        const cart = await Cart.findOne({user:req.user._id}).lean()
        if (!cart || cart.items.length === 0) return res.status(404).json({success:false, errors:"Cart is empty"})

        const productIds = cart.items.map(item => getReferenceId(item.product)).filter(Boolean)
        const productRecords = await products.find({ _id: { $in: productIds } }).lean()
        const populatedProducts = await populateProductReferences(productRecords)
        const productsById = new Map(populatedProducts.map(product => [product._id.toString(), product]))
        const allCartProducts = {
            ...cart,
            items: cart.items.map(item => {
                const productId = getReferenceId(item.product)
                return {
                    ...item,
                    product: productId ? productsById.get(productId.toString()) || null : null
                }
            })
        }


        return res.status(200).json({success:true, message:"All Cart Items", data:allCartProducts})

    } catch (error) {
        console.error(`Backend getAllProducts error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}


async function handleAddToCart(req,res){
    try {
        const {productId,quantity} = req.body

        if(!productId || quantity <=0) return res.status(400).json({success:false,error:"productId and quantity required"})

        const foundProduct = await products.findById(productId)

        if(!foundProduct) return res.status(404).json({success:false,error:"No product found with such id "})

        let cart = await Cart.findOne({user:req.user._id})

        if(!cart) {
            cart = new Cart({user:req.user._id,items:[]})
        }

        const findCurrentProductIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        )

        if(findCurrentProductIndex === -1){
            cart.items.push({product:productId,quantity})
        }else{
            cart.items[findCurrentProductIndex].quantity += quantity
        }

        const cartItems = await cart.save()

        return res.status(201).json({success:true,message:"Product added to cart successfully", data:cartItems})

    } catch (error) {
        console.error(`Backend Add to cart error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleUpdateCartQuantity(req,res){
    try {
        const {productId} = req.params
        const {quantity} = req.body

        if(!productId || quantity <= 0) return res.status(400).json({success:false,error:"productId and quantity required"})

        const foundProduct = await products.findById(productId)

        if(!foundProduct) return res.status(404).json({success:false,error:"No product found with such id "})

        let cart = await Cart.findOne({user:req.user._id})

        if(!cart){
            return res.status(404).json({success:false,error:"No cart found"})
        }

        const findCurrentProductIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        )

        if(findCurrentProductIndex === -1){
            return res.status(404).json({success:false, message:"No product found"})
        }

        cart.items[findCurrentProductIndex].quantity = quantity
        await cart.save()
        await cart.populate("items.product")


        return res.status(200).json({success:true, message:'quantity updated successfully', data:cart})
    } catch (error) {
        console.error(`Backend Update Product quantity error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleGetCartProdductById(req,res){
    try {
        const {productId}  = req.params

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        const cart = await Cart.findOne({user:req.user._id})

        if(!cart){
            return res.status(404).json({ success: false, error: "No cart found" })
        }

        const foundProduct = cart.items.find(item => item.product.toString() === productId)
        if (!foundProduct) return res.status(404).json({ success: false, error: "Product not found inside your cart" })
        

        return res.status(200).json({success:true, message:"Product Found", data:foundProduct})
    } catch (error) {
        console.error(`Backend GetProductByIdInCart error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}

async function handleDeleteProductFromCart(req,res){
    try {
        const {productId} = req.params

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        const foundProduct = await products.findById(productId)

        if(!foundProduct) return res.status(404).json({success:false,error:"No product found with such id "})

        const cart = await Cart.findOne({user:req.user._id})

        if(!cart){
            return res.status(404).json({success:false,error:"No cart found"})
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        )

        await cart.save()

        await cart.populate("items.product")

        return res.status(200).json({success: true,message:"Product deleted successfully from cart",data:cart});

    } catch (error) {
        console.error(`Backend delete Product error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}


module.exports = {handleAddToCart,handleDeleteProductFromCart,handleGetAllCartProducts,handleUpdateCartQuantity,handleGetCartProdductById}