import React from 'react';
import { STATS, TESTIMONIAL } from '../data/mockData';
import { Plane, Users, Package, Clock, Star } from 'lucide-react';

export const FooterStats: React.FC = () => {
  const getStatIcon = (type: string) => {
    switch (type) {
      case 'plane':
        return <Plane className="w-6 h-6 text-sky-200 transform -rotate-45" />;
      case 'users':
        return <Users className="w-6 h-6 text-sky-200" />;
      case 'package':
        return <Package className="w-6 h-6 text-sky-200" />;
      case 'clock':
        return <Clock className="w-6 h-6 text-sky-200" />;
      default:
        return <Plane className="w-6 h-6 text-sky-200" />;
    }
  };

  return (
    <footer className="bg-sky-700 text-white pt-12 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Stats Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center sm:items-start space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-sky-600/80 border border-sky-500/50 flex items-center justify-center mb-2 shadow-inner">
                  {getStatIcon(stat.icon)}
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs text-sky-200 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right Testimonial Block */}
          <div className="lg:col-span-5">
            <div className="relative bg-sky-600/60 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-sky-400/30 shadow-xl overflow-hidden">
              
              {/* Origami Heart Graphic on Corner */}
              <div className="absolute top-4 right-4 w-12 h-12 opacity-90 transform rotate-12">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-white/80">
                  <path d="M50 88 L15 50 C5 38 10 20 28 20 C40 20 48 30 50 35 C52 30 60 20 72 20 C90 20 95 38 85 50 Z" />
                  <polygon points="50,88 50,35 15,50" fill="#E0F2FE" opacity="0.6" />
                </svg>
              </div>

              {/* Quote Mark */}
              <span className="text-5xl font-serif text-sky-200 leading-none select-none block mb-1">
                “
              </span>

              {/* Quote Body */}
              <p className="text-sm sm:text-base text-white italic font-normal leading-relaxed mb-4">
                {TESTIMONIAL.quote}
              </p>

              {/* Author and Rating */}
              <div className="flex items-center justify-between pt-3 border-t border-sky-400/20">
                <span className="text-xs sm:text-sm font-semibold text-sky-100">
                  – {TESTIMONIAL.author}, {TESTIMONIAL.location}
                </span>

                {/* Star Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(TESTIMONIAL.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 pt-6 border-t border-sky-600/60 flex flex-col sm:flex-row items-center justify-between text-xs text-sky-200 gap-4">
          <p>© {new Date().getFullYear()} Travel Around The World. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#support" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
