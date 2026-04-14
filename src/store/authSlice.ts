import {
    createSlice,
    createAsyncThunk,
    type PayloadAction,
} from '@reduxjs/toolkit';
import { loginUser } from '../services/api';
import type { User } from '../types';

export const login = createAsyncThunk(
    'auth/login',
    async ({ email, password }: { email: string; password: string }) => {
        const response = await loginUser(email, password);
        return response.user;
    }
);

interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setGuestUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
            state.error = null;
        },

        logout(state) {
            state.user = null;
            state.error = null;
        },
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message ??
                    'Přihlášení se nezdařilo. Zkuste to znovu.';
            });
    },
});

export const { setGuestUser, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
