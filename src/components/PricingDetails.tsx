import React from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { PricingPlan } from '../types';
import { Check } from 'lucide-react';

interface PricingDetailsProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingDetails: React.FC<PricingDetailsProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Outer Banner Wrap */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-400 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl overflow-hidden relative">
        
        {/* Background Origami Paper Plane Decorative Graphics on Left */}
        <div className="absolute left-0 bottom-0 w-72 h-72 pointer-events-none opacity-25 hidden lg:block">
          <svg viewBox="0 0 200 200" className="w-full h-full text-white">
            <polygon points="20,160 180,40 100,180" fill="currentColor" />
            <polygon points="180,40 140,190 100,180" fill="currentColor" opacity="0.7" />
          </svg>
        </div>

        {/* Section Header */}
        <div className="mb-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <svg viewBox="0 0 100 100" className="w-7 h-7 transform -rotate-12 fill-current">
              <path d="M10 50 L90 10 L60 90 L45 55 Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wider uppercase">
              PRICING DETAILS
            </h2>
            <p className="text-sky-100 text-sm mt-0.5">
              Transparent tier options tailored to your journey
            </p>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`relative bg-white rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'ring-4 ring-sky-300 shadow-2xl transform lg:-translate-y-2 z-20'
                    : 'shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Most Popular Ribbon Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-sky-600 text-white text-[11px] font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-md border border-sky-400">
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Plan Name & Subtitle */}
                  <div className="text-center pb-4 border-b border-gray-100">
                    <h3 className="text-xl font-extrabold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 min-h-[32px] flex items-center justify-center">
                      {plan.subtitle}
                    </p>

                    {/* Price */}
                    <div className="mt-4">
                      <div className="text-3xl sm:text-4xl font-black text-sky-600">
                        ${plan.price}
                      </div>
                      <span className="text-xs text-gray-400 font-medium">Per Person</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="py-6 space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                        <Check className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Select Plan Button */}
                <div className="pt-2">
                  <button
                    id={`select-plan-btn-${plan.id}`}
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all active:scale-95 shadow-sm ${
                      isPopular
                        ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-md hover:shadow-lg'
                        : 'bg-gray-50 hover:bg-sky-50 text-sky-600 border border-sky-200'
                    }`}
                  >
                    Select Plan
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
};
