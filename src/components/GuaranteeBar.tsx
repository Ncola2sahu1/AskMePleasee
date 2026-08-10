import React from 'react';
import { GUARANTEES } from '../data/mockData';
import { Send, ShieldCheck, Headset, Briefcase } from 'lucide-react';

export const GuaranteeBar: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'plane':
        return <Send className="w-5 h-5 text-sky-600 transform rotate-45" />;
      case 'shield':
        return <ShieldCheck className="w-5 h-5 text-sky-600" />;
      case 'headset':
        return <Headset className="w-5 h-5 text-sky-600" />;
      case 'suitcase':
        return <Briefcase className="w-5 h-5 text-sky-600" />;
      default:
        return <Send className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {GUARANTEES.map((item) => (
          <div
            key={item.id}
            id={`guarantee-card-${item.id}`}
            className="bg-white rounded-2xl p-5 border border-sky-100/80 shadow-sm hover:shadow-md transition-all flex items-start gap-4 group"
          >
            {/* Origami Diamond Badge Container */}
            <div className="relative flex-shrink-0 w-12 h-12 flex items-center justify-center">
              {/* Origami background folded polygon */}
              <div className="absolute inset-0 bg-sky-50 rounded-xl transform rotate-6 group-hover:rotate-12 transition-transform border border-sky-200/60" />
              <div className="relative z-10">
                {getIcon(item.icon)}
              </div>
            </div>

            {/* Text details */}
            <div className="space-y-1">
              <h3 className="font-bold text-gray-900 text-sm leading-tight group-hover:text-sky-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 leading-snug">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
