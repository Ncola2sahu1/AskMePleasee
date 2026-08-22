import React from 'react';
import { TravelPackage } from '../types';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';

interface PopularPackagesProps {
  packages: TravelPackage[];
  onSelectPackage: (pkg: TravelPackage) => void;
  onViewAllClick: () => void;
}

export const PopularPackages: React.FC<PopularPackagesProps> = ({
  packages,
  onSelectPackage,
  onViewAllClick,
}) => {
  return (
    <section id="packages-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Header Row */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sky-900 tracking-wider uppercase">
            POPULAR PACKAGES
          </h2>
        </div>
        <button
          id="view-all-packages-link"
          onClick={onViewAllClick}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 hover:underline transition-colors group"
        >
          <span>View All Packages</span>
          <div className="w-5 h-5 rounded-full bg-sky-100 group-hover:bg-sky-200 flex items-center justify-center transition-colors">
            <ArrowRight className="w-3 h-3 text-sky-600" />
          </div>
        </button>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            id={`package-card-${pkg.id}`}
            onClick={() => onSelectPackage(pkg)}
            className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer transform hover:-translate-y-1"
          >
            <div>
              {/* Image Container with Top Corner Ribbon Fold */}
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Content Body */}
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-sky-600 transition-colors leading-tight">
                  {pkg.title}
                </h3>

                {/* Location & Duration Badges */}
                <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-sky-500" />
                    <span>{pkg.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Price & Action Bar */}
            <div className="p-5 pt-0 border-t border-gray-50 mt-2 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-sky-600">
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[11px] text-gray-400 font-medium">Per Person</span>
                </div>
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
              </div>

              {/* Circle Arrow Action Button */}
              <button
                type="button"
                id={`package-arrow-btn-${pkg.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPackage(pkg);
                }}
                className="w-9 h-9 rounded-full bg-sky-50 group-hover:bg-sky-600 text-sky-600 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
