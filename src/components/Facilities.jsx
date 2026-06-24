import React from 'react';
import { Building2, Sparkles, CheckCircle2 } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Facilities() {
  return (
    <section id="facilities" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-100 px-3.5 py-1.5 rounded-full">
            Infrastructure & Equipment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
            Designed Like A Modern Hospital For Maximum Safety
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Our clinic description emphasizes state-of-the-art equipment, fully equipped surgical suites, and sterile recovery wards ensuring optimal clinical outcomes.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicDetails.facilities.map((fac, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-indigo-700 shadow-sm">
                  {fac.category}
                </div>
              </div>

              {/* Text */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {fac.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {fac.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 pt-3 border-t border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>ISO Hygienic Sanitization Protocol</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
