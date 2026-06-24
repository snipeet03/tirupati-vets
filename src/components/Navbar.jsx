import React, { useState } from 'react';
import { Menu, X, Phone, Calendar, ShieldPlus, ChevronDown, Copy, Check, ExternalLink } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Navbar({ onOpenBooking }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [copiedNum, setCopiedNum] = useState(null);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Emergency Care', href: '#emergency', highlight: true },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const handleCopy = (num, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(num);
    setCopiedNum(num);
    setTimeout(() => setCopiedNum(null), 2000);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md sticky top-9 z-40 border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <ShieldPlus className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1">
                Tirupati <span className="text-indigo-600">Vets</span>
              </span>
              <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                Dwarka Pet Care Hospital • Est. 30+ Yrs
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  link.highlight
                    ? 'text-rose-600 bg-rose-50 hover:bg-rose-100'
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Phone Switcher Tooltip */}
            <div className="relative">
              <button
                onClick={() => setPhoneDropdownOpen(!phoneDropdownOpen)}
                onBlur={() => setTimeout(() => setPhoneDropdownOpen(false), 200)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-indigo-300 bg-slate-50 hover:bg-indigo-50/30 text-slate-700 text-sm font-medium transition-all"
              >
                <Phone className="w-4 h-4 text-indigo-600" />
                <span className="font-bold">{clinicDetails.contacts.primary}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${phoneDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {phoneDropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
                    Confirmed Public Helplines
                  </div>
                  
                  <div className="space-y-2">
                    <div className="p-2 rounded-xl bg-indigo-50/60 border border-indigo-100">
                      <div className="flex items-center justify-between text-xs font-semibold text-indigo-950 mb-1">
                        <span>Primary Listing Line</span>
                        <span className="bg-indigo-600 text-white text-[9px] px-1.5 py-0.5 rounded-full">Active</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <a href={`tel:${clinicDetails.contacts.primary}`} className="text-sm font-bold text-indigo-700 hover:underline">
                          {clinicDetails.contacts.primary}
                        </a>
                        <button
                          onClick={(e) => handleCopy(clinicDetails.contacts.primary, e)}
                          className="p-1.5 rounded-lg hover:bg-indigo-200/50 text-indigo-600 transition-colors"
                          title="Copy Number"
                        >
                          {copiedNum === clinicDetails.contacts.primary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1">
                        <span>Earlier Shared Line</span>
                        <span className="bg-slate-200 text-slate-700 text-[9px] px-1.5 py-0.5 rounded-full">Alt</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <a href={`tel:${clinicDetails.contacts.secondary}`} className="text-sm font-bold text-slate-800 hover:underline">
                          {clinicDetails.contacts.secondary}
                        </a>
                        <button
                          onClick={(e) => handleCopy(clinicDetails.contacts.secondary, e)}
                          className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors"
                          title="Copy Number"
                        >
                          {copiedNum === clinicDetails.contacts.secondary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 text-[10px] text-slate-400 text-center leading-tight pt-1 border-t border-slate-100">
                    Both numbers connect directly to Sector 23b Clinic desk.
                  </div>
                </div>
              )}
            </div>

            {/* Book Appointment CTA */}
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 transition-all transform active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100">
            <a
              href={`tel:${clinicDetails.contacts.primary}`}
              className="flex items-center justify-center gap-1.5 bg-rose-50 text-rose-600 py-2 rounded-xl text-xs font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{clinicDetails.contacts.primary}</span>
            </a>
            <a
              href={`tel:${clinicDetails.contacts.secondary}`}
              className="flex items-center justify-center gap-1.5 bg-slate-100 text-slate-700 py-2 rounded-xl text-xs font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{clinicDetails.contacts.secondary}</span>
            </a>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                  link.highlight ? 'text-rose-600 bg-rose-50 font-bold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Clinic Visit Online</span>
          </button>
        </div>
      )}
    </header>
  );
}
