import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import userApi from "../../api/userAxios";
import type { RegisterRequest, RegisterResponse } from "../../types/auth.types";

console.log("userApi: ", userApi)
export const registerUser = createAsyncThunk<
    RegisterResponse,
    RegisterRequest,
    { rejectValue: string }
>("auth/registerUser", async (userData, { rejectWithValue }) => {
    try {
        const response = await userApi.post<RegisterResponse>(
            "/register",
            userData,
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
                state.userData=action.payload.user
            })

            .addCase(registerUser.rejected, (state, action) => {
                // console.log("rejected case run.", "state:", state, ".action:", action)
                // console.log(".action:", action)
                // state.loading = false;
                // state.error = action.payload ?? "Registration failed";
                console.log(state, action)

            });
    },
});

export default authSlice.reducer;
