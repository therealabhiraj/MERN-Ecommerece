import {createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios  from 'axios'

const initialState = {
    addresses : [],
    addressesByUser : [],
    address : null,
    isLoading : false,
    error:null
}

export const fetchAllAddresses = createAsyncThunk("/address/fetchAllAddresses",async (_,thunkAPI)=>{
    try {
        const res = await axios.get("/api/address",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAllAddresses in slice error: ${error}`)
    }
})

export const createAddress = createAsyncThunk("/address/createAddress", async (formData,thunkAPI)=>{
    try {
        const res = await axios.post("/api/address",formData,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend createAddresses in slice error: ${error}`)
    }
})

export const fetchAddressById = createAsyncThunk("/address/fetchAddressById", async (addressId,thunkAPI)=>{
    try {
        const res = await axios.get(`/api/address/${addressId}`, {withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAddressById in slice error: ${error}`)
    }
})

export const fetchAddressByUser = createAsyncThunk("/address/fetchAddressByUser",async (_, thunkAPI)=>{
    try {
        const res = await axios.get("/api/address/userAddress",{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend fetchAddressByUser in slice error: ${error}`)
    }
})

export const updateAddress = createAsyncThunk("address/updateAddress", async ({addressId,formData},thunkAPI)=>{
    try {
        const res = await axios.patch(`/api/address/${addressId}`,formData,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend updateAddress in slice error: ${error}`)
    }
})

export const deleteAddress = createAsyncThunk("/address/deleteAddress",async (addressId,thunkAPI)=>{
    try {
        const res = await axios.delete(`/api/address/${addressId}`,{withCredentials:true})
        return res.data.data
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.error || `Frontend deleteAddress in slice error: ${error}`)
    }
})

export const addressSlice = createSlice({
    name:"address",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            
            .addCase(fetchAllAddresses.fulfilled,(state,action)=>{
                state.isLoading= false
                state.addresses = action.payload
            })
            .addCase(fetchAddressById.fulfilled,(state,action)=>{
                state.isLoading = false
                state.address = action.payload
            })
            .addCase(fetchAddressByUser.fulfilled,(state,action)=>{
                state.isLoading = false
                state.addressesByUser = action.payload
            })
            .addCase(createAddress.fulfilled,(state,action)=>{
                state.isLoading = false
                state.addresses.unshift(action.payload)
            })
            .addCase(updateAddress.fulfilled,(state,action)=>{
                state.isLoading =false
                const index = state.addresses.findIndex(item =>item._id === action.payload._id)
                if(index !== -1) state.addresses[index] = action.payload
            })
            .addCase(deleteAddress.fulfilled,(state,action)=>{
                state.isLoading = false
                state.addresses = state.addresses.filter(item => item._id !== action.payload._id)
            })
            .addMatcher(
                (action)=> action.type.endsWith("/pending"),
                (state,action)=>{
                    state.isLoading= true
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

export default addressSlice.reducer