import axios from 'axios';
import type {
    Event,
    EventTicketsResponse,
    LoginResponse,
    OrderRequest,
    OrderResponse,
} from '../types';

const BASE_URL = 'https://nfctron-frontend-seating-case-study-2024.vercel.app';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchEvent = async (): Promise<Event> => {
    const response = await api.get<Event>('/event');
    return response.data;
};

export const fetchEventTickets = async (
    eventId: string
): Promise<EventTicketsResponse> => {
    const response = await api.get<EventTicketsResponse>(
        `/event-tickets?eventId=${eventId}`
    );
    return response.data;
};

export const loginUser = async (
    email: string,
    password: string
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/login', {
        email,
        password,
    });
    return response.data;
};

export const createOrder = async (
    orderData: OrderRequest
): Promise<OrderResponse> => {
    const response = await api.post<OrderResponse>('/order', orderData);
    return response.data;
};

export default api;
