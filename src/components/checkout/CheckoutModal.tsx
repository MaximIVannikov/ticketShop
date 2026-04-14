import React, { useState, useEffect, useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { login, setGuestUser, clearError } from '../../store/authSlice';
import { submitOrder } from '../../store/orderSlice';
import { clearCart } from '../../store/cartSlice';
import { resetOrder } from '../../store/orderSlice';
import { formatPrice } from '../../utils/format';
import { type User } from '../../types/index';

type Step = 'choice' | 'login' | 'guest' | 'confirm' | 'success';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector((state) => state.cart.items);
    const event = useAppSelector((state) => state.event.data);
    const user = useAppSelector((state) => state.auth.user);
    const authLoading = useAppSelector((state) => state.auth.loading);
    const authError = useAppSelector((state) => state.auth.error);
    const orderResult = useAppSelector((state) => state.order.result);
    const orderLoading = useAppSelector((state) => state.order.loading);
    const orderError = useAppSelector((state) => state.order.error);

    const currency = event?.currencyIso ?? 'CZK';
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const [step, setStep] = useState<Step>(user ? 'confirm' : 'choice');
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [guestForm, setGuestForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
    });

    const prevUserRef = useRef<User | null>(null);

    useEffect(() => {
        if (
            user &&
            !prevUserRef.current &&
            (step === 'login' || step === 'guest')
        ) {
            setStep('confirm');
        }
        prevUserRef.current = user;
    }, [user]);

    useEffect(() => {
        if (orderResult) {
            setStep('success');
        }
    }, [orderResult]);

    const handleClose = () => {
        setStep(user ? 'confirm' : 'choice');
        setLoginForm({ email: '', password: '' });
        setGuestForm({ firstName: '', lastName: '', email: '' });
        dispatch(clearError());
        if (step === 'success') {
            dispatch(resetOrder());
        }
        onClose();
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(
            login({ email: loginForm.email, password: loginForm.password })
        );
    };

    const handleGuestSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(setGuestUser(guestForm));
    };

    const handlePlaceOrder = async () => {
        if (!event || !user) return;
        dispatch(
            submitOrder({
                eventId: event.eventId,
                tickets: cartItems.map((item) => ({
                    ticketTypeId: item.ticketTypeId,
                    seatId: item.seatId,
                })),
                user,
            })
        ).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                dispatch(clearCart());
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={step !== 'success' ? handleClose : undefined}
            />

            <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                    <h2 className="font-bold text-slate-900 text-lg">
                        {step === 'choice' && 'Dokončit objednávku'}
                        {step === 'login' && 'Přihlásit se'}
                        {step === 'guest' && 'Vyplnit údaje'}
                        {step === 'confirm' && 'Potvrzení objednávky'}
                        {step === 'success' && 'Objednávka odeslána!'}
                    </h2>
                    {step !== 'success' && (
                        <button
                            onClick={handleClose}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    )}
                </div>

                <div className="px-6 py-5">
                    {step === 'choice' && (
                        <div className="space-y-4">
                            <div className="bg-slate-50 rounded-xl p-4">
                                <p className="text-sm text-slate-500 mb-2">
                                    Souhrn objednávky
                                </p>
                                {cartItems.map((item) => (
                                    <div
                                        key={item.seatId}
                                        className="flex justify-between text-sm py-0.5"
                                    >
                                        <span className="text-slate-700">
                                            {item.ticketTypeName} — řada{' '}
                                            {item.seatRow}, místo{' '}
                                            {item.seatPlace}
                                        </span>
                                        <span className="font-medium text-slate-900">
                                            {formatPrice(item.price, currency)}
                                        </span>
                                    </div>
                                ))}
                                <div className="border-t border-slate-200 mt-3 pt-3 flex justify-between font-bold">
                                    <span>Celkem</span>
                                    <span className="text-rose-600">
                                        {formatPrice(total, currency)}
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm text-slate-600 text-center">
                                Jak chcete pokračovat?
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => {
                                        dispatch(clearError());
                                        setStep('login');
                                    }}
                                    className="flex flex-col items-center gap-2 p-4 border-2 border-slate-200 hover:border-rose-400 rounded-xl transition-colors group"
                                >
                                    <div className="w-10 h-10 bg-rose-50 group-hover:bg-rose-100 rounded-full flex items-center justify-center transition-colors">
                                        <svg
                                            className="w-5 h-5 text-rose-600"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-slate-700">
                                        Přihlásit se
                                    </span>
                                </button>

                                <button
                                    onClick={() => {
                                        dispatch(clearError());
                                        setStep('guest');
                                    }}
                                    className="flex flex-col items-center gap-2 p-4 border-2 border-slate-200 hover:border-rose-400 rounded-xl transition-colors group"
                                >
                                    <div className="w-10 h-10 bg-rose-50 group-hover:bg-rose-100 rounded-full flex items-center justify-center transition-colors">
                                        <svg
                                            className="w-5 h-5 text-rose-600"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-slate-700">
                                        Jako host
                                    </span>
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 'login' && (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    E-mail
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={loginForm.email}
                                    onChange={(e) =>
                                        setLoginForm({
                                            ...loginForm,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-shadow"
                                    placeholder="vas@email.cz"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Heslo
                                </label>
                                <input
                                    type="password"
                                    required
                                    value={loginForm.password}
                                    onChange={(e) =>
                                        setLoginForm({
                                            ...loginForm,
                                            password: e.target.value,
                                        })
                                    }
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-shadow"
                                    placeholder="••••••••"
                                />
                            </div>

                            {authError && (
                                <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                                    {authError}
                                </p>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep('choice')}
                                    className="flex-1 border border-slate-200 text-slate-700 font-medium py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                                >
                                    Zpět
                                </button>
                                <button
                                    type="submit"
                                    disabled={authLoading}
                                    className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                                >
                                    {authLoading
                                        ? 'Přihlašování…'
                                        : 'Přihlásit se'}
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 'guest' && (
                        <form
                            onSubmit={handleGuestSubmit}
                            className="space-y-4"
                        >
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Jméno
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={guestForm.firstName}
                                        onChange={(e) =>
                                            setGuestForm({
                                                ...guestForm,
                                                firstName: e.target.value,
                                            })
                                        }
                                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                                        placeholder="Jan"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Příjmení
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={guestForm.lastName}
                                        onChange={(e) =>
                                            setGuestForm({
                                                ...guestForm,
                                                lastName: e.target.value,
                                            })
                                        }
                                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                                        placeholder="Novák"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    E-mail
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={guestForm.email}
                                    onChange={(e) =>
                                        setGuestForm({
                                            ...guestForm,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                                    placeholder="vas@email.cz"
                                />
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep('choice')}
                                    className="flex-1 border border-slate-200 text-slate-700 font-medium py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                                >
                                    Zpět
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                                >
                                    Pokračovat
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 'confirm' && user && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                                <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                                    {user.firstName[0]}
                                    {user.lastName[0]}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900">
                                        {user.firstName} {user.lastName}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4">
                                {cartItems.map((item) => (
                                    <div
                                        key={item.seatId}
                                        className="flex justify-between text-sm py-0.5"
                                    >
                                        <span className="text-slate-700">
                                            {item.ticketTypeName} — ř.
                                            {item.seatRow}, m.{item.seatPlace}
                                        </span>
                                        <span className="font-medium">
                                            {formatPrice(item.price, currency)}
                                        </span>
                                    </div>
                                ))}
                                <div className="border-t border-slate-200 mt-3 pt-3 flex justify-between font-bold">
                                    <span>Celkem</span>
                                    <span className="text-rose-600">
                                        {formatPrice(total, currency)}
                                    </span>
                                </div>
                            </div>

                            {orderError && (
                                <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                                    {orderError}
                                </p>
                            )}

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setStep('choice')}
                                    className="flex-1 border border-slate-200 text-slate-700 font-medium py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                                >
                                    Zpět
                                </button>
                                <button
                                    onClick={handlePlaceOrder}
                                    disabled={orderLoading}
                                    className="flex-1 bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                                >
                                    {orderLoading
                                        ? 'Odesílám…'
                                        : 'Potvrdit a zaplatit'}
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 'success' && orderResult && (
                        <div className="text-center py-4">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-8 h-8 text-emerald-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.5}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-1">
                                Hotovo!
                            </h3>
                            <p className="text-slate-600 text-sm mb-4">
                                {orderResult.message}
                            </p>

                            <div className="bg-slate-50 rounded-xl p-4 text-left mb-5">
                                <p className="text-xs text-slate-500 mb-1">
                                    Číslo objednávky
                                </p>
                                <p className="font-mono text-xs text-slate-700 break-all">
                                    {orderResult.orderId}
                                </p>
                                <div className="border-t border-slate-200 mt-3 pt-3 flex justify-between">
                                    <span className="text-sm text-slate-600">
                                        Celková částka
                                    </span>
                                    <span className="font-bold text-emerald-700">
                                        {formatPrice(
                                            orderResult.totalAmount,
                                            currency
                                        )}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleClose}
                                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                            >
                                Zavřít
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CheckoutModal;
