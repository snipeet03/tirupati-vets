import React from 'react';
import { ShieldPlus, Phone, MapPin, Mail, Clock, Heart } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                <ShieldPlus className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Tirupati <span className="text-indigo-400">Vets</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Premier 24x7 veterinary clinic and pet care hospital in Dwarka, Delhi. Offering more than 30 years of clinical excellence, sterile surgical facilities, and immediate trauma support.
            </p>

            <div className="pt-2 text-xs text-emerald-400 font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Open 24 Hours / 24x7 Throughout The Year</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold tracking-wider uppercase text-xs">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#emergency" className="hover:text-white transition-colors">Emergency Care</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">Facilities</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold tracking-wider uppercase text-xs">Our Specialities</h4>
            <ul className="space-y-2 text-slate-400 text-xs">
              <li><a href="#services" className="hover:text-white transition-colors">24x7 Emergency Trauma</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Puppy & Kitten OPD</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Vaccination Schedules</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Soft Tissue & Orthopedic OT</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Digital X-Ray & Ultrasound</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hygienic Pet Spa Grooming</a></li>
            </ul>
          </div>

          {/* Col 4: Confirmed Helplines & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold tracking-wider uppercase text-xs">Clinic Hotlines</h4>
            
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-indigo-400 font-semibold uppercase">Primary Dispatch Line</div>
                <a href={`tel:${clinicDetails.contacts.primary}`} className="text-sm font-bold text-white hover:underline block mt-0.5">
                  {clinicDetails.contacts.primary}
                </a>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Shared Record Archive Line</div>
                <a href={`tel:${clinicDetails.contacts.secondary}`} className="text-sm font-bold text-slate-200 hover:underline block mt-0.5">
                  {clinicDetails.contacts.secondary}
                </a>
              </div>
            </div>

            <div className="text-xs text-slate-400 leading-relaxed pt-1">
              📍 <strong>Location:</strong> Pocket-10, Sarvanchal Enclave, Plot no.124, Golf Course Rd, Sector 23b, Dwarka, Delhi - 110077
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Tirupati Vets Pet Care Hospital. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with modern veterinary design inspired by</span>
            <span className="text-indigo-400 font-bold">Vetic aesthetic</span>
            <span>& care.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
