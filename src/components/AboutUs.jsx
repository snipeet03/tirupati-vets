import React from 'react';
import { ShieldCheck, Users, Medal, Building2, Activity, Siren, CheckCircle2 } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

const iconMap = {
  ShieldAlert: Siren,
  Users: Users,
  Medal: Medal,
  Building2: Building2,
  Activity: Activity,
  Siren: Siren,
};

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-slate-50 border-b border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-100 px-3.5 py-1.5 rounded-full">
            About Our Hospital
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
            More Than 30 Years of Unwavering Dedication to Pet Healthcare
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Located in Sector 23b, Dwarka, Tirupati Vets has evolved into a benchmark for modern veterinary medicine, combining deep clinical experience with hospital-grade diagnostics.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80"
                  alt="Cute kitten care"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl">
                  <div className="text-4xl font-black">30+</div>
                  <div className="text-sm font-bold opacity-90 mt-1">Years of Clinical Excellence</div>
                  <p className="text-xs text-indigo-100 mt-2">Trusted by generations of pet parents across Delhi NCR.</p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-md">
                  <Siren className="w-8 h-8 text-rose-600 mb-3" />
                  <div className="text-lg font-extrabold text-slate-900">24x7 Emergency Care</div>
                  <p className="text-xs text-slate-500 mt-1">Ready for trauma, ICU hospitalization & acute surgeries.</p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
                  alt="Happy puppy checkup"
                  className="rounded-2xl shadow-lg w-full h-56 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text & Key Pillars */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
                A Fully Equipped Veterinary Hospital Inspired by Human Healthcare Standards
              </h3>
              <p className="text-slate-600 leading-relaxed text-base">
                We believe pets are family. That is why Tirupati Vets is built with sterile surgical suites, automated pathology labs, and dedicated isolation units. Our team of experienced doctors ensures that every furry patient gets accurate diagnostics and empathetic treatment.
              </p>
            </div>

            <div className="space-y-3.5">
              {[
                "Open 24 hours a day, 365 days a year without exception.",
                "Well-trained multidisciplinary team of veterinary surgeons.",
                "State-of-the-art equipment including digital X-Ray & Doppler Ultrasound.",
                "Separate calm in-patient wards for dogs and cats."
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-semibold text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-amber-900">Need immediate consultation or second opinion?</div>
                <div className="text-xs text-amber-800 mt-0.5">Visit us directly at Sarvanchal Enclave, Dwarka.</div>
              </div>
              <a
                href="#contact"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition-colors shrink-0"
              >
                Get Directions
              </a>
            </div>

          </div>

        </div>

        {/* Key Features Cards Grid */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">Why Choose Tirupati Vets</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinicDetails.keyFeatures.map((feat, idx) => {
              const IconComp = iconMap[feat.icon] || Medal;
              return (
                <div key={idx} className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 group-hover:bg-indigo-600 text-indigo-600 group-hover:text-white flex items-center justify-center transition-colors mb-5">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-2">{feat.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
