import {
    Clock,
    Hotel,
    MapPin,
    Star,
    Wallet,
    ArrowRight,
} from "lucide-react";

interface Props {

    title: string;
    price: number;
    duration: string;
    transport: string;
    distance: string;

    travelTime: string;
    hotel: string;
    rating: number;
    image: string;
    weather: string;
    weatherIcon: string;
    onBook: () => void;
    onView: () => void;
}

export default function TripCard({
    title,
    price,
    duration,
    transport,
    hotel,
    distance,

    travelTime,
    rating,
    image,
    weather,
    weatherIcon,
    onBook,
    onView,
}: Props) {
    return (
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100">

            <img
                src={image}
                alt={title}
                className="h-56 w-full object-cover"
            />

            <div className="p-6">

                <div className="flex justify-between items-start">

                    <div>

                        <h2 className="text-2xl font-bold">

                            {title}

                        </h2>

                        <div className="flex items-center gap-1 mt-2 text-yellow-500">

                            <Star size={18} fill="currentColor" />

                            <span>{rating}</span>

                        </div>

                    </div>

                    <div className="text-right">

                        <p className="text-3xl font-bold text-sky-600">

                            ₹{price}

                        </p>

                        <p className="text-xs text-gray-500">

                            Total Trip

                        </p>

                    </div>

                </div>

                <div className="mt-6 space-y-4">

                    <div className="flex items-center gap-3">

                        <Clock size={18} />

                        {duration}

                    </div>

                    <div className="flex items-center gap-3">

                        <MapPin size={18} />

                        {transport}

                    </div>

                    <div className="flex items-center gap-3">

                        <Hotel size={18} />

                        {hotel}

                    </div>

                    <div className="flex items-center gap-3">

                        <Wallet size={18} />

                        Budget Friendly
                        <div className="flex items-center gap-3">

                            📍

                            <span>

                                {distance}

                            </span>

                        </div>

                        <div className="flex items-center gap-3">

                            🚗

                            <span>

                                {travelTime}

                            </span>

                        </div>

                    </div>
                    <div className="flex items-center gap-3">

                        <img
                            src={weatherIcon}
                            alt="Weather"
                            className="w-8 h-8"
                        />

                        <span className="font-medium">

                            {weather}

                        </span>

                    </div>

                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">

                    <button
                        onClick={onView}
                        className="rounded-xl border border-sky-500 text-sky-600 py-3 font-semibold hover:bg-sky-50"
                    >
                        View Details
                    </button>

                    <button
                        onClick={onBook}
                        className="rounded-xl bg-sky-600 text-white py-3 font-semibold flex items-center justify-center gap-2 hover:bg-sky-700"
                    >
                        Book Now

                        <ArrowRight size={18} />

                    </button>

                </div>

            </div>

        </div>
    );
}