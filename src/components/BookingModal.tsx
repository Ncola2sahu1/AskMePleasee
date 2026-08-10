import React, { useState } from 'react';
import { CalendarCheck } from "lucide-react";
import { supabase } from "../lib/supabase";
import { TravelPackage, PricingPlan } from '../types';
import { X, Check, Calendar, Users, MapPin, Clock, Star, ShieldCheck, CreditCard } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: TravelPackage | null;
  selectedPlan?: PricingPlan | null;
  selectedTrip?: any;
  searchData?: any;
}


export const BookingModal = ({
  isOpen,
  onClose,
  selectedPackage,
  selectedPlan,
  selectedTrip,
  searchData
}) => {
  const guests = searchData?.travelers || 1;
  const [travelDate, setTravelDate] = useState('2025-06-15');
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  if (!isOpen) return null;
  const title =
    selectedTrip?.title ||
    selectedPackage?.title ||
    (selectedPlan ? `${selectedPlan.name} Plan` : "Custom Package");

  const basePrice =
    selectedTrip?.totalCost ||
    selectedPackage?.price ||
    selectedPlan?.price ||
    0;

  const totalPrice = basePrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("Please login first.");
        return;
      }

      const { error } = await supabase
        .from("bookings")
        .insert([
          {
            user_id: user.id,

            package_name: title,

            destination:
              selectedTrip?.title ??
              selectedPackage?.location ??
              selectedPlan?.name ??
              "Custom",

            travelers: guests,

            departure_date: travelDate,

            return_date: travelDate,

            total_price: totalPrice,

            booking_status: "Pending",

            payment_status: "Pending",
          },
        ]);

      if (error) {
        console.error(error);
        alert(error.message);
        return;
      }

      setIsSuccess(true);

    } catch (err) {

      console.error(err);

      alert("Booking failed.");

    }
  };

  const resetAndClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-sky-100 max-h-[90vh] flex flex-col">

        {/* Modal Header */}
        <div className="bg-sky-600 text-white p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-sky-200">
              Booking Confirmation
            </span>
            <h3 className="text-xl font-bold">{title}</h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {isSuccess ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h4>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-gray-900">{formData.fullName || 'Traveler'}</span>! Your itinerary confirmation has been sent to <span className="font-semibold text-gray-900">{formData.email || 'your email'}</span>.
              </p>
              <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between font-semibold text-sky-900">
                  <span>Package:</span>
                  <span>{title}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Travelers:</span>
                  <span>{guests} Person(s)</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Date:</span>
                  <span>{travelDate}</span>
                </div>
                <div className="flex justify-between ...">
                  <span className="font-semibold">Trip Cost:</span>
                  <span className="font-bold text-sky-600">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                onClick={resetAndClose}
                className="mt-4 px-8 py-3 bg-sky-600 text-white font-bold rounded-2xl shadow-md hover:bg-sky-700 transition-all"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Overview Details */}
              {selectedPackage && (
                <div className="flex items-center gap-4 p-4 bg-sky-50/60 rounded-2xl border border-sky-100">
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="space-y-1 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-gray-600 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-sky-600" />
                      <span>{selectedPackage.location}</span>
                      <span>•</span>
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      <span>{selectedPackage.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{selectedPackage.rating} Rating</span>
                    </div>
                    <p className="text-gray-500 text-xs line-clamp-1">{selectedPackage.description}</p>
                  </div>
                </div>
              )}

              {/* Form Inputs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Departure Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Guests Count Selector */}
              <div>
                <div className="grid grid-cols-2 gap-4 mb-6">

                  <div className="rounded-2xl bg-slate-50 p-4">

                    <p className="text-xs text-slate-500">

                      Travelers

                    </p>

                    <h3 className="text-lg font-bold mt-1">

                      👥 {searchData?.travelers}

                    </h3>

                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">

                    <p className="text-xs text-slate-500">

                      Duration

                    </p>

                    <h3 className="text-lg font-bold mt-1">

                      🗓 {selectedTrip?.duration}

                    </h3>

                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">

                    <p className="text-xs text-slate-500">

                      Transport

                    </p>

                    <h3 className="text-lg font-bold mt-1">

                      🚆 {selectedTrip?.transport}

                    </h3>

                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">

                    <p className="text-xs text-slate-500">

                      Hotel

                    </p>

                    <h3 className="text-lg font-bold mt-1">

                      🏨 {selectedTrip?.hotel}

                    </h3>

                  </div>

                </div>

              </div>

              {/* Total Calculation Card */}
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 font-medium">Total Trip Cost: ₹{basePrice.toLocaleString()}</span>
                  <div className="text-xl font-black text-sky-600 mt-0.5">
                    Total: ₹{totalPrice.toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Best Price Match</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                <span>Book This Trip</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
