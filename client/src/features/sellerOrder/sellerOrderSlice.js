import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {

    sellerOrders : [],
    isLoading : false,
    error : null

}

export const fetchSellerOrders = createAsyncThunk('/sellerOrders/fetchSellerOrders', async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/seller/order",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fethSellerOrder in slice error: ${error}`)
    }
})

export const updateOderStatus = createAsyncThunk("/sellerOrders/updateOrderStatus",async ({orderId,status},thunkAPI)=>{
    try {
        const res = await axios.patch(`/api/seller/order/status/${orderId}`,{status}, {withCredentials:true} )
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateOrderStatus in slice error: ${error}`)
    }
})

export const sellerOrderSlice = createSlice({
    name:"sellerOrders",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
                builder
                    .addCase(fetchSellerOrders.fulfilled,(state,action)=>{
                        state.isLoading = false
                        state.sellerOrders = action.payload
                    })
                    .addCase(updateOderStatus.fulfilled,(state,action)=>{
                        state.isLoading =false

                        const { orderId, status } = action.meta.arg;

                        const index = state.sellerOrders.findIndex(order => order._id === orderId);
                        if (index !== -1) {
                            state.sellerOrders[index].orderStatus = status; 
                        }
                        
                    })
                    .addMatcher(
                        (action)=> action.type.endsWith("/pending"),
                        (state,action)=>{
                            state.isLoading = true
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

export default sellerOrderSlice.reducer