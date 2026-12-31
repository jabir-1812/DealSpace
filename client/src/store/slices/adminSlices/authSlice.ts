import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import adminApi from "../../../api/adminAxios";


export const loginAdmin = createAsyncThunk("adminAuth/loginAdmin", async(formData, {rejectWithValue})=>{
    try {
        const response = await adminApi.post("/login", formData);
        console.log("response: ", response)
        console.log("response.data: ", response.data)
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            // console.log("rejected response obj from api: ", error.response)
            return rejectWithValue(
                error.response?.data?.message || "Login failed",
            );
        }

        return rejectWithValue("Login failed");
    }
})


interface AuthState {
    adminData: {email: string} | null;
}

const initialState: AuthState = {
    adminData: null
}

const authSlice = createSlice({
    name: "adminAuth",
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder
            //admin login
            .addCase(loginAdmin.fulfilled, (state, action)=>{
                state.adminData=action.payload.adminData
            })
    }
})


export default authSlice.reducer;