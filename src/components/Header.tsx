import React, { useState, useRef, useEffect } from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";
import {
  User,
  Compass,
  MapPin,
  QrCode,
  Wallet,
  Camera,
} from "lucide-react";
import { ProfileDropdown } from "./ProfileDropdown";

interface HeaderProps {
  user: SupabaseUser | null;
  walletBalance: number;
  onOpenAuth: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  walletBalance,
  onOpenAuth,
  onNavigate,
  activeSection,
}) => {
  const navItems = [
    { id: "explore", label: "Explore", icon: Compass },
    { id: "trips", label: "Trips", icon: MapPin },
    { id: "pay", label: "Pay", icon: QrCode },
    { id: "expense", label: "Expense", icon: Wallet },
    { id: "photo", label: "Photo", icon: Camera },
  ];

  const [showProfile, setShowProfile] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const handleNavClick = (id: string) => {
    onNavigate(id);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setShowProfile(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-sky-600/95 backdrop-blur-md text-white border-b border-sky-400/20 shadow-sm">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">

          {/* Logo */}

          <div
            onClick={() => handleNavClick("explore")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center bg-white/10 rounded-xl border border-white/20">

              <svg
                viewBox="0 0 100 100"
                className="w-7 h-7 -rotate-12 group-hover:scale-110 transition-transform"
              >
                <path
                  d="M10 50 L90 10 L60 90 L45 55 Z"
                  fill="#fff"
                  opacity="0.9"
                />

                <path
                  d="M45 55 L90 10 L60 90 Z"
                  fill="#E0F2FE"
                />

                <path
                  d="M45 55 L35 75 L50 65 Z"
                  fill="#BAE6FD"
                />
              </svg>

            </div>

            <div>

              <h1 className="text-xl sm:text-2xl font-black">
                PlanMyTravel
              </h1>

              <p className="text-[10px] uppercase tracking-widest text-sky-100">
                Travel Around The World
              </p>

            </div>

          </div>

          {/* Right Side */}

          <div
            className="relative flex items-center"
            ref={profileRef}
          >

            {user ? (

              <>
                <button
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 transition-all"
                >

                  <div className="w-10 h-10 rounded-full bg-white text-sky-600 flex items-center justify-center font-bold">

                    {user.email?.charAt(0).toUpperCase()}

                  </div>

                  <div className="hidden sm:flex flex-col text-left">

                    <span className="font-semibold leading-tight">

                      {user.user_metadata?.full_name || "Traveler"}

                    </span>

                    <span className="text-xs text-sky-100">

                      {user.email}

                    </span>

                  </div>

                </button>

                {showProfile && (
                  <ProfileDropdown
                    user={user}
                    walletBalance={walletBalance}
                    onClose={() => setShowProfile(false)}
                  />
                )}
              </>

            ) : (

              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 transition-all"
              >

                Sign In

                <User size={18} />

              </button>

            )}

          </div>

        </div>

      </header>

      {/* Bottom Navigation */}

      <nav className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] sm:w-auto max-w-lg bg-white/95 backdrop-blur-xl border border-sky-100 rounded-full shadow-2xl p-2">

        <div className="flex items-center justify-around sm:justify-center gap-2">

          {navItems.map((item) => {

            const Icon = item.icon;

            const isActive = activeSection === item.id;

            return (

              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${isActive
                  ? "bg-sky-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-sky-50 hover:text-sky-600"
                  }`}
              >

                <Icon
                  size={16}
                  className={
                    isActive ? "text-white" : "text-sky-500"
                  }
                />

                <span>{item.label}</span>

              </button>

            );

          })}

        </div>

      </nav>
    </>
  );
};