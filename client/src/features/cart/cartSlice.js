import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"

const initialState ={
    cart:null,
    products:[],
    product : null,
    isLoading:false,
    error:null

}


export const fetchAllProductFromCart = createAsyncThunk("/cart/fetchAllProductFromCart", async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/cart",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAllProductFromCart in slice error: ${error}`)
    }
})

export const addProductToCart = createAsyncThunk("/cart/addProductToCart", async (payload,thunkAPI)=>{
    try {
        const res = await axios.post("/api/cart", payload,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend addProductToCart in slice error: ${error}`)
    }
})

export const fetchProductFromCartById = createAsyncThunk("cart/fetchProductFromTheCart",async (productId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/cart/${productId}`, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchProductFromTheCart in slice error: ${error}`)
    }
})

export const updateProductQuantityInCart = createAsyncThunk("/cart/updateProductQuantityInCart", async ({productId,quantity},thunkAPI)=>{
    try {
        const res = await axios.patch(`/api/cart/${productId}`,{quantity},{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateProductQuantityInCart in slice error: ${error}`)
    }
})

export const deleteProductFromCart = createAsyncThunk("/cart/deleteProductFromCart", async (productId,thunkAPI)=>{
    try {
        const res = await axios.delete(`/api/cart/${productId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteProductQuantityInCart in slice error: ${error}`)
    }
})

export const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
                    builder
                            .addCase(fetchAllProductFromCart.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.cart = action.payload
                            })
                            .addCase(addProductToCart.fulfilled,(state,action)=>{
                                state.isLoading= false

                                if(!state.cart){
                                    state.cart = action.payload
                                    return
                                }

                                const {productId,quantity } = action.meta.arg

                                if(state.cart.items){
                                    const index  = state.cart.items.findIndex(item => item.product && (item.product._id === productId || item.product === productId || item.product.toString() === productId))


                                    if(index !== -1){
                                        state.cart.items[index].quantity += Number(quantity)
                                    }else{
                                        const newCartItem  = action.payload.items.find(item => item.product &&(item.product._id === productId || item.product === productId)) 

                                        if(newCartItem){
                                            state.cart.items.unshift(newCartItem)
                                        }
                                    }
                                }
                            })
                            .addCase(fetchProductFromCartById.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.product = action.payload
                            })
                            .addCase(updateProductQuantityInCart.fulfilled,(state,action)=>{
                                state.isLoading = false

                                const { productId, quantity } = action.meta.arg;

                                if(state.cart && state.cart.items){
                                    const index = state.cart.items.findIndex(item => item.product && (item.product._id === productId || item.product === productId ))

                                    if(index !== -1 ) state.cart.items[index].quantity = Number(quantity)
                                }
                            })
                            .addCase(deleteProductFromCart.fulfilled,(state,action)=>{
                                state.isLoading = false

                                const {productId} = action.meta.arg
                                if(state.cart && state.cart.items )
                                state.cart.items = state.cart.items.filter(item => item.product && item.product._id !== productId && item.product !== productId && item.product.toString() !== productId)

                            })
                            .addMatcher(
                                (action)=>action.type.endsWith("/pending"),
                                (state)=>{
                                    state.isLoading = true
                                    state.error = null
                                }
                            )
                            .addMatcher(
                                (action)=> action.type.endsWith("/rejected"),
                                (state,action)=>{
                                    state.isLoading = false
                                    state.error = action.payload
                                }
                            )
    }
})

export default cartSlice.reducer