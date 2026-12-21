import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import userApi from "../../api/userAxios";
import type { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse } from "../../types/auth.types";

console.log("userApi: ", userApi)
export const registerUser = createAsyncThunk<
    RegisterResponse,
    RegisterRequest,
    { rejectValue: string }
>("auth/registerUser", async (formData, { rejectWithValue }) => {
    try {
        const response = await userApi.post<RegisterResponse>(
            "/register",
            formData,
        );
        // console.log("response: ", response)
        // console.log("response.data: ", response.data)
        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            // console.log("rejected response obj from api: ", error.response)
            return rejectWithValue(
                error.response?.data?.message || "Registration failed",
            );
        }

        return rejectWithValue("Registration failed");
    }
});


export const loginUser = createAsyncThunk<
    LoginResponse,
    LoginRequest,
    { rejectValue: string}
>("auth/loginUser", async(FormData, {rejectWithValue})=>{
    try {
        const response = await userApi.post<LoginResponse>(
            "/login",
            FormData,
        );

        // console.log("response: ", response)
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

interface LogoutResponse {
    message: string;
}

export const logoutUser = createAsyncThunk<
    LogoutResponse,
    void,
    { rejectValue: string }
>("auth/logoutUser", async (_, { rejectWithValue }) => {
    try {
        const response = await userApi.post("/logout");
        console.log("response data after logout:", response.data)
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return rejectWithValue(
                error.response?.data?.message || "Logout failed",
            );
        }

        return rejectWithValue("Logout failed");
    }
});

interface AuthState {
    userData: object | null;
}

const initialState: AuthState = {
    userData: null
};


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                // state.loading = true;
                // state.error = null;
                // state.success = false;
                console.log(state)
            })

            .addCase(registerUser.fulfilled, (state, action) => {
                // state.loading = false;
                // state.success = true;
                console.log(state)
                console.log("action payload:", action.payload)
                state.userData=action.payload.userData
            })

            .addCase(registerUser.rejected, (state, action) => {
                // console.log("rejected case run.", "state:", state, ".action:", action)
                // console.log(".action:", action)
                // state.loading = false;
                // state.error = action.payload ?? "Registration failed";
                console.log(state, action)

            })


            .addCase(loginUser.fulfilled, (state, action)=>{
                state.userData=action.payload.userData
            })


            // ...loginUser cases
            .addCase(logoutUser.pending, (state) => {
                // state.loading = true;
                // state.error = null;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                // state.loading = false;
                state.userData = null;
                // state.isAuthenticated = false;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                // state.loading = false;
                // state.error = action.payload ?? "Logout failed";
                // still clear local session
                state.userData = null;
                // state.isAuthenticated = false;
            });
    },
});

export default authSlice.reducer;
