import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"

const initialState = {
    orders : [],
    order:null,
    product:null,
    isLoading : false,
    isCreating: false,
    error : null 
}

export const fetchAllOrders = createAsyncThunk("/order/fetchAllOrders",async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/order", {withCredentials:true})
        return res.data.data
    } catch (error) {return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fethAllOrder in slice error: ${error}`)
        
    }
})

export const createOrder = createAsyncThunk("/order/createOrder", async (payload,thunkAPI)=>{
    try {
        const res = await axios.post("/api/order",payload, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend createOrder in slice error: ${error}`)
    }
})

export const fetchOrderById = createAsyncThunk("/order/fetchOrderById", async (orderId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/order/order/${orderId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchOrderById in slice error: ${error}`)
    }
})

export const fetchPrductFromOrder = createAsyncThunk("/order/fetchProductFromOrder",async (productId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/order/product/${productId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchProductFromOrder in slice error: ${error}`)
    }
})

export const orderSlice = createSlice({
    name:"order",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
                .addCase(fetchAllOrders.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.orders = action.payload
                })
                .addCase(createOrder.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.isCreating = false
                    state.order = action.payload
                    state.orders.unshift(action.payload)
                })
                .addCase(createOrder.pending,(state)=>{
                    state.isCreating = true
                })
                .addCase(createOrder.rejected,(state)=>{
                    state.isCreating = false
                })
                .addCase(fetchOrderById.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.order= action.payload
                })
                .addCase(fetchPrductFromOrder.fulfilled,(state,action)=>{
                    state.isLoading =false
                    state.product = action.payload
                })
                .addMatcher(
                    (action)=>action.type.endsWith("/pending"),
                    (state,action)=>{
                        state.isLoading =true
                        state.error = null
                    }
                )
                .addMatcher(
                    (action)=>action.type.endsWith("/rejected"),
                    (state,action)=>{
                        state.isLoading = false
                        state.error = action.payload
                    }
                )
    }
})

export default orderSlice.reducer