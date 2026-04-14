import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../types';

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        toggleSeat(state, action: PayloadAction<CartItem>) {
            const existing = state.items.findIndex(
                (item) => item.seatId === action.payload.seatId
            );
            if (existing !== -1) {
                state.items.splice(existing, 1);
            } else {
                state.items.push(action.payload);
            }
        },
        removeSeat(state, action: PayloadAction<string>) {
            state.items = state.items.filter(
                (item) => item.seatId !== action.payload
            );
        },
        clearCart(state) {
            state.items = [];
        },
    },
});

export const { toggleSeat, removeSeat, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
