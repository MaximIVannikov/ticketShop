import React from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { logout } from '../../store/authSlice';

const Header: React.FC = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const cartCount = useAppSelector((state) => state.cart.items.length);

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center">
                        <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                            />
                        </svg>
                    </div>
                    <span className="font-bold text-slate-900 text-lg tracking-tight">
                        Ticket Shop
                    </span>
                    <span className="text-slate-400 text-sm hidden sm:inline">
                        / Vstupenky
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    {cartCount > 0 && (
                        <div className="flex items-center gap-1.5 bg-rose-50 text-rose-700 px-3 py-1.5 rounded-full text-sm font-medium">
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
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                            </svg>
                            {cartCount}
                        </div>
                    )}

                    {user ? (
                        <div className="flex items-center gap-2">
                            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
                                <div className="w-7 h-7 bg-rose-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                    {user.firstName[0]}
                                    {user.lastName[0]}
                                </div>
                                <span>
                                    {user.firstName} {user.lastName}
                                </span>
                            </div>
                            <button
                                onClick={() => dispatch(logout())}
                                className="text-sm text-slate-500 hover:text-slate-900 transition-colors px-2 py-1 rounded hover:bg-slate-100"
                            >
                                Odhlásit
                            </button>
                        </div>
                    ) : (
                        <div className="text-xs text-slate-400">
                            Nepřihlášen
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
