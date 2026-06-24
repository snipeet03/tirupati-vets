import React from 'react';
import { PhoneCall, Clock, MapPin, AlertCircle } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function TopBar({ onOpenEmergency }) {
  return (
    <div className="bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white text-xs sm:text-sm py-2 px-4 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="bg-black/20 px-2 py-0.5 rounded text-xs font-semibold tracking-wide uppercase">
            24x7 Emergency ICU
          </span>
          <span className="hidden md:inline">Open 365 Days throughout the year in Sector 23b, Dwarka</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${clinicDetails.contacts.primary.replace(/\s+/g, '')}`}
            className="flex items-center gap-1.5 bg-white text-red-600 hover:bg-red-50 font-bold px-3 py-1 rounded-full shadow-sm transition-all text-xs"
          >
            <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
            <span>Call Hotline: {clinicDetails.contacts.primary}</span>
          </a>
          <button
            onClick={onOpenEmergency}
            className="hidden lg:flex items-center gap-1 text-white/90 hover:text-white underline underline-offset-2 text-xs"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>View Emergency Protocol</span>
          </button>
        </div>
      </div>
    </div>
  );
}
