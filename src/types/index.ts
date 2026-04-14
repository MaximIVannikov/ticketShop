export interface Event {
    eventId: string;
    namePub: string;
    description: string;
    currencyIso: string;
    dateFrom: string;
    dateTo: string;
    headerImageUrl: string;
    place: string;
}

export interface TicketType {
    id: string;
    name: string;
    price: number;
}

export interface Seat {
    seatId: string;
    place: number;
    ticketTypeId: string;
}

export interface SeatRow {
    seatRow: number;
    seats: Seat[];
}

export interface EventTicketsResponse {
    ticketTypes: TicketType[];
    seatRows: SeatRow[];
}

export interface User {
    firstName: string;
    lastName: string;
    email: string;
}

export interface LoginResponse {
    message: string;
    user: User;
}

export interface OrderRequest {
    eventId: string;
    tickets: Array<{
        ticketTypeId: string;
        seatId: string;
    }>;
    user: User;
}

export interface OrderResponse {
    message: string;
    orderId: string;
    tickets: unknown[];
    user: User;
    totalAmount: number;
}

export interface CartItem {
    seatId: string;
    seatRow: number;
    seatPlace: number;
    ticketTypeId: string;
    ticketTypeName: string;
    price: number;
}

export type CheckoutStep = 'cart' | 'auth' | 'confirm' | 'success';

export interface AppState {
    event: {
        data: Event | null;
        loading: boolean;
        error: string | null;
    };
    tickets: {
        ticketTypes: TicketType[];
        seatRows: SeatRow[];
        loading: boolean;
        error: string | null;
    };
    cart: {
        items: CartItem[];
    };
    auth: {
        user: User | null;
        loading: boolean;
        error: string | null;
    };
    order: {
        result: OrderResponse | null;
        loading: boolean;
        error: string | null;
    };
}
