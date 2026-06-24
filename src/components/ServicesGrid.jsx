import React, { useState } from 'react';
import { Siren, Stethoscope, ShieldCheck, Scissors, Microscope, BedDouble, Sparkles, Pill, ChevronRight, Check } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

const iconMap = {
  Siren: Siren,
  Stethoscope: Stethoscope,
  ShieldCheck: ShieldCheck,
  Scissors: Scissors,
  Microscope: Microscope,
  BedDouble: BedDouble,
  Sparkles: Sparkles,
  Pill: Pill,
};

export default function ServicesGrid({ onSelectService }) {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="services" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full">
              Holistic Pet Healthcare
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
              Comprehensive Veterinary Services Under One Roof
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
              From preventive puppy vaccinations to complex surgeries and 24x7 emergency intensive care, our hospital in Dwarka provides end-to-end medical support.
            </p>
          </div>

          {/* Quick Emergency Callout */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 shrink-0">
            <div className="text-xs font-bold text-rose-800 uppercase tracking-wider">Need Urgent Trauma Care?</div>
            <div className="text-sm font-extrabold text-slate-900 mt-0.5">ICU & Doctor Team Ready 24x7</div>
            <a href={`tel:${clinicDetails.contacts.primary}`} className="inline-block mt-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-3 py-1.5 rounded-lg transition-colors">
              Call Hotline Now
            </a>
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicDetails.services.map((srv) => {
            const IconComp = iconMap[srv.icon] || Stethoscope;
            const isEmergency = srv.id === 'emergency';

            return (
              <div
                key={srv.id}
                className={`rounded-3xl p-7 border transition-all duration-300 flex flex-col justify-between group ${
                  isEmergency
                    ? 'bg-gradient-to-br from-rose-50 via-red-50/50 to-white border-rose-200 shadow-md hover:shadow-xl'
                    : 'bg-slate-50/80 hover:bg-white border-slate-200 hover:border-indigo-200 shadow-sm hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md bg-gradient-to-br ${srv.color} group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                      isEmergency ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-200/80 text-slate-700'
                    }`}>
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-2 leading-snug">
                    {srv.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {srv.desc}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-2 pt-4 border-t border-slate-200/60 mb-6">
                    {srv.details.map((dt, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <Check className={`w-3.5 h-3.5 ${isEmergency ? 'text-rose-600' : 'text-indigo-600'}`} />
                        <span>{dt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Button */}
                <button
                  onClick={() => onSelectService(srv.title)}
                  className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
                    isEmergency
                      ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-200'
                      : 'bg-white hover:bg-indigo-600 text-slate-700 hover:text-white border border-slate-200 hover:border-transparent shadow-sm'
                  }`}
                >
                  <span>Book {srv.title.split('&')[0]}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black">Not sure which service your pet needs?</h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Our veterinarians provide general OPD consultations every day. We will examine your pet and recommend the exact diagnostics or care protocol.
            </p>
          </div>
          <button
            onClick={() => onSelectService('General Consultation')}
            className="px-8 py-4 rounded-2xl bg-white hover:bg-indigo-50 text-indigo-900 font-black text-sm transition-transform hover:scale-105 shrink-0 shadow-lg"
          >
            Schedule General Checkup
          </button>
        </div>

      </div>
    </section>
  );
}
