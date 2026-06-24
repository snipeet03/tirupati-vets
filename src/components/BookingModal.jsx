import React, { useState } from 'react';
import { X, Calendar, Clock, Phone, CheckCircle2, HeartPulse } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function BookingModal({ isOpen, onClose, initialService }) {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    parentName: '',
    phone: '',
    petName: '',
    petType: 'Dog',
    service: initialService || 'General Consultation',
    date: new Date().toISOString().split('T')[0],
    time: 'Morning (10:00 AM - 1:00 PM)'
  });

  if (!isOpen) return null;

  const handleBook = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const resetAndClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 relative">
        
        {/* Top bar */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-indigo-200" />
            <div>
              <h3 className="font-black text-lg sm:text-xl">Book Hospital Visit</h3>
              <p className="text-[11px] text-indigo-100 uppercase tracking-wider">Tirupati Vets • Sector 23b Dwarka</p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === 1 ? (
          <form onSubmit={handleBook} className="p-6 sm:p-8 space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Rahul Mehta"
                  value={bookingData.parentName}
                  onChange={(e) => setBookingData({...bookingData, parentName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone *</label>
                <input
                  required
                  type="tel"
                  placeholder="98110 XXXXX"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pet Name</label>
                <input
                  type="text"
                  placeholder="e.g. Max"
                  value={bookingData.petName}
                  onChange={(e) => setBookingData({...bookingData, petName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Species</label>
                <select
                  value={bookingData.petType}
                  onChange={(e) => setBookingData({...bookingData, petType: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Bird</option>
                  <option>Other Exotic</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Select Service</label>
              <select
                value={bookingData.service}
                onChange={(e) => setBookingData({...bookingData, service: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option>General Consultation</option>
                <option>24x7 Emergency Care</option>
                <option>Vaccination & Deworming</option>
                <option>Advanced Surgery / OT</option>
                <option>Medical Grooming Spa</option>
                <option>Diagnostic Blood / X-Ray</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Preferred Date</label>
                <input
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Preferred Slot</label>
                <select
                  value={bookingData.time}
                  onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option>Morning (10 AM - 1 PM)</option>
                  <option>Afternoon (1 PM - 5 PM)</option>
                  <option>Evening (5 PM - 9 PM)</option>
                  <option>Midnight Emergency 24x7</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm shadow-lg shadow-indigo-200 transition-all"
              >
                Confirm Appointment Request
              </button>
            </div>

            <div className="text-[11px] text-slate-500 text-center leading-tight">
              ⚡ For critical emergency cases, bypass this form and call <strong>{clinicDetails.contacts.primary}</strong> directly.
            </div>

          </form>
        ) : (
          <div className="p-8 text-center space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl font-black text-slate-900">
              Appointment Scheduled!
            </h3>
            
            <p className="text-slate-600 text-sm leading-relaxed">
              Thank you, <strong>{bookingData.parentName}</strong>. We have reserved a slot for <strong>{bookingData.petName || 'your pet'}</strong> ({bookingData.petType}) for <strong>{bookingData.service}</strong> on <strong>{bookingData.date}</strong> ({bookingData.time}).
            </p>

            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 text-left text-xs space-y-1">
              <div>🏥 <strong>Location:</strong> Pocket-10, Sarvanchal Enclave, Sector 23b, Dwarka</div>
              <div>📞 <strong>Contact Desk:</strong> {clinicDetails.contacts.primary}</div>
            </div>

            <button
              onClick={resetAndClose}
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
