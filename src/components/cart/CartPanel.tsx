import React from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { removeSeat } from '../../store/cartSlice';
import { formatPrice } from '../../utils/format';

interface CartPanelProps {
    onCheckout: () => void;
}

const CartPanel: React.FC<CartPanelProps> = ({ onCheckout }) => {
    const dispatch = useAppDispatch();
    const items = useAppSelector((state) => state.cart.items);
    const event = useAppSelector((state) => state.event.data);
    const currency = event?.currencyIso ?? 'CZK';

    const total = items.reduce((sum, item) => sum + item.price, 0);

    if (items.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg
                        className="w-6 h-6 text-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                </div>
                <p className="text-slate-500 text-sm font-medium">
                    Košík je prázdný
                </p>
                <p className="text-slate-400 text-xs mt-1">
                    Vyberte sedadla v mapě níže
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h2 className="font-bold text-slate-900">Košík</h2>
                    <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-0.5 rounded-full">
                        {items.length}
                    </span>
                </div>
                <span className="text-sm text-slate-500">
                    {items.length}{' '}
                    {items.length === 1
                        ? 'vstupenka'
                        : items.length < 5
                          ? 'vstupenky'
                          : 'vstupenek'}
                </span>
            </div>

            <ul className="divide-y divide-slate-50 max-h-64 overflow-y-auto scrollbar-thin">
                {items.map((item) => (
                    <li
                        key={item.seatId}
                        className="flex items-center gap-3 px-5 py-3"
                    >
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800 truncate">
                                {item.ticketTypeName}
                            </p>
                            <p className="text-xs text-slate-500">
                                Řada {item.seatRow}, místo {item.seatPlace}
                            </p>
                        </div>
                        <span className="text-sm font-semibold text-slate-800 whitespace-nowrap">
                            {formatPrice(item.price, currency)}
                        </span>
                        <button
                            onClick={() => dispatch(removeSeat(item.seatId))}
                            className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                            title="Odebrat ze košíku"
                        >
                            <svg
                                className="w-3.5 h-3.5"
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
                    </li>
                ))}
            </ul>

            <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-slate-600 font-medium">
                        Celkem
                    </span>
                    <span className="text-xl font-bold text-slate-900">
                        {formatPrice(total, currency)}
                    </span>
                </div>
                <button
                    onClick={onCheckout}
                    className="w-full bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm shadow-sm"
                >
                    Koupit vstupenky
                </button>
            </div>
        </div>
    );
};

export default CartPanel;
