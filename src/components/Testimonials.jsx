import React, { useState } from 'react';
import { Star, Quote, MessageCircleQuestion, ChevronDown } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function Testimonials() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Reviews Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-indigo-600 font-extrabold text-xs sm:text-sm uppercase tracking-widest bg-indigo-100 px-3.5 py-1.5 rounded-full">
            Community Love
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mt-4 tracking-tight">
            Trusted By Pet Parents Across Dwarka & Delhi NCR
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {clinicDetails.testimonials.map((test, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative flex flex-col justify-between">
              <Quote className="w-10 h-10 text-indigo-100 absolute top-6 right-6 pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  "{test.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-slate-900 text-sm sm:text-base">{test.name}</div>
                  <div className="text-xs font-semibold text-indigo-600 mt-0.5">Pet Parent of {test.pet}</div>
                </div>
                <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {test.area}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-indigo-600 text-xs font-black uppercase tracking-wider mb-2">
              <MessageCircleQuestion className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900">
              Got Questions? We Have Answers.
            </h3>
          </div>

          <div className="space-y-4">
            {clinicDetails.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all ${
                    isOpen ? 'bg-white border-indigo-300 shadow-md' : 'bg-white/60 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-indigo-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4 animate-in fade-in duration-150">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
