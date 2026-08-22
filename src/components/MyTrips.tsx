import BookingDetailsModal from "./BookingDetailsModal";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { TripReviewModal } from "./TripReviewModal";

import {
    Plane,
    CheckCircle2,
    Star,
} from "lucide-react";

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

export default function MyTrips() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    const [selectedTrip, setSelectedTrip] =
        useState<Booking | null>(null);

    const [showDetails, setShowDetails] = useState(false);

    const [showReview, setShowReview] = useState(false);

    const [reviewTrip, setReviewTrip] =
        useState<Booking | null>(null);

    const [activeTab, setActiveTab] = useState<
        "upcoming" | "completed" | "cancelled"
    >("upcoming");

    useEffect(() => {
        fetchBookings();
    }, []);

    async function fetchBookings() {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("bookings")
                .select("*")
                .order("created_at", {
                    ascending: false,
                });

            if (error) {
                console.error(
                    "Fetch bookings error:",
                    error
                );
                return;
            }

            if (data) {
                setBookings(data as Booking[]);
            }
        } catch (error) {
            console.error(
                "Unexpected error:",
                error
            );
        } finally {
            setLoading(false);
        }
    }

    /*
     * Always normalize status before comparing it.
     */
    function getStatus(trip: Booking) {
        return String(
            trip.booking_status || ""
        )
            .trim()
            .toLowerCase();
    }

    function isCompleted(trip: Booking) {
        return getStatus(trip) === "completed";
    }

    function isCancelled(trip: Booking) {
        return getStatus(trip) === "cancelled";
    }

    async function completeTrip(id: string) {
        const confirmComplete =
            window.confirm(
                "Mark this trip as completed?"
            );

        if (!confirmComplete) return;

        const { error } = await supabase
            .from("bookings")
            .update({
                booking_status: "Completed",
            })
            .eq("id", id);

        if (error) {
            console.error(
                "Complete trip error:",
                error
            );

            alert(error.message);
            return;
        }

        await fetchBookings();

        setActiveTab("completed");

        alert(
            "Trip marked as completed."
        );
    }

    async function cancelBooking(id: string) {
        const confirmCancel =
            window.confirm(
                "Are you sure you want to cancel this booking?"
            );

        if (!confirmCancel) return;

        const { error } = await supabase
            .from("bookings")
            .update({
                booking_status: "Cancelled",
            })
            .eq("id", id);

        if (error) {
            console.error(
                "Cancel booking error:",
                error
            );

            alert(error.message);
            return;
        }

        await fetchBookings();

        setActiveTab("cancelled");

        alert(
            "Booking cancelled successfully."
        );
    }

    function openDetails(trip: Booking) {
        setSelectedTrip(trip);
        setShowDetails(true);
    }

    function closeDetails() {
        setShowDetails(false);
        setSelectedTrip(null);
    }

    function openReview(trip: Booking) {
        /*
         * Extra safety:
         * Review can ONLY be opened for completed trips.
         */
        if (!isCompleted(trip)) {
            alert(
                "You can review a trip only after completing it."
            );
            return;
        }

        setShowDetails(false);
        setSelectedTrip(null);

        setReviewTrip(trip);
        setShowReview(true);
    }

    function closeReview() {
        setShowReview(false);
        setReviewTrip(null);
    }

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto py-16 text-center">
                Loading trips...
            </div>
        );
    }

    const filteredBookings =
        bookings.filter((trip) => {
            if (activeTab === "completed") {
                return isCompleted(trip);
            }

            if (activeTab === "cancelled") {
                return isCancelled(trip);
            }

            return (
                !isCompleted(trip) &&
                !isCancelled(trip)
            );
        });

    const getImage = (
        destination: string
    ) => {
        switch (
        destination.toLowerCase()
        ) {
            case "japan":
                return "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900";

            case "greece":
                return "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900";

            case "paris":
                return "https://images.unsplash.com/photo-1431274172761-fca41d930114?w=900";

            case "maldives":
                return "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900";

            default:
                return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900";
        }
    };

    return (
        <section className="max-w-6xl mx-auto py-16 px-6">

            {/* Header */}

            <h2 className="text-4xl font-bold mb-10">
                My Trips
            </h2>

            {/* Tabs */}

            <div className="flex gap-3 mb-8 overflow-x-auto">

                {[
                    {
                        id: "upcoming",
                        label: "Upcoming",
                    },
                    {
                        id: "completed",
                        label: "Completed",
                    },
                    {
                        id: "cancelled",
                        label: "Cancelled",
                    },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() =>
                            setActiveTab(
                                tab.id as
                                | "upcoming"
                                | "completed"
                                | "cancelled"
                            )
                        }
                        className={`px-6 py-3 rounded-full whitespace-nowrap font-medium transition ${activeTab === tab.id
                                ? "bg-sky-600 text-white shadow-md"
                                : "bg-white text-slate-700 border border-slate-200 hover:border-sky-400"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* No trips */}

            {bookings.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

                    <Plane
                        className="mx-auto text-sky-500 mb-4"
                        size={55}
                    />

                    <h3 className="text-2xl font-bold">
                        No Trips Yet
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Book your first trip and it
                        will appear here.
                    </p>

                </div>
            ) : filteredBookings.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

                    <Plane
                        className="mx-auto text-sky-500 mb-4"
                        size={55}
                    />

                    <h3 className="text-2xl font-bold">
                        No {activeTab} trips
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Your trips will appear here
                        when their status changes.
                    </p>

                </div>
            ) : (
                <div className="space-y-6">

                    {filteredBookings.map(
                        (trip) => {

                            const completed =
                                isCompleted(
                                    trip
                                );

                            const cancelled =
                                isCancelled(
                                    trip
                                );

                            return (
                                <div
                                    key={trip.id}
                                    className="overflow-hidden rounded-3xl bg-white shadow-xl border border-gray-100 hover:shadow-2xl transition duration-300"
                                >

                                    {/* Image */}

                                    <img
                                        src={getImage(
                                            trip.destination
                                        )}
                                        alt={
                                            trip.destination
                                        }
                                        className="h-56 w-full object-cover"
                                    />

                                    <div className="p-6">

                                        {/* Top */}

                                        <div className="flex justify-between items-start">

                                            <div>
                                                <h2 className="text-3xl font-bold">
                                                    {
                                                        trip.package_name
                                                    }
                                                </h2>

                                                <p className="text-gray-500 mt-1">
                                                    📍{" "}
                                                    {
                                                        trip.destination
                                                    }
                                                </p>
                                            </div>

                                            <div className="text-right">

                                                <div className="text-4xl font-bold text-sky-600">
                                                    ₹
                                                    {Number(
                                                        trip.total_price ||
                                                        0
                                                    ).toLocaleString(
                                                        "en-IN"
                                                    )}
                                                </div>

                                            </div>

                                        </div>

                                        {/* Trip Information */}

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

                                            <div>
                                                <p className="text-gray-400 text-sm">
                                                    Departure
                                                </p>

                                                <p className="font-semibold">
                                                    {
                                                        trip.departure_date
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-gray-400 text-sm">
                                                    Return
                                                </p>

                                                <p className="font-semibold">
                                                    {
                                                        trip.return_date
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-gray-400 text-sm">
                                                    Travelers
                                                </p>

                                                <p className="font-semibold">
                                                    {
                                                        trip.travelers
                                                    }
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-gray-400 text-sm">
                                                    Payment
                                                </p>

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${cancelled
                                                            ? "bg-red-100 text-red-700"
                                                            : trip.payment_status?.toLowerCase() ===
                                                                "paid"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-yellow-100 text-yellow-700"
                                                        }`}
                                                >
                                                    {cancelled
                                                        ? "Cancelled"
                                                        : trip.payment_status}
                                                </span>
                                            </div>

                                        </div>

                                        {/* Bottom */}

                                        <div className="flex justify-between items-center mt-8">

                                            {/* Status */}

                                            <span
                                                className={`px-4 py-2 rounded-full font-semibold ${completed
                                                        ? "bg-blue-100 text-blue-700"
                                                        : cancelled
                                                            ? "bg-red-100 text-red-700"
                                                            : getStatus(
                                                                trip
                                                            ) ===
                                                                "confirmed"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-yellow-100 text-yellow-700"
                                                    }`}
                                            >
                                                {
                                                    trip.booking_status
                                                }
                                            </span>

                                            {/* Buttons */}

                                            <div className="flex gap-3 flex-wrap">

                                                {/* View Details */}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openDetails(
                                                            trip
                                                        )
                                                    }
                                                    className="px-5 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700 transition"
                                                >
                                                    View Details
                                                </button>

                                                {/* REVIEW */}

                                                {completed && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openReview(
                                                                trip
                                                            )
                                                        }
                                                        className="px-5 py-2 rounded-xl bg-yellow-500 text-white hover:bg-yellow-600 transition flex items-center gap-2"
                                                    >
                                                        <Star
                                                            size={
                                                                17
                                                            }
                                                            className="fill-current"
                                                        />

                                                        Rate &
                                                        Review
                                                    </button>
                                                )}

                                                {/* UPCOMING ACTIONS */}

                                                {activeTab ===
                                                    "upcoming" && (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    completeTrip(
                                                                        trip.id
                                                                    )
                                                                }
                                                                className="px-5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition flex items-center gap-2"
                                                            >
                                                                <CheckCircle2
                                                                    size={
                                                                        17
                                                                    }
                                                                />

                                                                Complete
                                                                Trip
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    cancelBooking(
                                                                        trip.id
                                                                    )
                                                                }
                                                                className="px-5 py-2 rounded-xl border border-red-500 text-red-600 hover:bg-red-50 transition"
                                                            >
                                                                Cancel
                                                                Booking
                                                            </button>
                                                        </>
                                                    )}

                                            </div>
                                        </div>

                                    </div>
                                </div>
                            );
                        }
                    )}

                </div>
            )}

            {/* BOOKING DETAILS MODAL */}

            {showDetails &&
                selectedTrip && (
                    <BookingDetailsModal
                        isOpen={showDetails}
                        trip={selectedTrip}
                        onClose={closeDetails}
                        onReview={openReview}
                    />
                )}

            {/* REVIEW MODAL */}

            {showReview &&
                reviewTrip && (
                    <TripReviewModal
                        booking={{
                            id: reviewTrip.id,
                            package_name:
                                reviewTrip.package_name,
                            destination:
                                reviewTrip.destination,
                        }}
                        onClose={
                            closeReview
                        }
                        onSubmitted={() => {
                            closeReview();
                            fetchBookings();
                        }}
                    />
                )}

        </section>
    );
}