import React from "react";
import {
    User,
    Wallet,
    Trophy,
    Plane,
    Settings,
    HelpCircle,
    Info,
    LogOut,
    ChevronRight,
} from "lucide-react";
import { supabase } from "../lib/supabase";

interface Props {
    user: any;
    walletBalance: number;
    onClose: () => void;
}

export const ProfileDropdown: React.FC<Props> = ({
    user,
    walletBalance,
    onClose,
}) => {
    console.log("Profile Wallet:", walletBalance);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        onClose();
    };

    return (
        <div className="absolute right-0 top-16 w-96 bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-in fade-in zoom-in duration-200">

            {/* Header */}

            <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 p-6 text-white">

                <div className="flex items-center gap-4">

                    <div className="w-16 h-16 rounded-full bg-white text-sky-600 flex items-center justify-center text-2xl font-bold shadow-md">

                        {user.email?.charAt(0).toUpperCase()}

                    </div>

                    <div>

                        <h2 className="text-xl font-bold">

                            {user.user_metadata?.full_name || "Traveler"}

                        </h2>

                        <p className="text-sm text-sky-100">

                            {user.email}

                        </p>

                    </div>

                </div>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-2 gap-4 p-5">

                {/* Rank */}

                <div className="bg-orange-50 rounded-2xl p-4 hover:shadow-md transition">

                    <div className="flex items-center gap-2 text-orange-600 font-semibold">

                        <Trophy size={20} />

                        Rank

                    </div>

                    <p className="mt-3 text-lg font-bold text-slate-800">

                        Explorer Bronze II

                    </p>

                    <span className="inline-block mt-2 px-2 py-1 rounded-full bg-orange-200 text-orange-800 text-xs font-semibold">

                        Level 2

                    </span>

                </div>

                {/* Wallet */}

                <div className="bg-green-50 rounded-2xl p-4 hover:shadow-md transition">

                    <div className="flex items-center gap-2 text-green-600 font-semibold">

                        <Wallet size={20} />

                        Wallet

                    </div>

                    <p className="mt-3 text-3xl font-bold text-slate-800">

                        ₹{walletBalance}

                    </p>

                    <p className="text-xs text-gray-500 mt-1">

                        Cashback Balance

                    </p>

                </div>

                {/* Trips */}

                <div className="bg-sky-50 rounded-2xl p-4 hover:shadow-md transition">

                    <div className="flex items-center gap-2 text-sky-600 font-semibold">

                        <Plane size={20} />

                        Trips

                    </div>

                    <p className="mt-3 text-xl font-bold text-slate-800">

                        4

                    </p>

                    <p className="text-xs text-gray-500">

                        Completed Journeys

                    </p>

                </div>

                {/* Points */}

                <div className="bg-purple-50 rounded-2xl p-4 hover:shadow-md transition">

                    <div className="flex items-center gap-2 text-purple-600 font-semibold">

                        <User size={20} />

                        Points

                    </div>

                    <p className="mt-3 text-xl font-bold text-slate-800">

                        1200 XP

                    </p>

                    <div className="w-full h-2 rounded-full bg-purple-100 mt-3">

                        <div className="h-2 w-2/3 rounded-full bg-purple-500"></div>

                    </div>

                </div>

            </div>

            {/* Menu */}

            <div className="border-t">

                <MenuItem
                    icon={<Settings size={18} />}
                    text="Settings"
                />

                <MenuItem
                    icon={<HelpCircle size={18} />}
                    text="Help Center"
                />

                <MenuItem
                    icon={<Info size={18} />}
                    text="About PlanMyTravel"
                />

            </div>

            {/* Logout */}

            <div className="border-t p-4">

                <button
                    onClick={handleLogout}
                    className="flex items-center justify-between w-full rounded-2xl bg-red-50 hover:bg-red-100 px-4 py-3 transition-all text-red-600 font-semibold"
                >

                    <div className="flex items-center gap-3">

                        <LogOut size={20} />

                        Logout

                    </div>

                    <ChevronRight size={18} />

                </button>

            </div>

        </div>
    );
};

function MenuItem({
    icon,
    text,
}: {
    icon: React.ReactNode;
    text: string;
}) {
    return (
        <button className="flex items-center justify-between w-full px-5 py-4 hover:bg-gray-50 transition">

            <div className="flex items-center gap-3 text-gray-700 font-medium">

                {icon}

                {text}

            </div>

            <ChevronRight
                size={18}
                className="text-gray-400"
            />

        </button>
    );
}