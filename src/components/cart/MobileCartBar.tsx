import React from 'react';
import { useAppSelector } from '../../hooks/redux';
import { formatPrice } from '../../utils/format';

interface MobileCartBarProps {
    onCheckout: () => void;
}

const MobileCartBar: React.FC<MobileCartBarProps> = ({ onCheckout }) => {
    const items = useAppSelector((state) => state.cart.items);
    const event = useAppSelector((state) => state.event.data);
    const currency = event?.currencyIso ?? 'CZK';
    const total = items.reduce((sum, item) => sum + item.price, 0);

    if (items.length === 0) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/95 backdrop-blur border-t border-slate-100 shadow-lg lg:hidden">
            <div className="flex items-center gap-3 max-w-2xl mx-auto">
                <div className="flex-1">
                    <p className="text-xs text-slate-500">
                        {items.length}{' '}
                        {items.length === 1
                            ? 'vstupenka'
                            : items.length < 5
                              ? 'vstupenky'
                              : 'vstupenek'}
                    </p>
                    <p className="font-bold text-slate-900">
                        {formatPrice(total, currency)}
                    </p>
                </div>
                <button
                    onClick={onCheckout}
                    className="bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors text-sm shadow-sm"
                >
                    Koupit vstupenky
                </button>
            </div>
        </div>
    );
};

export default MobileCartBar;
