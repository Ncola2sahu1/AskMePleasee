import React from "react";
import { X, Star } from "lucide-react";

interface Booking {
    id: string;
    package_name: string;
    destination: string;
    travelers: number;
    departure_date: string;
    return_date: string;
    total_price: number;
    booking_status: string;
    payment_status: string;
}

interface Props {
    isOpen: boolean;
    trip: Booking | null;
    onClose: () => void;
    onReview: (trip: Booking) => void;
}

export default function BookingDetailsModal({
    isOpen,
    trip,
    onClose,
    onReview,
}: Props) {
    if (!isOpen || !trip) return null;

    const isCompleted =
        trip.booking_status?.toLowerCase() === "completed";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="relative bg-white rounded-3xl w-[700px] max-w-full p-8 shadow-2xl">

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute right-5 top-5 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                >
                    <X size={20} />
                </button>

                {/* Heading */}
                <h1 className="text-3xl font-bold text-gray-900 pr-10">
                    {trip.package_name}
                </h1>

                <p className="text-gray-500 mt-1">
                    {trip.destination}
                </p>

                {/* Details */}
                <div className="mt-6 space-y-4 text-gray-700">

                    <p>
                        <strong>Destination:</strong>{" "}
                        {trip.destination}
                    </p>

                    <p>
                        <strong>Departure:</strong>{" "}
                        {trip.departure_date}
                    </p>

                    <p>
                        <strong>Return:</strong>{" "}
                        {trip.return_date}
                    </p>

                    <p>
                        <strong>Travelers:</strong>{" "}
                        {trip.travelers}
                    </p>

                    <p>
                        <strong>Payment:</strong>{" "}
                        {trip.payment_status}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        <span
                            className={
                                isCompleted
                                    ? "text-green-600 font-semibold"
                                    : "text-gray-700"
                            }
                        >
                            {trip.booking_status}
                        </span>
                    </p>

                    <p>
                        <strong>Total Price:</strong>{" "}
                        ₹{trip.total_price}
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-8 flex gap-3">

                    <button
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 font-semibold text-gray-700"
                    >
                        Close
                    </button>

                    {isCompleted && (
                        <button
                            onClick={() => onReview(trip)}
                            className="flex-1 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold flex items-center justify-center gap-2"
                        >
                            <Star size={18} />
                            Rate & Review
                        </button>
                    )}

                </div>
            </div>
        </div>
    );
}