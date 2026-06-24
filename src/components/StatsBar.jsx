import React from 'react';
import { Award, Clock, Heart, Stethoscope } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

const iconMap = {
  Award: Award,
  Clock: Clock,
  Heart: Heart,
  Stethoscope: Stethoscope,
};

export default function StatsBar() {
  return (
    <section className="bg-white py-12 border-b border-slate-100 shadow-sm relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicDetails.stats.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon] || Award;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50/80 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-200 transition-all group flex items-start gap-4"
              >
                <div className="p-3.5 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200 group-hover:scale-110 transition-transform shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold text-indigo-700 mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {stat.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
