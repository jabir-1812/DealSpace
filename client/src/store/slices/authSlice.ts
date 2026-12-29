import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import userApi from "../../api/userAxios";
import type { RegisterRequest, RegisterResponse, LoginRequest, LoginResponse, VerifyEmailOtpRequest, ResendEmailOtpRequest, ResendEmailOtpResponse } from "../../types/auth.types";

// console.log("userApi: ", userApi)





export const requestRegistrationOtp = createAsyncThunk<
    RegisterResponse,
    RegisterRequest,
    { rejectValue: string }
>("auth/requestRegistrationOtp", async (formData, { rejectWithValue }) => {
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





export const resendRegistrationOtp = createAsyncThunk<
   ResendEmailOtpResponse,
   ResendEmailOtpRequest,
   {rejectValue: string}
>("auth/resendEmailOtpRequest", async (userEmail, {rejectWithValue}) =>{
    try {
        const response = await userApi.post<RegisterResponse>(
            "/verify-email/resend-otp",
            {email: userEmail},
        );
        // console.log("response: ", response)
        // console.log("response.data: ", response.data)
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            // console.log("rejected response obj from api: ", error.response)
            return rejectWithValue(
                error.response?.data?.message || "Resend OTP failed",
            );
        }

        return rejectWithValue("Resend OTP failed");
    }
})





export const verifyRegistrationOtp = createAsyncThunk("auth/verifyRegistrationOtp", async ({formData, userEmail}, {rejectWithValue})=>{
    try {
        const response = await userApi.post("/register/verify-email", {...formData, email:userEmail});
        // console.log("response: ", response)
        // console.log("response.data: ", response.data)
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            // console.log("rejected response obj from api: ", error.response)
            return rejectWithValue(
                error.response?.data?.message || "OTP submission is failed",
            );
        }

        return rejectWithValue("OTP submission is failed");
    }
})




export const googleLogin = createAsyncThunk("auth/googleLogin", async (googleIdToken, {rejectWithValue})=>{
    try {
        const response = await userApi.post("/google-login", {googleIdToken})
        // console.log("response: ", response)
        // console.log("response.data: ", response.data)
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
                // console.log("rejected response obj from api: ", error.response)
                return rejectWithValue(
                    error.response?.data?.message || "Google Login is failed",
                );
            }

            return rejectWithValue("Google Login is failed");
        }
    })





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
    userEmail?: string | null;
}

const initialState: AuthState = {
    userData: null,
    userEmail: null
};


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(requestRegistrationOtp.pending, (state) => {
                // state.loading = true;
                // state.error = null;
                // state.success = false;
                console.log(state)
            })

            .addCase(requestRegistrationOtp.fulfilled, (state, action) => {
                // state.loading = false;
                // state.success = true;
                console.log(state)
                console.log("action payload:", action.payload)
                state.userEmail=action.payload.userEmail
            })

            .addCase(requestRegistrationOtp.rejected, (state, action) => {
                // console.log("rejected case run.", "state:", state, ".action:", action)
                // console.log(".action:", action)
                // state.loading = false;
                // state.error = action.payload ?? "Registration failed";
                console.log(state, action)

            })



            .addCase(resendRegistrationOtp.fulfilled, (state, action)=>{
                console.log(state)
                console.log("action payload:", action.payload)
                state.userEmail=action.payload.userEmail
            })


            .addCase(verifyRegistrationOtp.fulfilled, (state, action)=>{
                console.log(state)
                console.log("verfiyRegstrtnOTP/action payload:", action.payload)
                state.userData=action.payload.userData
            })


            .addCase(googleLogin.fulfilled,(state, action)=>{
                state.userData=action.payload.userData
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
