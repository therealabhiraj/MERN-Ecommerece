import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {
    users:[],
    user:null,
    isLoading:true,
    error:null,
    isAuthenticated:false
}

export const fetchAllUsers = createAsyncThunk("/auth/fetchAllUsers", async (_,thunkAPI)=>{

    try {
        const res = await axios.get("/api/user",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchingAllUsers in Slice error:${error}`)
    }
})

export const fetchUserProfile = createAsyncThunk("/auth/fetchUserProfile", async (_,thunkAPI)=>{
    try {
        const res= await axios.get("/api/user/myProfile", {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchingUserProile in slice error: ${error}`)
    }
})

export const userSignUp = createAsyncThunk("/auth/userSignup", async (formData,thunkAPI)=>{
    try {
        const res = await axios.post("/api/user/signup",formData,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend userSignup in slice error: ${error}`)
    }
}) 

export const userLogin = createAsyncThunk("/auth/userLogin",async (credential,thunkAPI)=>{
    try {
        const res = await axios.post("/api/user/login", credential, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend loginUser in slice error: ${error}`)
    }
})

export const userLogout = createAsyncThunk("/auth/userLogout", async (_,thunkAPI)=>{
    try {
        const res = await axios.post("/api/user/logout",{},{withCredentials:true})
        return null
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend userLogout in slice error: ${error}`)
    }
})

export const fetchUserById = createAsyncThunk("/auth/fetchUserById",async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/user/userById",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchUserById in slice error: ${error}`)
    }
})

export const updateUser = createAsyncThunk("/auth/updateUser", async (formdata,thunkAPI)=>{
    try {
        const res = await axios.patch("/api/user",formData,{headers:{"Content-Type":"multipart/form-data"}, withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateUser in slice error: ${error}`)
    }
})

export const deleteUser = createAsyncThunk("/auth/deletUser", async (_,thunkAPI)=>{
    try {
        const res =  await axios.delete("/api/user", {withCredentials})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteUser in slice error: ${error}`)
    }
})

export const authSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        clearAuthError:(state)=>{
            state.error = null
        }
    },
    extraReducers:(builder)=>{
            builder
                .addCase(fetchAllUsers.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.users = action.payload
                })
                .addCase(fetchUserProfile.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.user = action.payload
                    state.isAuthenticated = true
                })
                .addCase(fetchUserById.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.user  = action.payload
                    state.isAuthenticated = true
                })
                .addCase(userSignUp.fulfilled,(state)=>{
                    state.isLoading = false
                    state.error = null
                })
                .addCase(userLogin.fulfilled,(state,action)=>{
                    state.isLoading  =false 
                    state.isAuthenticated = true
                    state.user = action.payload;
                })
                .addCase(userLogout.fulfilled,(state)=>{
                    state.isLoading = false
                    state.isAuthenticated = false
                    state.user = null; 
                    state.users = [];
                })
                .addCase(updateUser.fulfilled,(state,action)=>{
                    state.isLoading = false
                    state.user = action.payload
                })
                .addCase(deleteUser.fulfilled,(state)=>{
                    state.isLoading = false
                    state.isAuthenticated = false
                    state.user = null
                    state.users = []
                })
                .addMatcher(
                    (action) => action.type.endsWith("/pending"),
                    (state,action) =>{
                        state.isLoading = true
                        state.error = null
                    }
                )
                .addMatcher(
                    (action) => action.type.endsWith("/rejected"),
                    (state,action)=>{
                        state.isLoading = false
                        state.error = action.payload
                    }
                )
    }
})

export const {clearAuthError} = authSlice.actions

export default authSlice.reducer