import React from 'react';
import { useAppSelector, useAppDispatch } from '../../hooks/redux';
import { toggleSeat } from '../../store/cartSlice';
import { formatPrice } from '../../utils/format';
import type { Seat } from '../../types';

const TICKET_COLORS: Record<string, string> = {
    0: 'bg-sky-500 hover:bg-sky-600 border-sky-600',
    1: 'bg-violet-500 hover:bg-violet-600 border-violet-600',
    2: 'bg-emerald-500 hover:bg-emerald-600 border-emerald-600',
    3: 'bg-amber-500 hover:bg-amber-600 border-amber-600',
    4: 'bg-pink-500 hover:bg-pink-600 border-pink-600',
};

const TICKET_COLORS_SELECTED =
    'bg-rose-600 hover:bg-rose-700 border-rose-700 ring-2 ring-rose-300';

const getTicketColor = (index: number, selected: boolean): string => {
    if (selected) return TICKET_COLORS_SELECTED;
    return TICKET_COLORS[index % Object.keys(TICKET_COLORS).length];
};

const SeatMap: React.FC = () => {
    const dispatch = useAppDispatch();
    const { seatRows, ticketTypes, ticketsLoading, error } = useAppSelector(
        (state) => state.event
    );
    const cartItems = useAppSelector((state) => state.cart.items);
    const event = useAppSelector((state) => state.event.data);
    const currency = event?.currencyIso ?? 'CZK';

    const cartSeatIds = new Set(cartItems.map((item) => item.seatId));

    const ticketTypeIndexMap = new Map(ticketTypes.map((tt, i) => [tt.id, i]));

    const handleSeatClick = (seat: Seat, rowNumber: number) => {
        const ticketType = ticketTypes.find(
            (tt) => tt.id === seat.ticketTypeId
        );
        if (!ticketType) return;

        dispatch(
            toggleSeat({
                seatId: seat.seatId,
                seatRow: rowNumber,
                seatPlace: seat.place,
                ticketTypeId: seat.ticketTypeId,
                ticketTypeName: ticketType.name,
                price: ticketType.price,
            })
        );
    };

    if (ticketsLoading) {
        return (
            <div className="space-y-3 mt-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex gap-2 animate-pulse">
                        <div className="w-10 h-8 bg-slate-200 rounded" />
                        {[...Array(8)].map((_, j) => (
                            <div
                                key={j}
                                className="w-8 h-8 bg-slate-200 rounded-lg"
                            />
                        ))}
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-700 text-sm mt-4">
                <p className="font-medium">Chyba při načítání míst</p>
                <p className="mt-1">{error}</p>
            </div>
        );
    }

    if (seatRows.length === 0) return null;

    return (
        <div className="mt-8">
            <h2 className="text-lg font-bold text-slate-900 mb-1">
                Mapa sedadel
            </h2>
            <p className="text-sm text-slate-500 mb-4">
                Kliknutím na sedadlo ho přidáte / odeberete z košíku.
            </p>

            <div className="flex flex-wrap gap-3 mb-5">
                {ticketTypes.map((tt, i) => (
                    <div
                        key={tt.id}
                        className="flex items-center gap-1.5 text-xs text-slate-600"
                    >
                        <div
                            className={`w-4 h-4 rounded ${TICKET_COLORS[i % Object.keys(TICKET_COLORS).length].split(' ')[0]} shrink-0`}
                        />
                        <span>
                            {tt.name} — {formatPrice(tt.price, currency)}
                        </span>
                    </div>
                ))}
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <div className="w-4 h-4 rounded bg-rose-600 ring-2 ring-rose-300 shrink-0" />
                    <span>Vybráno</span>
                </div>
            </div>

            <div className="flex justify-center mb-6">
                <div className="px-10 py-2 bg-slate-200 text-slate-500 text-xs font-semibold uppercase tracking-widest rounded-full">
                    Pódium
                </div>
            </div>

            <div className="overflow-x-auto scrollbar-thin pb-2">
                <div className="inline-flex flex-col gap-1.5 min-w-max">
                    {seatRows.map((row) => (
                        <div
                            key={row.seatRow}
                            className="flex items-center gap-1.5"
                        >
                            <div className="w-8 text-xs font-semibold text-slate-400 text-right shrink-0">
                                {row.seatRow}
                            </div>

                            <div className="flex gap-1.5">
                                {row.seats.map((seat) => {
                                    const selected = cartSeatIds.has(
                                        seat.seatId
                                    );
                                    const ttIndex =
                                        ticketTypeIndexMap.get(
                                            seat.ticketTypeId
                                        ) ?? 0;
                                    const colorClass = getTicketColor(
                                        ttIndex,
                                        selected
                                    );
                                    const ticketType = ticketTypes.find(
                                        (tt) => tt.id === seat.ticketTypeId
                                    );

                                    return (
                                        <button
                                            key={seat.seatId}
                                            title={`Řada ${row.seatRow}, místo ${seat.place}${ticketType ? ` — ${ticketType.name} (${formatPrice(ticketType.price, currency)})` : ''}`}
                                            onClick={() =>
                                                handleSeatClick(
                                                    seat,
                                                    row.seatRow
                                                )
                                            }
                                            className={`
                                                w-8 h-8 rounded-lg border text-white text-[10px] font-bold
                                                transition-all duration-150 active:scale-90
                                                ${colorClass}
                                            `}
                                        >
                                            {seat.place}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SeatMap;
