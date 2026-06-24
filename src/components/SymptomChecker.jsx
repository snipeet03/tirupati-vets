import React, { useState } from 'react';
import { HelpCircle, AlertTriangle, CheckCircle, ArrowRight, RefreshCw, PhoneCall, Calendar } from 'lucide-react';
import { clinicDetails } from '../data/clinicData';

export default function SymptomChecker({ onOpenBooking }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult] = useState(null);

  const symptomsList = [
    { id: 'bleeding', label: 'Heavy bleeding or open wound trauma', critical: true },
    { id: 'breathing', label: 'Severe difficulty breathing or blue gums', critical: true },
    { id: 'poison', label: 'Ingested chocolate, rat poison, or toxic plant', critical: true },
    { id: 'seizure', label: 'Active seizures, tremors, or collapse', critical: true },
    { id: 'vomit', label: 'Repeated vomiting or diarrhea (>3 times today)', critical: false },
    { id: 'limp', label: 'Mild limping or stiffness after sleeping', critical: false },
    { id: 'scratch', label: 'Excessive ear scratching or mild skin rash', critical: false },
    { id: 'appetite', label: 'Skipped one meal but otherwise active', critical: false },
  ];

  const toggleSymptom = (id) => {
    if (selectedSymptoms.includes(id)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== id));
    } else {
      setSelectedSymptoms([...selectedSymptoms, id]);
    }
  };

  const handleAnalyze = () => {
    const hasCritical = selectedSymptoms.some(id => {
      const found = symptomsList.find(s => s.id === id);
      return found && found.critical;
    });

    if (hasCritical) {
      setResult('emergency');
    } else if (selectedSymptoms.length > 0) {
      setResult('opd');
    } else {
      setResult('none');
    }
  };

  const reset = () => {
    setSelectedSymptoms([]);
    setResult(null);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1 rounded-full text-xs font-bold text-indigo-200 uppercase tracking-widest mb-3">
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>Interactive Pet Triage Tool</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Not Sure If It’s An Emergency? Check Symptoms Below.
          </h2>
          <p className="text-indigo-200/80 text-sm sm:text-base mt-2">
            Select what your pet is experiencing right now for instant veterinary guidance.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl">
          
          {!result ? (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {symptomsList.map((sym) => {
                  const isSelected = selectedSymptoms.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      onClick={() => toggleSymptom(sym.id)}
                      className={`p-4 rounded-2xl text-left text-xs sm:text-sm font-semibold border-2 transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-950 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <span>{sym.label}</span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <CheckCircle className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-center">
                <button
                  onClick={handleAnalyze}
                  disabled={selectedSymptoms.length === 0}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>Evaluate Condition Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-200">
              
              {result === 'emergency' && (
                <div className="max-w-xl mx-auto space-y-5">
                  <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto animate-bounce">
                    <AlertTriangle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-rose-600">
                    🚨 Immediate Emergency Response Recommended!
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Based on the critical symptoms selected (bleeding, breathlessness, toxins, or collapse), your pet needs immediate veterinary intervention. Our 24x7 hospital is fully operational right now.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                    <a
                      href={`tel:${clinicDetails.contacts.primary}`}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4 animate-pulse" />
                      <span>Rush Call: {clinicDetails.contacts.primary}</span>
                    </a>
                    <button
                      onClick={reset}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Check Again</span>
                    </button>
                  </div>
                </div>
              )}

              {result === 'opd' && (
                <div className="max-w-xl mx-auto space-y-5">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">
                    🩺 Schedule An Outpatient Checkup
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    The symptoms selected are important but typically do not require midnight ICU admission. We advise scheduling a general consultation at our clinic in Sector 23b today.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                    <button
                      onClick={() => {
                        reset();
                        onOpenBooking();
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book OPD Appointment</span>
                    </button>
                    <button
                      onClick={reset}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Check Again</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
