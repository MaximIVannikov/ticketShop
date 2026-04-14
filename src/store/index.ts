import { configureStore } from '@reduxjs/toolkit';
import eventReducer from './eventSlice';
import cartReducer from './cartSlice';
import authReducer from './authSlice';
import orderReducer from './orderSlice';

export const store = configureStore({
    reducer: {
        event: eventReducer,
        cart: cartReducer,
        auth: authReducer,
        order: orderReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
