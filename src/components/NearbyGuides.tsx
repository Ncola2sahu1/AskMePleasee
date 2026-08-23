import React from "react";
import { MapPin, Users, Navigation } from "lucide-react";

const NearbyGuides: React.FC = () => {
    const nearbyGuides = [
        {
            id: 1,
            name: "Rahul",
            distance: "0.8 km away",
            rating: 4.8,
            trips: 124,
        },
        {
            id: 2,
            name: "Arjun",
            distance: "1.4 km away",
            rating: 4.7,
            trips: 98,
        },
        {
            id: 3,
            name: "Priya",
            distance: "2.1 km away",
            rating: 4.9,
            trips: 156,
        },
    ];

    return (
        <section className="w-full rounded-2xl bg-white p-6 shadow-lg">
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                        <Users className="text-sky-600" size={22} />
                        Nearby Guides
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Local guides available near your location
                    </p>
                </div>

                <div className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-600">
                    {nearbyGuides.length} available
                </div>
            </div>

            <div className="space-y-3">
                {nearbyGuides.map((guide) => (
                    <div
                        key={guide.id}
                        className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-600 font-semibold text-white">
                                {guide.name.charAt(0)}
                            </div>

                            <div>
                                <h3 className="font-semibold text-slate-900">
                                    {guide.name}
                                </h3>

                                <div className="mt-1 flex gap-3 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <MapPin size={13} />
                                        {guide.distance}
                                    </span>

                                    <span>⭐ {guide.rating}</span>
                                    <span>{guide.trips} trips</span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700"
                        >
                            <Navigation size={15} />
                            View
                        </button>
                    </div>
                ))}
            </div>

            <p className="mt-4 text-center text-xs text-slate-400">
                Guide availability is currently shown using demo data.
            </p>
        </section>
    );
};

export default NearbyGuides;