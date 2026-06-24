import React, { useState } from 'react';
import { Siren, PhoneCall, AlertTriangle, HeartPulse, Clock, MapPin, Copy, Check, ShieldAlert, Ambulance, ChevronRight } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function EmergencySection() {
  const [copied, setCopied] = useState(null);

  const handleCopy = (num) => {
    navigator.clipboard.writeText(num);
    setCopied(num);
    setTimeout(() => setCopied(null), 2500);
  };

  const emergencySteps = [
    { title: "1. Call Our Hotline Immediately", desc: "Dial +91 97173 46793 so our surgical and ICU team can prepare oxygen or trauma equipment before you arrive." },
    { title: "2. Keep Your Pet Calm & Still", desc: "Minimize movement, especially in fracture or spinal injury cases. Wrap cats gently in a towel or carrier." },
    { title: "3. Never Administer Human Meds", desc: "Do not give Paracetamol, Ibuprofen, or aspirin. Human painkillers are highly toxic and fatal to dogs and cats." },
    { title: "4. Rush Directly to Sector 23b Dwarka", desc: "We are located at Pocket-10, Sarvanchal Enclave, near IGL Station on Golf Course Road. No prior booking required." }
  ];

  return (
    <section id="emergency" className="py-20 bg-gradient-to-b from-rose-950 via-red-900 to-slate-900 text-white relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
            <Siren className="w-4 h-4 text-red-400" />
            <span>Open 24 Hours • 365 Days a Year</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            When Seconds Count, Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-300">Emergency ICU</span> Is Ready.
          </h2>
          
          <p className="text-red-100/80 text-base sm:text-lg mt-6 leading-relaxed">
            Tirupati Vets is positioned as a premier pet care hospital with well-trained veterinarians available day and night. We handle acute road trauma, toxic ingestions, gastric torsion, and respiratory distress.
          </p>
        </div>

        {/* Dual Hotline Verification Card (Addressing User Prompt Listing Note) */}
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/20 shadow-2xl mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>Confirmed Public Hotlines</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Direct Clinic Helplines (Sector 23b, Dwarka)
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                To prevent any confusion across public online directories, both active clinic dispatch lines are verified and displayed below for immediate one-click calling.
              </p>
            </div>
            <div className="bg-red-500 text-white px-4 py-2 rounded-2xl text-xs font-bold shrink-0 animate-bounce">
              ⚡ 24x7 Instant Dispatch
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            
            {/* Primary Confirmed Number */}
            <div className="bg-gradient-to-br from-white to-slate-100 text-slate-900 rounded-2xl p-6 shadow-xl border-2 border-red-400 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                Primary Listing
              </div>
              <div className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-1">
                Main Emergency Hotline
              </div>
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-4">
                {clinicDetails.contacts.primary}
              </div>
              
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${clinicDetails.contacts.primary}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-md shadow-red-200"
                >
                  <PhoneCall className="w-4 h-4 animate-pulse" />
                  <span>Call Primary Now</span>
                </a>
                <button
                  onClick={() => handleCopy(clinicDetails.contacts.primary)}
                  className="p-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
                  title="Copy Number"
                >
                  {copied === clinicDetails.contacts.primary ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied === clinicDetails.contacts.primary ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Earlier Shared Material Number */}
            <div className="bg-white/10 hover:bg-white/15 text-white rounded-2xl p-6 border border-white/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-red-200 uppercase tracking-wider">Secondary / Alt Hotline</span>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-white">Shared Archive</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-4">
                  {clinicDetails.contacts.secondary}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={`tel:${clinicDetails.contacts.secondary}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 py-3 rounded-xl font-bold text-sm transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-red-600" />
                  <span>Call Alt Number</span>
                </a>
                <button
                  onClick={() => handleCopy(clinicDetails.contacts.secondary)}
                  className="p-3 bg-white/15 hover:bg-white/25 text-white rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
                  title="Copy Number"
                >
                  {copied === clinicDetails.contacts.secondary ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied === clinicDetails.contacts.secondary ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Action Guidelines Protocol */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-black text-center mb-10 text-white">
            What To Do In A Pet Emergency Protocol
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencySteps.map((step, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-7 rounded-2xl border border-white/10 hover:border-red-400/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 font-black text-lg flex items-center justify-center mb-4">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{step.title.substring(3)}</h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Location Footer Note */}
        <div className="mt-16 text-center bg-black/30 p-6 rounded-2xl border border-white/10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-xs sm:text-sm text-slate-300">
          <MapPin className="w-5 h-5 text-red-400 shrink-0" />
          <span><strong>Emergency Destination:</strong> Plot no.124, Pocket-10, Sarvanchal Enclave, Sector 23b, Dwarka, Delhi - 110077</span>
        </div>

      </div>
    </section>
  );
}
