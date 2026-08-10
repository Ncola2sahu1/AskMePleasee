import React from "react";
import { X } from "lucide-react";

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
}

export default function BookingDetailsModal({
    isOpen,
    trip,
    onClose,
}: Props) {
    if (!isOpen || !trip) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="relative bg-white rounded-3xl w-[700px] max-w-[95%] p-8">

                <button
                    onClick={onClose}
                    className="absolute right-5 top-5"
                >
                    <X />
                </button>

                <h1 className="text-3xl font-bold">
                    {trip.package_name}
                </h1>

                <p className="text-gray-500">
                    {trip.destination}
                </p>

            </div>
        </div>
    );
}