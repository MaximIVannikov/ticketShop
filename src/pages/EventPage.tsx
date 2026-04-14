import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loadEvent, loadEventTickets } from '../store/eventSlice';
import EventDetail from '../components/event/EventDetail';
import SeatMap from '../components/seating/SeatMap';
import CartPanel from '../components/cart/CartPanel';
import MobileCartBar from '../components/cart/MobileCartBar';
import CheckoutModal from '../components/checkout/CheckoutModal';

const EventPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const event = useAppSelector((state) => state.event.data);
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    useEffect(() => {
        dispatch(loadEvent());
    }, [dispatch]);

    useEffect(() => {
        if (event?.eventId) {
            dispatch(loadEventTickets(event.eventId));
        }
    }, [dispatch, event?.eventId]);

    return (
        <>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
                <div className="lg:grid lg:grid-cols-3 lg:gap-10">
                    <div className="lg:col-span-2">
                        <EventDetail />
                        <SeatMap />
                    </div>

                    <div className="hidden lg:block lg:col-span-1">
                        <div className="sticky top-24">
                            <CartPanel
                                onCheckout={() => setCheckoutOpen(true)}
                            />
                        </div>
                    </div>
                </div>
            </main>

            <MobileCartBar onCheckout={() => setCheckoutOpen(true)} />

            <CheckoutModal
                isOpen={checkoutOpen}
                onClose={() => setCheckoutOpen(false)}
            />
        </>
    );
};

export default EventPage;
