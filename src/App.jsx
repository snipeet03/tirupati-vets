import React, { useState } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import AboutUs from './components/AboutUs';
import ServicesGrid from './components/ServicesGrid';
import EmergencySection from './components/EmergencySection';
import Facilities from './components/Facilities';
import SymptomChecker from './components/SymptomChecker';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import { PhoneCall, Calendar, Siren } from 'lucide-react';
import { clinicDetails } from './data/clinicData';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('General Consultation');

  const handleOpenBookingWithService = (serviceName) => {
    setSelectedService(serviceName);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-indigo-600 selection:text-white">
      
      {/* Top Banner Alert */}
      <TopBar onOpenEmergency={() => {
        const el = document.getElementById('emergency');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Sticky Main Navigation */}
      <Navbar onOpenBooking={() => handleOpenBookingWithService('General Consultation')} />

      {/* Hero Section */}
      <main className="flex-1">
        <Hero onOpenBooking={() => handleOpenBookingWithService('General Consultation')} />
        
        <StatsBar />

        <AboutUs />

        <ServicesGrid onSelectService={handleOpenBookingWithService} />

        <EmergencySection />

        <Facilities />

        <SymptomChecker onOpenBooking={() => handleOpenBookingWithService('24x7 Emergency Care')} />

        <Gallery />

        <Testimonials />

        <ContactUs onOpenBooking={() => handleOpenBookingWithService('General Consultation')} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Call Emergency Floating Button */}
        <a
          href={`tel:${clinicDetails.contacts.primary}`}
          className="pointer-events-auto flex items-center gap-2 bg-gradient-to-r from-rose-600 to-red-600 text-white font-extrabold px-5 py-3.5 rounded-full shadow-2xl hover:shadow-red-500/50 transition-all transform hover:scale-105 group border-2 border-white"
        >
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <PhoneCall className="w-4 h-4 animate-bounce" />
          <span className="text-xs sm:text-sm">24x7 Hotline</span>
        </a>

        {/* Book Appointment Floating CTA */}
        <button
          onClick={() => handleOpenBookingWithService('General Consultation')}
          className="pointer-events-auto hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-indigo-600 text-white font-bold px-4 py-2.5 rounded-full shadow-xl transition-all text-xs border border-slate-700"
        >
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span>Quick Book</span>
        </button>

      </div>

      {/* Interactive Appointment Scheduler Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialService={selectedService}
      />

    </div>
  );
}
