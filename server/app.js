const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const {connectToDB} = require("./connection")
const addressRoute = require("./routes/addressRouter")
const cartRoute = require("./routes/cartRouter")
const orderRoute = require("./routes/orderRouter")
const productRoute = require("./routes/productRouter")
const reviewRoute = require("./routes/reviewRouter")
const userRoute = require("./routes/userRouter")
const wishlistRoute = require("./routes/wishlistRouter")
const sellerOrderRoute = require("./routes/sellerOrderRouter")
const {checkForAuthentication} = require("./middlewares/cookieAuthentication")
const app = express()
const PORT = 8000

connectToDB("mongodb://127.0.0.1:27017/fullStack-ecommerce")
app.use(cors({origin :"http://localhost:5173",credentials:true}))
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(checkForAuthentication("token")) 
app.use("/uploads", express.static("./uploads"))

app.use("/api/user",userRoute)
app.use("/api/product", productRoute)
app.use("/api/review",reviewRoute)
app.use("/api/cart",cartRoute)
app.use("/api/wishlist",wishlistRoute)
app.use("/api/order",orderRoute)
app.use("/api/address",addressRoute)
app.use("/api/seller/order",sellerOrderRoute)



app.listen(PORT,()=>{
    console.log(`Server started at ${PORT}`);
    
})