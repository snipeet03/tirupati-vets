import React from 'react';
import { Calendar, PhoneCall, ShieldCheck, HeartPulse, Sparkles, MapPin, ArrowRight, Star, Clock } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-purple-50/30 to-white pt-8 pb-16 md:pt-16 md:pb-24 border-b border-slate-100">
      
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Pills Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                Open 24 Hours • 24x7 Emergency
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                30+ Years Legacy
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Human-Grade <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Healthcare</span> For Your Beloved Pets.
            </h1>

            {/* Suggested Homepage Text */}
            <div className="p-5 rounded-2xl bg-white/80 backdrop-blur-sm border border-indigo-100/80 shadow-md shadow-indigo-100/50 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
              <p className="font-medium text-slate-800">
                "{clinicDetails.overview}"
              </p>
            </div>

            {/* Location Pill */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Pocket-10, Sarvanchal Enclave, Golf Course Rd, Sector 23b, Dwarka, Delhi</span>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-8 py-4 rounded-2xl font-extrabold text-base shadow-lg shadow-indigo-300 hover:shadow-xl hover:shadow-indigo-400 transition-all transform active:scale-95 group"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`tel:${clinicDetails.contacts.primary}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-700 px-7 py-3.5 rounded-2xl font-bold text-base transition-all"
              >
                <PhoneCall className="w-5 h-5 text-rose-600 animate-pulse" />
                <span>Emergency: {clinicDetails.contacts.primary}</span>
              </a>
            </div>

            {/* Trust Badges Row */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-2 sm:gap-4 text-slate-600 text-xs sm:text-sm font-semibold">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>Fully Equipped Hospital</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <span>State-of-the-Art OT</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                  <Clock className="w-4 h-4" />
                </div>
                <span>24x7 ICU Support</span>
              </div>
            </div>

          </div>

          {/* Right Column Visual (Inspired by Vetic Clean Showcase) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/5] sm:aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80"
                  alt="Veterinarian with golden retriever dog"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
              </div>

              {/* Floating Badge 1: Rating */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce duration-[3000ms]">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                  <Star className="w-6 h-6 fill-amber-400" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-slate-900">4.9 / 5.0 Rating</div>
                  <div className="text-[11px] text-slate-500 font-medium">Loved by Dwarka Pet Parents</div>
                </div>
              </div>

              {/* Floating Badge 2: Emergency ICU */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-8 bg-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-800 max-w-[260px]">
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                  <HeartPulse className="w-7 h-7 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400">Emergency Support</div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                    Ready for surgical & critical trauma cases 24x7.
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
