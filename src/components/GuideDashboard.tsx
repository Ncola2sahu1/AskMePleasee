import React, { useState } from "react";
import {
    MapPin,
    CheckCircle,
    XCircle,
    IndianRupee,
    User,
    Star,
} from "lucide-react";
import { LogOut } from "lucide-react";
import { supabase } from "../lib/supabase";

interface GuideDashboardProps {
    userName?: string;
}

export default function GuideDashboard({
    userName = "Guide",
}: GuideDashboardProps) {
    const [available, setAvailable] = useState(true);
    const [rate, setRate] = useState("1200");

    const [requests, setRequests] = useState([
        {
            id: 1,
            traveller: "Rahul Sharma",
            destination: "Vaishno Devi",
            date: "28 Aug 2026",
            travellers: 3,
            duration: "2 Days",
            budget: "₹8,000",
        },
        {
            id: 2,
            traveller: "Ananya Singh",
            destination: "Manali",
            date: "2 Sep 2026",
            travellers: 2,
            duration: "3 Days",
            budget: "₹12,000",
        },
    ]);

    const acceptRequest = (id: number) => {
        setRequests((prev) => prev.filter((request) => request.id !== id));

        alert("Trip accepted successfully!");
    };

    const rejectRequest = (id: number) => {
        setRequests((prev) => prev.filter((request) => request.id !== id));
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header
                className="sticky top-0 z-50 bg-gradient-to-r from-sky-600 to-cyan-500 px-6 py-4 text-white shadow-lg">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            AskMePlease
                        </h1>

                        <p className="text-sm text-white/80">
                            Guide Dashboard
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-full bg-white/15 px-4 py-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sky-600 font-bold">
                            {userName.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <p className="font-semibold">{userName}</p>
                            <p className="text-xs text-white/80">

                                Local Guide

                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={async () => {
                                const { error } = await supabase.auth.signOut();

                                if (error) {
                                    console.error("Logout failed:", error);
                                    return;
                                }

                                window.location.href = "/login";
                            }}
                            className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-white transition hover:bg-white/25"
                        >
                            <LogOut size={18} />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-6 py-8">
                {/* Welcome */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800">
                        Welcome, {userName} 👋
                    </h2>

                    <p className="mt-1 text-slate-500">
                        Manage your trips, availability and guide profile.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid gap-5 md:grid-cols-3">
                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">
                                    Trip Requests
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-800">
                                    {requests.length}
                                </p>
                            </div>

                            <div className="rounded-xl bg-sky-100 p-3 text-sky-600">
                                <MapPin size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">
                                    Your Rating
                                </p>

                                <p className="mt-2 flex items-center gap-2 text-3xl font-bold text-slate-800">
                                    4.8
                                    <Star
                                        size={22}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                </p>
                            </div>

                            <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600">
                                <Star size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-500">
                            Your Guide Rate
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                            <IndianRupee
                                size={25}
                                className="text-sky-600"
                            />

                            <input
                                type="number"
                                value={rate}
                                onChange={(e) => setRate(e.target.value)}
                                className="w-32 border-b-2 border-sky-500 text-2xl font-bold outline-none"
                            />

                            <span className="text-sm text-slate-500">
                                / day
                            </span>
                        </div>
                    </div>
                </div>

                {/* Availability */}
                <div className="mt-8 flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4">
                        <div
                            className={`rounded-full p-3 ${available
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                                }`}
                        >
                            {available ? (
                                <CheckCircle size={25} />
                            ) : (
                                <XCircle size={25} />
                            )}
                        </div>

                        <div>
                            <h3 className="font-bold text-slate-800">
                                {available
                                    ? "You are available"
                                    : "You are offline"}
                            </h3>

                            <p className="text-sm text-slate-500">
                                {available
                                    ? "Travellers can send you trip requests."
                                    : "You won't receive new trip requests."}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setAvailable((prev) => !prev)}
                        className={`rounded-xl px-5 py-3 font-semibold text-white ${available
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-slate-600 hover:bg-slate-700"
                            }`}
                    >
                        {available ? "Go Offline" : "Go Available"}
                    </button>
                </div>

                {/* Requests */}
                <section className="mt-8">
                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-slate-800">
                            Trip Requests
                        </h2>

                        <p className="text-sm text-slate-500">
                            Review requests from travellers and accept the
                            trips you want.
                        </p>
                    </div>

                    {requests.length === 0 ? (
                        <div className="rounded-2xl bg-white p-12 text-center border border-slate-200">
                            <MapPin
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-4 font-bold text-slate-700">
                                No pending requests
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                New traveller requests will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-5 lg:grid-cols-2">
                            {requests.map((request) => (
                                <div
                                    key={request.id}
                                    className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800">
                                                {request.destination}
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Requested by{" "}
                                                <span className="font-semibold text-slate-700">
                                                    {request.traveller}
                                                </span>
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-sky-100 p-3 text-sky-600">
                                            <User size={22} />
                                        </div>
                                    </div>

                                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                                        <div className="rounded-xl bg-slate-50 p-3">
                                            <p className="text-slate-400">
                                                Date
                                            </p>
                                            <p className="mt-1 font-semibold">
                                                {request.date}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-3">
                                            <p className="text-slate-400">
                                                Duration
                                            </p>
                                            <p className="mt-1 font-semibold">
                                                {request.duration}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-3">
                                            <p className="text-slate-400">
                                                Travellers
                                            </p>
                                            <p className="mt-1 font-semibold">
                                                {request.travellers}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-3">
                                            <p className="text-slate-400">
                                                Budget
                                            </p>
                                            <p className="mt-1 font-semibold">
                                                {request.budget}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex gap-3">
                                        <button
                                            onClick={() =>
                                                acceptRequest(request.id)
                                            }
                                            className="flex-1 rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
                                        >
                                            Accept Trip
                                        </button>

                                        <button
                                            onClick={() =>
                                                rejectRequest(request.id)
                                            }
                                            className="flex-1 rounded-xl bg-slate-100 py-3 font-semibold text-slate-700 hover:bg-slate-200"
                                        >
                                            Decline
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}