import React, { useState } from 'react';
import { Plane, Hotel, Car, Ticket, ArrowLeftRight, Calendar, ChevronDown, Search } from 'lucide-react';
import { SearchState } from '../types';

interface SearchWidgetProps {
  onSearchSubmit: (searchState: SearchState) => void;
}

export const SearchWidget: React.FC<SearchWidgetProps> = ({ onSearchSubmit }) => {
  const [activeTab, setActiveTab] = useState<'flights' | 'hotels' | 'cars' | 'experiences'>('flights');
  
  const [fromLocation, setFromLocation] = useState('New York, USA');
  const [toLocation, setToLocation] = useState('Paris, France');
  const [departDate, setDepartDate] = useState('2025-06-12');
  const [returnDate, setReturnDate] = useState('2025-06-20');
  const [travelers, setTravelers] = useState('2 Adults');
  const [isTravelersOpen, setIsTravelersOpen] = useState(false);

  const handleSwap = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      type: activeTab,
      from: fromLocation,
      to: toLocation,
      departDate,
      returnDate,
      travelers
    });
  };

  const travelerOptions = ['1 Adult', '2 Adults', '2 Adults, 1 Child', 'Family (4+)', 'Group (6+)'];

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 z-30">
      <div className="bg-white rounded-3xl shadow-xl border border-sky-100 p-4 sm:p-6 transition-all duration-300">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 border-b border-gray-100 pb-4">
          
          <button
            id="search-tab-flights"
            type="button"
            onClick={() => setActiveTab('flights')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
              activeTab === 'flights'
                ? 'bg-sky-50 text-sky-600 shadow-sm border border-sky-200/80'
                : 'text-gray-600 hover:text-sky-600 hover:bg-gray-50'
            }`}
          >
            <Plane className="w-4 h-4 transform -rotate-45" />
            <span>Flights</span>
          </button>

          <button
            id="search-tab-hotels"
            type="button"
            onClick={() => setActiveTab('hotels')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
              activeTab === 'hotels'
                ? 'bg-sky-50 text-sky-600 shadow-sm border border-sky-200/80'
                : 'text-gray-600 hover:text-sky-600 hover:bg-gray-50'
            }`}
          >
            <Hotel className="w-4 h-4" />
            <span>Hotels</span>
          </button>

          <button
            id="search-tab-cars"
            type="button"
            onClick={() => setActiveTab('cars')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
              activeTab === 'cars'
                ? 'bg-sky-50 text-sky-600 shadow-sm border border-sky-200/80'
                : 'text-gray-600 hover:text-sky-600 hover:bg-gray-50'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Cars</span>
          </button>

          <button
            id="search-tab-experiences"
            type="button"
            onClick={() => setActiveTab('experiences')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
              activeTab === 'experiences'
                ? 'bg-sky-50 text-sky-600 shadow-sm border border-sky-200/80'
                : 'text-gray-600 hover:text-sky-600 hover:bg-gray-50'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Experiences</span>
          </button>

        </div>

        {/* Search Form Inputs */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
          
          {/* From Input */}
          <div className="lg:col-span-3 relative bg-gray-50 rounded-2xl p-3 border border-gray-200/70 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200 transition-all">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              From
            </label>
            <input
              type="text"
              id="search-input-from"
              value={fromLocation}
              onChange={(e) => setFromLocation(e.target.value)}
              className="w-full bg-transparent font-medium text-gray-900 focus:outline-none text-sm sm:text-base"
              placeholder="Origin City"
            />
          </div>

          {/* Swap Button (Floating between From and To) */}
          <div className="hidden lg:flex lg:col-span-1 justify-center -mx-4 z-10">
            <button
              type="button"
              id="search-swap-locations-btn"
              onClick={handleSwap}
              title="Swap Locations"
              className="w-9 h-9 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-600 flex items-center justify-center transition-all shadow-sm active:scale-95 border border-sky-300/50"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          {/* To Input */}
          <div className="lg:col-span-3 bg-gray-50 rounded-2xl p-3 border border-gray-200/70 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200 transition-all">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              To
            </label>
            <input
              type="text"
              id="search-input-to"
              value={toLocation}
              onChange={(e) => setToLocation(e.target.value)}
              className="w-full bg-transparent font-medium text-gray-900 focus:outline-none text-sm sm:text-base"
              placeholder="Destination City"
            />
          </div>

          {/* Depart Date */}
          <div className="lg:col-span-2 bg-gray-50 rounded-2xl p-3 border border-gray-200/70 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200 transition-all">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              Depart
            </label>
            <div className="flex items-center justify-between">
              <input
                type="text"
                id="search-input-depart"
                value={departDate === '2025-06-12' ? '12 Jun, 2025' : departDate}
                onChange={(e) => setDepartDate(e.target.value)}
                className="w-full bg-transparent font-medium text-gray-900 focus:outline-none text-xs sm:text-sm"
              />
              <Calendar className="w-4 h-4 text-sky-500 flex-shrink-0 ml-1" />
            </div>
          </div>

          {/* Return Date */}
          <div className="lg:col-span-2 bg-gray-50 rounded-2xl p-3 border border-gray-200/70 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200 transition-all">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              Return
            </label>
            <div className="flex items-center justify-between">
              <input
                type="text"
                id="search-input-return"
                value={returnDate === '2025-06-20' ? '20 Jun, 2025' : returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-transparent font-medium text-gray-900 focus:outline-none text-xs sm:text-sm"
              />
              <Calendar className="w-4 h-4 text-sky-500 flex-shrink-0 ml-1" />
            </div>
          </div>

          {/* Travelers Dropdown */}
          <div className="lg:col-span-2 relative bg-gray-50 rounded-2xl p-3 border border-gray-200/70 transition-all">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
              Travelers
            </label>
            <button
              type="button"
              id="search-travelers-select-btn"
              onClick={() => setIsTravelersOpen(!isTravelersOpen)}
              className="w-full flex items-center justify-between font-medium text-gray-900 text-xs sm:text-sm focus:outline-none"
            >
              <span>{travelers}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isTravelersOpen ? 'rotate-180' : ''}`} />
            </button>

            {isTravelersOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                {travelerOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setTravelers(opt);
                      setIsTravelersOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-xs sm:text-sm hover:bg-sky-50 ${
                      travelers === opt ? 'text-sky-600 font-semibold bg-sky-50/50' : 'text-gray-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Button */}
          <div className="lg:col-span-2 flex items-end h-full">
            <button
              type="submit"
              id="search-submit-btn"
              className="w-full py-3.5 px-6 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Search</span>
              <Search className="w-4 h-4" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
