const Product = require("../models/product")
const Order = require("../models/order")

async function getSellerProductId(sellerId){
    try {
        const sellerProduct = await Product.find({productOwner:sellerId}).select("_id")
        return sellerProduct.map(p=>p._id)
    } catch (error) {
        console.error(`Backend error: ${error}`);
    }
}

async function handleGetSellerIncomingOrders(req,res){
    try {
        const sellerId = req.user._id

        const incomingOrders = await Order.find({"items.product":{$in: await getSellerProductId(sellerId)}})
                                            .populate("items.product")
                                            .populate("shippingAddress")
                                            .populate("user","name email mobileNo")

        if(incomingOrders.length <=0){
            return res.status(404).json({ success: false, error: "No incoming customer orders found yet" });
        }

        const customizedSellerView = incomingOrders.map(order =>{
            const orderObj = order.toObject()
            orderObj.items = orderObj.items.filter(item =>
                item.product && item.product.productOwner.toString() === sellerId.toString()
            )
            return orderObj
        })

        return res.status(200).json({ 
            success: true, 
            message: "Incoming seller orders fetched successfully with delivery coordinates", 
            count: customizedSellerView.length, 
            data: customizedSellerView 
        });
    } catch (error) {
        console.error(`Backend GetSellerIncomingOrders error: ${error}`);
        return res.status(500).json({ success: false, error: "Internal Server Error" });
    }
}

async function handleUpdateOrderStatus(req,res){
    try {
        const orderId = req.params.orderId
        const sellerId = req.user._id
        const {status} = req.body

        const validStatus = ["Processing","Shipped","Delivered"]

        if(!validStatus.includes(status)){
        return res.status(400).json({ success: false, error: "Invalid status parameters provided. Choose Processing, Shipped, or Delivered." });
        }

        const sellerProductId = await getSellerProductId(sellerId)

        const orderToUpdate = await Order.findOne({_id:orderId,"items.product":{$in:sellerProductId}})

        if(!orderToUpdate){
            return res.status(404).json({ success: false, error: "Order not found or unauthorized modification attempt" });
        }

        orderToUpdate.orderStatus = status
        const savedOrder = await orderToUpdate.save()


        return res.status(200).json({ 
            success: true, 
            message: `Order status updated to '${status}' successfully!`, 
            data: savedOrder 
        });


    } catch (error) {
        console.error(`Backend UpdateOrderStatusBySeller error: ${error}`);
        return res.status(500).json({ success: false, error: "Internal Server Error" });

    }
}

module.exports = { handleGetSellerIncomingOrders,handleUpdateOrderStatus}