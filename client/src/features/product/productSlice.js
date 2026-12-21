import { createSlice,createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {
    products :[],
    searchedProducts:[],
    product : null,
    isLoading : false,
    error : null
}

export const fetchAllProducts = createAsyncThunk("/product/fetchAllProduct", async (_,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/product`)
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAllProduct in slice error: ${error}`)
    }
})

export const fetchSearchResults = createAsyncThunk(
    "/product/fetchSearchResults",
    async (queryString = "", thunkAPI) => {
        try {
            const res = await axios.get(`/api/product${queryString}`)
            return res.data.data
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.error || `Frontend fetchSearchResults error: ${error}`
            )
        }
    }
)

export const uploadProduct = createAsyncThunk("/product/uploadProduct",async (formData,thunkAPI)=>{
    try {
        const res = await axios.post("/api/product",formData,{headers:{"Content-Type":"multipart/form-data"},withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend uploadProduct in slice error: ${error}`)
    }
})

export const fetchProductById  = createAsyncThunk("/product/fetchProductById", async (productId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/product/${productId}`)
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchProductById in slice error: ${error}`)
    }
})

export const updateProduct = createAsyncThunk("/product/updateProduct", async ({productId,formData},thunkAPI)=>{
    try {
        const res = await axios.patch(`/api/product/${productId}`, formData, {headers:{"Content-Type":"multipart/form-data"}, withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateProduct in slice error: ${error}`)
    }
})

export const deleteProduct = createAsyncThunk("product/deleteProduct", async (productId,thunkAPI)=>{
    try {
        const res = await axios.delete(`/api/product/${productId}`, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteProduct in slice error: ${error}`)
    }
})


export const productSlice = createSlice({

    name:"product",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
                builder
                        .addCase(fetchAllProducts.fulfilled,(state,action)=>{
                            state.isLoading = false
                            state.products = action.payload
                        })
                        .addCase(fetchSearchResults.fulfilled,(state,action)=>{
                            state.isLoading = false
                            state.searchResults = action.payload
                        })
                        .addCase(uploadProduct.fulfilled,(state,action)=>{
                            state.isLoading =false
                            state.products.unshift(action.payload)
                        })
                        .addCase(fetchProductById.fulfilled,(state,action)=>{
                            state.isLoading = false
                            state.product = action.payload
                        })
                        .addCase(updateProduct.fulfilled,(state,action)=>{
                            state.isLoading = false
                            const index = state.products.findIndex(item => item._id === action.payload._id)
                            if(index !== -1) state.products[index] = action.payload  
                        })
                        .addCase(deleteProduct.fulfilled,(state,action)=>{
                            state.isLoading = false
                            state.products = state.products.filter(item => item._id !== action.payload._id)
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

export default productSlice.reducer