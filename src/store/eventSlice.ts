import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEvent, fetchEventTickets } from '../services/api';
import type { Event, TicketType, SeatRow } from '../types';

export const loadEvent = createAsyncThunk('event/loadEvent', async () => {
    const event = await fetchEvent();
    return event;
});

export const loadEventTickets = createAsyncThunk(
    'event/loadEventTickets',
    async (eventId: string) => {
        const tickets = await fetchEventTickets(eventId);
        return tickets;
    }
);

interface EventState {
    data: Event | null;
    ticketTypes: TicketType[];
    seatRows: SeatRow[];
    loading: boolean;
    ticketsLoading: boolean;
    error: string | null;
}

const initialState: EventState = {
    data: null,
    ticketTypes: [],
    seatRows: [],
    loading: false,
    ticketsLoading: false,
    error: null,
};

const eventSlice = createSlice({
    name: 'event',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadEvent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loadEvent.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(loadEvent.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message ?? 'Nepodařilo se načíst akci.';
            });

        builder
            .addCase(loadEventTickets.pending, (state) => {
                state.ticketsLoading = true;
                state.error = null;
            })
            .addCase(loadEventTickets.fulfilled, (state, action) => {
                state.ticketsLoading = false;
                state.ticketTypes = action.payload.ticketTypes;
                state.seatRows = action.payload.seatRows
                    .slice()
                    .sort((a, b) => a.seatRow - b.seatRow)
                    .map((row) => ({
                        ...row,
                        seats: row.seats
                            .slice()
                            .sort((a, b) => a.place - b.place),
                    }));
            })
            .addCase(loadEventTickets.rejected, (state, action) => {
                state.ticketsLoading = false;
                state.error =
                    action.error.message ??
                    'Nepodařilo se načíst místa sezení.';
            });
    },
});

export default eventSlice.reducer;
