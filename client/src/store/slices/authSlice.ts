import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import api from "../../services/api";
import type { RegisterRequest, RegisterResponse } from "../../types/auth.types";

interface AuthState {
    loading: boolean;
    error: string | null;
    success: boolean;
}

const initialState: AuthState = {
    loading: false,
    error: null,
    success: false,
};

export const registerUser = createAsyncThunk<
    RegisterResponse,
    RegisterRequest,
    { rejectValue: string }
>("auth/registerUser", async (userData, { rejectWithValue }) => {
    try {
        const response = await api.post<RegisterResponse>(
            "/users/register",
            userData,
        );

        return response.data;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return rejectWithValue(
                error.response?.data?.message || "Registration failed",
            );
        }

        return rejectWithValue("Registration failed");
    }
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })

            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })

            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? "Registration failed";
            });
    },
});

export default authSlice.reducer;
