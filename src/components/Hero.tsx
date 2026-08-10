import React from 'react';
import { Send } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-500 via-sky-400 to-sky-300 text-white pt-12 pb-24 md:pt-16 md:pb-36">
      
      {/* Background Graphic Elements - Clouds & Dotted Trajectory */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Soft Background Clouds */}
        <div className="absolute top-10 left-10 w-72 h-36 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute top-20 right-20 w-96 h-48 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-1/3 w-80 h-40 bg-white/15 rounded-full blur-2xl" />

        {/* Dotted Flight Trajectory Line */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 380 180 C 420 120, 520 80, 560 160 C 590 220, 500 240, 520 180 C 540 120, 680 80, 780 110"
            fill="none"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="2.5"
            strokeDasharray="6 8"
          />
        </svg>

        {/* Origami Paper Plane (Floating Big Plane on Right) */}
        <div className="absolute top-12 right-[8%] lg:right-[15%] w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 transform -rotate-12 hover:translate-y-2 transition-transform duration-700 ease-out">
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
            {/* Origami Paper Plane Facets */}
            {/* Top Left Wing */}
            <polygon points="10,100 180,20 90,110" fill="#FFFFFF" />
            {/* Top Right Wing */}
            <polygon points="180,20 120,180 90,110" fill="#E0F2FE" />
            {/* Main Center Fold */}
            <polygon points="10,100 180,20 120,180" fill="#BAE6FD" opacity="0.3" />
            {/* Under Wing Shadow Fold */}
            <polygon points="90,110 120,180 70,140" fill="#7DD3FC" />
            {/* Small Inner Fold */}
            <polygon points="90,110 70,140 80,120" fill="#38BDF8" />
          </svg>
        </div>

        {/* Origami Landmarks Silhouette at Bottom Right */}
        <div className="absolute bottom-0 right-0 w-full md:w-2/3 h-48 md:h-64 pointer-events-none flex justify-end items-end pr-4 sm:pr-12 opacity-95">
          <svg viewBox="0 0 800 220" className="w-full max-w-3xl h-auto">
            <defs>
              <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Cloud Foundation */}
            <path d="M 0 220 C 100 190, 150 200, 250 220 C 350 180, 450 190, 550 220 C 650 190, 750 200, 800 220 L 800 220 L 0 220 Z" fill="url(#cloudGrad)" />
            <ellipse cx="680" cy="180" rx="90" ry="40" fill="#FFFFFF" />
            <ellipse cx="520" cy="190" rx="110" ry="35" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="360" cy="185" rx="80" ry="30" fill="#FFFFFF" opacity="0.95" />

            {/* Eiffel Tower (Origami Style) */}
            <g transform="translate(560, 20)">
              <polygon points="40,160 50,0 60,160" fill="#FFFFFF" />
              <polygon points="40,160 50,0 50,160" fill="#F0F9FF" />
              <polygon points="30,160 40,100 60,100 70,160" fill="#E0F2FE" opacity="0.8" />
              <line x1="20" y1="160" x2="80" y2="160" stroke="#BAE6FD" strokeWidth="4" />
              <line x1="35" y1="100" x2="65" y2="100" stroke="#BAE6FD" strokeWidth="3" />
              <line x1="42" y1="50" x2="58" y2="50" stroke="#BAE6FD" strokeWidth="2" />
            </g>

            {/* Big Ben / Clock Tower */}
            <g transform="translate(670, 40)">
              <rect x="20" y="40" width="30" height="130" fill="#FFFFFF" />
              <polygon points="20,40 35,5 50,40" fill="#BAE6FD" />
              <polygon points="35,5 50,40 35,40" fill="#7DD3FC" />
              <circle cx="35" cy="60" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
            </g>

            {/* Burj Al Arab Sail */}
            <g transform="translate(730, 30)">
              <path d="M 10 140 C 20 80, 40 40, 60 10 L 60 140 Z" fill="#FFFFFF" />
              <line x1="60" y1="10" x2="60" y2="140" stroke="#E0F2FE" strokeWidth="3" />
              <line x1="25" y1="100" x2="60" y2="100" stroke="#BAE6FD" strokeWidth="2" />
              <line x1="38" y1="60" x2="60" y2="60" stroke="#BAE6FD" strokeWidth="2" />
            </g>

            {/* Leaning Tower */}
            <g transform="translate(460, 60) rotate(6)">
              <rect x="15" y="20" width="35" height="110" fill="#FFFFFF" rx="2" />
              <line x1="15" y1="40" x2="50" y2="40" stroke="#E0F2FE" strokeWidth="2" />
              <line x1="15" y1="65" x2="50" y2="65" stroke="#E0F2FE" strokeWidth="2" />
              <line x1="15" y1="90" x2="50" y2="90" stroke="#E0F2FE" strokeWidth="2" />
            </g>
          </svg>
        </div>

      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-2xl space-y-6">
          
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white drop-shadow-sm">
            TRAVEL
            <span className="block text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wider mt-2 opacity-95">
              AROUND THE WORLD
            </span>
          </h1>

          {/* Cursive Tagline */}
          <div className="py-1">
            <p className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-sky-50 drop-shadow-sm font-normal">
              Explore. Dream. Discover.
            </p>
          </div>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-sky-100 max-w-lg font-normal leading-relaxed">
            Exclusive travel packages to the world&apos;s most breathtaking destinations.
          </p>

          {/* CTA Button */}
          <div className="pt-2">
            <button
              id="hero-explore-packages-btn"
              onClick={onExploreClick}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-white text-sky-600 rounded-full font-semibold text-base shadow-lg hover:bg-sky-50 hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Packages</span>
              <Send className="w-4 h-4 transform rotate-45 text-sky-500 fill-sky-500" />
            </button>
          </div>

        </div>
      </div>

    </section>
  );
};
