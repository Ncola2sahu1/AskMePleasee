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
    if (!isOpen || !trip) {
        return null;
    }

    // Normalize the status so values like:
    // "Completed", "completed ", "COMPLETED"
    // are all treated as completed.
    const status = String(trip.booking_status || "")
        .trim()
        .toLowerCase();

    const isCompleted =
        status === "completed" ||
        status === "complete" ||
        status === "finished";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="relative w-[700px] max-w-full rounded-3xl bg-white p-8 shadow-2xl">

                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200"
                    aria-label="Close"
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className="pr-12">
                    <h1 className="text-3xl font-bold text-gray-900">
                        {trip.package_name}
                    </h1>

                    <p className="mt-1 text-gray-500">
                        {trip.destination}
                    </p>
                </div>

                {/* Trip details */}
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
                                    ? "font-semibold text-green-600"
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

                {/* Buttons */}
                <div className="mt-8 flex gap-3">

                    {/* Close */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 rounded-xl bg-gray-100 py-3 font-semibold text-gray-700 transition hover:bg-gray-200"
                    >
                        Close
                    </button>

                    {/* Review - ONLY completed trips */}
                    {isCompleted && (
                        <button
                            type="button"
                            onClick={() => onReview(trip)}
                            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 font-semibold text-white shadow-md transition hover:bg-sky-700 active:scale-[0.98]"
                        >
                            <Star size={18} fill="currentColor" />
                            Rate & Review
                        </button>
                    )}

                </div>
            </div>
        </div>
    );
}