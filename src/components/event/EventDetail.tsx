import React from 'react';
import { useAppSelector } from '../../hooks/redux';
import { formatDate } from '../../utils/format';

const EventDetail: React.FC = () => {
    const {
        data: event,
        loading,
        error,
    } = useAppSelector((state) => state.event);

    if (loading) {
        return (
            <div className="animate-pulse">
                <div className="h-72 sm:h-96 bg-slate-200 rounded-2xl mb-6" />
                <div className="h-8 bg-slate-200 rounded w-2/3 mb-3" />
                <div className="h-4 bg-slate-200 rounded w-full mb-2" />
                <div className="h-4 bg-slate-200 rounded w-5/6" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
                <p className="font-medium">Chyba při načítání akce</p>
                <p className="text-sm mt-1">{error}</p>
            </div>
        );
    }

    if (!event) return null;

    return (
        <div className="mb-8">
            {event.headerImageUrl && (
                <div className="relative h-56 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-6 bg-slate-100">
                    <img
                        src={event.headerImageUrl}
                        alt={event.namePub}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                                'none';
                        }}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                        <h1 className="text-white text-2xl sm:text-4xl font-bold drop-shadow-md">
                            {event.namePub}
                        </h1>
                    </div>
                </div>
            )}

            <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center shrink-0">
                        <svg
                            className="w-4 h-4 text-rose-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                    <div>
                        <div className="font-medium text-slate-800">
                            {formatDate(event.dateFrom)}
                        </div>
                        {event.dateTo && (
                            <div className="text-xs text-slate-500">
                                — {formatDate(event.dateTo)}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center shrink-0">
                        <svg
                            className="w-4 h-4 text-rose-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                    </div>
                    <span className="font-medium text-slate-800">
                        {event.place}
                    </span>
                </div>
            </div>

            {event.description && (
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {event.description}
                </p>
            )}
        </div>
    );
};

export default EventDetail;
