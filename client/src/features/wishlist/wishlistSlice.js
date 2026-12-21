import {createSlice,createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"


const initialState = {
    wishlist : [],
    product:null,
    isLoading : false,
    error : null
}

export const fetchAllProductFromWishlist = createAsyncThunk("/wishlist/fetchAllProductFromWishlist", async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/wishlist",{withCredentials:true})
        return res.data.data 
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fethAllProductFromWishlist in slice error: ${error}`)
    }
})

export const addProductToWishlist = createAsyncThunk("/wishlist/addProductToWishlist", async (payload,thunkAPI)=>{
    try {
        const res = await axios.post("/api/wishlist",payload,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend addProductToWishlist in slice error: ${error}`)
    }
})

export const fetchProductByProductIdFromWishlist = createAsyncThunk("/wishlist/fetchProductByProductIdFromWishlist", async (productId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/wishlist/${productId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchProductByProductIdFromWishlist in slice error: ${error}`)
    }
})

export const deleteProductFromWishlist = createAsyncThunk("/wishlist/deleteProductFromWishlist",async (productId,thunkAPI)=>{
    try {
        const res = await axios.delete(`/api/wishlist/${productId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteProductFromWishlist in slice error: ${error}`)
        
    }
})


export const wishlistSlice = createSlice({
    name:"wishlist",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
                    builder 
                            .addCase(fetchAllProductFromWishlist.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.wishlist = action.payload
                            })
                            .addCase(addProductToWishlist.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.wishlist = action.payload
                            })
                            .addCase(fetchProductByProductIdFromWishlist.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.product = action.payload
                            })
                            .addCase(deleteProductFromWishlist.fulfilled,(state,action)=>{
                                state.isLoading = false

                                const  productId = action.meta.arg

                                if(state.wishlist && state.wishlist.items){
                                    state.wishlist.items = state.wishlist.items.filter(item => item.product && item.product._id !==productId && item.product !== productId && item.product.toString() !== productId)
                                }
                            })
                            .addMatcher(
                                (action)=> action.type.endsWith("/pending"),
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

export default wishlistSlice.reducer