import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createOrder } from '../services/api';
import type { OrderRequest, OrderResponse } from '../types';

export const submitOrder = createAsyncThunk(
    'order/submitOrder',
    async (orderData: OrderRequest) => {
        const response = await createOrder(orderData);
        return response;
    }
);

interface OrderState {
    result: OrderResponse | null;
    loading: boolean;
    error: string | null;
}

const initialState: OrderState = {
    result: null,
    loading: false,
    error: null,
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        resetOrder(state) {
            state.result = null;
            state.error = null;
            state.loading = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitOrder.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(submitOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.result = action.payload;
            })
            .addCase(submitOrder.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message ??
                    'Nepodařilo se vytvořit objednávku. Zkuste to znovu.';
            });
    },
});

export const { resetOrder } = orderSlice.actions;
export default orderSlice.reducer;
