import React from 'react';
import { BOOKING_STEPS } from '../data/mockData';
import { MapPin, Package, CreditCard, Send, ArrowRight } from 'lucide-react';

export const HowToBook: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'map-pin':
        return <MapPin className="w-6 h-6 text-sky-600" />;
      case 'package':
        return <Package className="w-6 h-6 text-sky-600" />;
      case 'credit-card':
        return <CreditCard className="w-6 h-6 text-sky-600" />;
      case 'paper-plane':
        return <Send className="w-6 h-6 text-sky-600 transform rotate-45" />;
      default:
        return <MapPin className="w-6 h-6 text-sky-600" />;
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-900 tracking-wider uppercase inline-block relative">
          HOW TO BOOK
          <span className="block h-1 bg-sky-400 w-16 mx-auto mt-2 rounded-full" />
        </h2>
      </div>

      {/* Steps Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {BOOKING_STEPS.map((step, index) => (
          <div
            key={step.stepNumber}
            id={`booking-step-${step.stepNumber}`}
            className="flex flex-col items-center text-center relative group"
          >
            {/* Step Icon in Origami Fold Container */}
            <div className="relative mb-5 w-20 h-20 flex items-center justify-center">
              {/* Origami background polygon effect */}
              <div className="absolute inset-0 bg-sky-50 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform border border-sky-200/80 shadow-sm" />
              <div className="relative z-10 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-inner border border-sky-100">
                {getStepIcon(step.icon)}
              </div>
            </div>

            {/* Step Title & Description */}
            <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-sky-600 transition-colors">
              {step.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xs leading-relaxed">
              {step.description}
            </p>

            {/* Dotted Arrow Connector (Hidden on last step and on mobile) */}
            {index < BOOKING_STEPS.length - 1 && (
              <div className="hidden lg:flex absolute top-10 -right-6 transform translate-x-1/2 items-center text-sky-300">
                <div className="w-12 border-b-2 border-dashed border-sky-300" />
                <ArrowRight className="w-4 h-4 -ml-2 text-sky-400" />
              </div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
};
