import { X, Star, MapPin, Clock, Hotel, Wallet } from "lucide-react";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    trip: any;
    onBook: () => void;
}

export default function TripDetailsModal({
    isOpen,
    onClose,
    trip,
    onBook,
}: Props) {
    if (!isOpen || !trip) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-center items-center p-6">

            <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl">

                {/* Header */}

                <div className="relative">

                    <img
                        src={trip.image}
                        className="w-full h-80 object-cover"
                    />

                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 bg-white rounded-full p-2 shadow-lg"
                    >
                        <X />
                    </button>

                    <div className="absolute bottom-6 left-8 text-white">

                        <h1 className="text-5xl font-bold">

                            {trip.title}

                        </h1>

                        <div className="flex items-center gap-2 mt-3">

                            <Star
                                fill="currentColor"
                                className="text-yellow-400"
                            />

                            {trip.rating}

                        </div>

                    </div>

                </div>

                <div className="p-8">

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="space-y-5">

                            <div className="rounded-2xl bg-slate-50 p-5">

                                <h3 className="font-bold text-lg mb-4">

                                    Trip Information

                                </h3>

                                <div className="space-y-4">

                                    <div className="flex items-center gap-3">

                                        <Clock className="text-sky-600" />

                                        <span>{trip.duration}</span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <MapPin className="text-sky-600" />

                                        <span>{trip.distance}</span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        🚆

                                        <span>{trip.transport}</span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <Hotel className="text-sky-600" />

                                        <span>{trip.hotel}</span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        🌤

                                        <span>{trip.weather}</span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        💰

                                        <span className="font-bold">

                                            ₹{trip.totalCost}

                                        </span>

                                    </div>

                                </div>

                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5">

                                <h3 className="font-bold mb-4">

                                    AI Recommendation

                                </h3>

                                <p className="text-slate-600 leading-7">

                                    This package is best suited for travellers looking for a balanced experience with comfortable transport, quality stay and optimized budget planning.

                                </p>

                            </div>

                        </div>

                        <div>

                            <div className="rounded-2xl bg-slate-50 p-5">

                                <h3 className="font-bold text-lg mb-4">

                                    Day Wise Itinerary

                                </h3>

                                <div className="space-y-5">

                                    {trip.itinerary?.map((day: any, index: number) => (

                                        <div key={index} className="relative pl-10">

                                            {/* Timeline Line */}
                                            {index !== trip.itinerary.length - 1 && (
                                                <div className="absolute left-4 top-8 h-full w-0.5 bg-sky-200"></div>
                                            )}

                                            {/* Timeline Dot */}
                                            <div className="absolute left-0 top-1 h-8 w-8 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold shadow-md">
                                                {index + 1}
                                            </div>

                                            {/* Card */}
                                            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 hover:shadow-md transition">

                                                <h3 className="font-bold text-lg text-slate-800">
                                                    Day {index + 1}
                                                </h3>

                                                <div className="mt-3 flex items-start gap-3">

                                                    <span className="text-xl">📍</span>

                                                    <p className="text-slate-600 leading-7">
                                                        {day}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                            <button

                                onClick={onBook}

                                className="mt-6 w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-2xl font-bold text-lg"

                            >

                                Book This Trip

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}