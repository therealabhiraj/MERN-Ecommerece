import {configureStore} from "@reduxjs/toolkit"
import AddressReducer from "../features/address/addressSlice"
import CartReducer from "../features/cart/cartSlice"
import OrderReducer from "../features/order/orderSlice"
import ProductReducer from "../features/product/productSlice"
import ReviewReducer from "../features/review/reviewSlice"
import SellerOrderReducer from "../features/sellerOrder/sellerOrderSlice"
import UserReducer from "../features/user/userSlice"
import WishlistReducer from "../features/wishlist/wishlistSlice"

export const store = configureStore({

    reducer:{
        addresses:AddressReducer,
        carts:CartReducer,
        orders:OrderReducer,
        products:ProductReducer,
        reviews:ReviewReducer,
        sellerOrders: SellerOrderReducer,
        users:UserReducer,
        wishlists:WishlistReducer

    }

})

