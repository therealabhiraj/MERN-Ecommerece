const Order = require("../models/order")
const Cart = require("../models/cart")
const Product = require("../models/product")
const Address = require("../models/address")
const { getReferenceId, populateProductReferences } = require("../util/populateProductReferences")

async function populateOrderRecord(orderRecord) {
    const productIds = orderRecord.items.map(item => getReferenceId(item.product)).filter(Boolean)
    const productRecords = await Product.find({ _id: { $in: productIds } }).lean()
    const populatedProducts = await populateProductReferences(productRecords)
    const productsById = new Map(populatedProducts.map(product => [product._id.toString(), product]))
    const addressId = getReferenceId(orderRecord.shippingAddress)
    const shippingAddress = addressId ? await Address.findById(addressId).lean() : null

    return {
        ...orderRecord,
        items: orderRecord.items.map(item => {
            const productId = getReferenceId(item.product)
            return {
                ...item,
                product: productId ? productsById.get(productId.toString()) || null : null
            }
        }),
        shippingAddress
    }
}

async function handleGetAllOrders(req,res){
    try {
        const allOrders = await Order.find({user:req.user._id}).populate("items.product")

        if(allOrders.length <=0) return res.status(404).json({success:false,error:"No Orders found"})
        
        return res.status(200).json({success:true, message:'found orders',count: allOrders.length, data:allOrders})
    } catch (error) {
        console.error(`Backend Fetching all orders error:${error}`)
        return res.status(500).json({success:false,error:`Internal server error :${error}`})
    }
}

async function handleCreateOrder(req,res){
    try {

        const { addressId } = req.body; 

        if (!addressId) {
            return res.status(400).json({ success: false, error: "Shipping address ID is required to place an order" });
        }

        const cart = await Cart.findOne({user:req.user._id})


        if(!cart || cart.items.length <=0) return res.status(404).json({success:false,error:"No items in cart"})

        const productIds = cart.items.map(item => getReferenceId(item.product)).filter(Boolean)
        const productRecords = await Product.find({ _id: { $in: productIds } }).lean()
        const populatedProducts = await populateProductReferences(productRecords)
        const productsById = new Map(populatedProducts.map(product => [product._id.toString(), product]))

        let calculateCartTotalAmount = 0
        let orderItems = []

        for(const item of cart.items){

            const productId = getReferenceId(item.product)
            const product = productId ? productsById.get(productId.toString()) : null
            if(!product) return res.status(404).json({ success: false, error: "A product in your cart could not be found" });
        
            const activePrice = Number(product.feature?.finalPrice || 0)
            const itemSubtotal = activePrice * item.quantity
            calculateCartTotalAmount +=itemSubtotal
        
            orderItems.push({
                product:product._id,
                quantity:item.quantity,
                priceAtPurchase:activePrice
            })

        }

        const createdOrder = await Order.create({
            items:orderItems,
            totalAmount:calculateCartTotalAmount,
            orderStatus:"Pending",
            user:req.user._id,
            shippingAddress: addressId
        })

        cart.items= []
        await cart.save()
        const orderRecord = await Order.findById(createdOrder._id).lean()
        const populatedOrder = await populateOrderRecord(orderRecord)

        return res.status(201).json({
            success: true,
            message: "Order placed successfully! Your cart has been emptied.",
            data: populatedOrder
        });

    } catch (error) {
        console.error(`Backend Creating orders error:${error}`)
        return res.status(500).json({success:false,error:`Internal server error :${error}`})
    }
}

async function handleGetOrderById(req,res){
    try {
        const orderId = req.params.orderId
        const orderRecord = await Order.findOne({_id:orderId,user:req.user._id}).lean()
        if(!orderRecord) return res.status(404).json({success:false,error:"No Order with such Id"})
        const foundOrder = await populateOrderRecord(orderRecord)
        
        return res.status(200).json({success:true, message:'order Found', data:foundOrder})
    } catch (error) {
        console.error(`Backend fetching orders by Id error:${error}`)
        return res.status(500).json({success:false,error:`Internal server error :${error}`})
    }
}

async function handleGetOrderProdductById(req,res){
    try {
        const {productId}  = req.params

        if(!productId ) return res.status(400).json({success:false,error:"productId required"})

        const order = await Order.findOne({user:req.user._id}).populate("items.product")

        if(!order){
            return res.status(404).json({ success: false, error: "No order found" })
        }

        const foundProduct = order.items.find(item => item.product && item.product._id.toString() === productId)
        if (!foundProduct) return res.status(404).json({ success: false, error: "Product not found inside your order" })
        

        return res.status(200).json({success:true, message:"Product Found", data:foundProduct})
    } catch (error) {
        console.error(`Backend GetProductByIdInCart error: ${error}`)
        return res.status(500).json({success:false,error:`Internal server Error:${error}`})
    }
}


module.exports = {handleCreateOrder,handleGetAllOrders,handleGetOrderById,handleGetOrderProdductById}