import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Copy, Check, ExternalLink, Calendar } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function ContactUs({ onOpenBooking }) {
  const [formData, setFormData] = useState({ name: '', phone: '', petName: '', petType: 'Dog', service: 'General Consultation', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const handleCopy = (num) => {
    navigator.clipboard.writeText(num);
    setCopied(num);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full">
            Visit Our Hospital
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
            Contact Us & Clinic Location
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4">
            We are conveniently located near IGL Station on Golf Course Road in Sector 23b, Dwarka. Open 24 hours every day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Address & Helplines Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-indigo-600">
                <MapPin className="w-6 h-6" />
                <h3 className="text-lg font-black text-slate-900">Clinic Address</h3>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed font-medium">
                {clinicDetails.location.address}.
              </p>
              <div className="text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200/80">
                📌 <strong>Landmark:</strong> {clinicDetails.location.landmarks}
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-7 rounded-3xl bg-emerald-50/70 border border-emerald-200/80 shadow-sm space-y-3">
              <div className="flex items-center gap-3 text-emerald-700">
                <Clock className="w-6 h-6" />
                <h3 className="text-lg font-black text-slate-900">Hospital Working Hours</h3>
              </div>
              <div className="text-sm font-extrabold text-emerald-950">
                🟢 {clinicDetails.hours.display}
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {clinicDetails.hours.subtext}
              </p>
            </div>

            {/* Helplines Card */}
            <div className="p-7 rounded-3xl bg-indigo-950 text-white shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-300">
                  <Phone className="w-5 h-5" />
                  <h3 className="text-base font-black text-white">Confirmed Helplines</h3>
                </div>
                <span className="text-[10px] bg-indigo-800 px-2 py-0.5 rounded text-indigo-200 font-bold uppercase">24x7 Active</span>
              </div>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/10 border border-white/15">
                  <div>
                    <div className="text-[10px] text-indigo-300 font-bold uppercase">Primary Snapshot Listing</div>
                    <a href={`tel:${clinicDetails.contacts.primary}`} className="text-base font-bold text-white hover:underline">
                      {clinicDetails.contacts.primary}
                    </a>
                  </div>
                  <button onClick={() => handleCopy(clinicDetails.contacts.primary)} className="p-2 bg-white/15 hover:bg-white/25 rounded-lg text-xs font-bold">
                    {copied === clinicDetails.contacts.primary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Earlier Shared Listing</div>
                    <a href={`tel:${clinicDetails.contacts.secondary}`} className="text-base font-bold text-slate-200 hover:underline">
                      {clinicDetails.contacts.secondary}
                    </a>
                  </div>
                  <button onClick={() => handleCopy(clinicDetails.contacts.secondary)} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold">
                    {copied === clinicDetails.contacts.secondary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-indigo-300/80 text-center pt-1">
                Both numbers are active for emergency admissions and OPD booking.
              </p>
            </div>

          </div>

          

        </div>

        {/* Simulated Map Banner */}
        <div className="mt-16 rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md relative h-80 flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
          
          <div className="relative text-center p-8 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 max-w-lg mx-4">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3 animate-pulse">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-black text-slate-900">Interactive Map View Simulation</h4>
            <p className="text-xs text-slate-600 mt-1 mb-4">
              {clinicDetails.location.address}
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(clinicDetails.location.address)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs transition-colors shadow-sm"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
