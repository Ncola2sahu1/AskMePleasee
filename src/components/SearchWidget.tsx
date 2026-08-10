import React, { useState } from "react";
import {
    MapPin,
    Sparkles,
    Wallet,
    Users,
    CalendarDays,
    Plane,
    Send,
    Compass,
} from "lucide-react";
import { SearchState } from "../types";

interface SearchWidgetProps {
    onSearchSubmit: (searchState: SearchState) => void;
}

const travelStyles = [
    "Solo",
    "Family",
    "Friends",
    "Couple",
    "Luxury",
    "Adventure",
];

export const SearchWidget: React.FC<SearchWidgetProps> = ({
    onSearchSubmit,
}) => {
    const [destination, setDestination] = useState("");
    const [startingPoint, setStartingPoint] = useState("");
    const [budget, setBudget] = useState(10000);
    const [travelers, setTravelers] = useState(2);
    const [duration, setDuration] = useState(3);
    const [travelStyle, setTravelStyle] =
        useState<SearchState["travelStyle"]>("Family");


    const increaseTravelers = () => {
        setTravelers((prev) => prev + 1);
    };

    const decreaseTravelers = () => {
        if (travelers > 1) {
            setTravelers((prev) => prev - 1);
        }
    };

    const increaseDays = () => {
        setDuration((prev) => prev + 1);
    };

    const decreaseDays = () => {
        if (duration > 1) {
            setDuration((prev) => prev - 1);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        onSearchSubmit({
            destination,
            startingPoint,
            budget,
            travelers,
            duration,
            travelStyle,
        });
    };

    return (
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 z-30">

            <div className="overflow-hidden rounded-[32px] border border-sky-100 bg-white shadow-2xl">

                {/* Header */}

                <div className="bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-600 px-8 py-8 text-white">

                    <div className="flex items-center gap-4">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">

                            <Sparkles size={32} />

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold">

                                AI Smart Trip Planner

                            </h2>

                            <p className="mt-2 text-sky-100">

                                Describe your dream trip and let AI build the perfect itinerary.

                            </p>

                        </div>

                    </div>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-8 p-8"
                >

                    {/* Inputs */}

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {/* Destination */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <MapPin
                                    size={18}
                                    className="text-sky-600"
                                />

                                Destination

                            </label>

                            <input
                                value={destination}
                                onChange={(e) =>
                                    setDestination(e.target.value)
                                }
                                placeholder="Vaishno Devi"
                                className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                            />

                        </div>

                        {/* Starting Point */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <Compass
                                    size={18}
                                    className="text-sky-600"
                                />

                                Starting From

                            </label>

                            <input
                                value={startingPoint}
                                onChange={(e) =>
                                    setStartingPoint(e.target.value)
                                }
                                placeholder="Delhi"
                                className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                            />

                        </div>

                        {/* Budget */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <Wallet
                                    size={18}
                                    className="text-sky-600"
                                />

                                Budget

                            </label>

                            <input
                                type="number"
                                value={budget}
                                onChange={(e) =>
                                    setBudget(Number(e.target.value))
                                }
                                className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                            />

                        </div>
                        {/* Travelers */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <Users
                                    size={18}
                                    className="text-sky-600"
                                />

                                Travelers

                            </label>

                            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">

                                <button
                                    type="button"
                                    onClick={decreaseTravelers}
                                    className="h-10 w-10 rounded-xl bg-slate-100 text-xl hover:bg-sky-100"
                                >
                                    -
                                </button>

                                <span className="text-xl font-bold">
                                    {travelers}
                                </span>

                                <button
                                    type="button"
                                    onClick={increaseTravelers}
                                    className="h-10 w-10 rounded-xl bg-slate-100 text-xl hover:bg-sky-100"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        {/* Duration */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <CalendarDays
                                    size={18}
                                    className="text-sky-600"
                                />

                                Trip Duration

                            </label>

                            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">

                                <button
                                    type="button"
                                    onClick={decreaseDays}
                                    className="h-10 w-10 rounded-xl bg-slate-100 text-xl hover:bg-sky-100"
                                >
                                    -
                                </button>

                                <span className="text-xl font-bold">
                                    {duration} Days
                                </span>

                                <button
                                    type="button"
                                    onClick={increaseDays}
                                    className="h-10 w-10 rounded-xl bg-slate-100 text-xl hover:bg-sky-100"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        {/* Travel Style */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold text-gray-700">

                                <Plane
                                    size={18}
                                    className="text-sky-600"
                                />

                                Travel Style

                            </label>

                            <select
                                value={travelStyle}
                                onChange={(e) =>
                                    setTravelStyle(
                                        e.target.value as SearchState["travelStyle"]
                                    )
                                }
                                className="w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                            >

                                {travelStyles.map((style) => (

                                    <option
                                        key={style}
                                        value={style}
                                    >
                                        {style}
                                    </option>

                                ))}

                            </select>

                        </div>

                    </div>

                    {/* Generate Button */}

                    <button
                        type="submit"
                        className="w-full rounded-3xl bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-600 py-5 text-xl font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
                    >

                        ✨ Generate My Trip

                    </button>

                </form>

            </div>

        </div>

    );
};