import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {
    reviews : [],
    review: null,
    isLoading : false,
    error:null
}

export const fetchAllReviews = createAsyncThunk("/reviews/fetchAllReviews",async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/review")
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAllReviews in slice error: ${error}`)
    }
})

export const postReviews = createAsyncThunk("/reviews/postReview", async ({productId, reviewData}, thunkAPI)=>{
    try {
        const res = await axios.post(`/api/review/product/${productId}`, reviewData, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend postReviews in slice error: ${error}`)
        
    }
})

export const fetchReviewById = createAsyncThunk("/reviews/fetchReviewById", async (reviewId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/review/${reviewId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchReviewById in slice error: ${error}`)
    }
})

export const updateReview = createAsyncThunk("/reviews/updateReview", async ({reviewId, comment, rating}, thunkAPI)=>{
    try {
        const res = await axios.patch(`/api/review/${reviewId}`, {comment, rating}, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateReview in slice error: ${error}`)
    }
})

export const deleteReview = createAsyncThunk("/reviews/deleteReview",async (reviewId,thunkAPI)=>{
    try {
        const res = await axios.delete(`/api/review/${reviewId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteReview in slice error: ${error}`)
    }
})

export const reviewSlice = createSlice({
    name:"reviews",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
                    builder
                            .addCase(fetchAllReviews.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.reviews = action.payload
                            })
                            .addCase(postReviews.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.reviews.unshift(action.payload)

                            })
                            .addCase(fetchReviewById.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.review = action.payload
                            })
                            .addCase(updateReview.fulfilled,(state,action)=>{
                                state.isLoading = false
                                const index = state.reviews.findIndex(item => item._id === action.payload._id)
                                if(index !== -1) state.reviews[index] = action.payload
                            })
                            .addCase(deleteReview.fulfilled,(state,action)=>{
                                state.isLoading = false
                                state.reviews = state.reviews.filter(item => item._id !== action.payload._id)
                            })
                            .addMatcher(
                                (action)=>action.type.endsWith("/pending"),
                                (state,action)=>{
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

export default reviewSlice.reducer