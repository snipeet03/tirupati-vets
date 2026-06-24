export const clinicDetails = {
  name: "Tirupati Vets",
  tagline: "24x7 Veterinary Clinic & Pet Care Hospital",
  location: {
    address: "Pocket-10, Sarvanchal Enclave, Plot no.124, Golf Course Rd, near IGL station, Sector 23b, Dwarka, Delhi, 110077",
    area: "Sector 23b, Dwarka, New Delhi",
    pin: "110077",
    landmarks: "Near IGL Station, Golf Course Road"
  },
  contacts: {
    primary: "+91 97173 46793",
    secondary: "+91 98107 47823",
    whatsapp: "919717346793",
    email: "care@tirupativets.in"
  },
  hours: {
    display: "Open 24 Hours / 24x7 throughout the year",
    subtext: "Including Sundays & National Holidays (365 Days Emergency Support)"
  },
  experience: "More than 30 Years of Excellence",
  overview: "Tirupati Vets is a trusted 24x7 veterinary clinic in Sector-23, Dwarka, Delhi. With an experienced team of vets, a fully equipped hospital, and emergency services available throughout the year, we provide dedicated care for your pet’s health and well-being.",
  stats: [
    { label: "Years Experience", value: "30+", icon: "Award", desc: "Decades of trusted veterinary care in Delhi" },
    { label: "Emergency Support", value: "24x7", icon: "Clock", desc: "Always open, day or night, 365 days a year" },
    { label: "Happy Pets Treated", value: "50,000+", icon: "Heart", desc: "Dogs, cats, birds & exotic companion animals" },
    { label: "Expert Vet Doctors", value: "Multi-Speciality", icon: "Stethoscope", desc: "Well-trained compassionate medical team" }
  ],
  keyFeatures: [
    { title: "24x7 Availability", desc: "Round-the-clock emergency and trauma support throughout the year.", icon: "ShieldAlert" },
    { title: "Well-Trained Team", desc: "Experienced veterinary surgeons and empathetic nursing staff.", icon: "Users" },
    { title: "30+ Years Legacy", desc: "Proven clinical excellence and deep community trust in Delhi NCR.", icon: "Medal" },
    { title: "Fully Equipped Hospital", desc: "Comprehensive in-patient wards, sterile OT, and isolation units.", icon: "Building2" },
    { title: "Advanced Equipment", desc: "State-of-the-art digital radiography, ultrasound, and pathology lab.", icon: "Activity" },
    { title: "Emergency Positioning", desc: "Immediate triage protocol for critical pet injuries and toxic ingestion.", icon: "Siren" }
  ],
  services: [
    {
      id: "emergency",
      title: "24x7 Emergency & Critical Care",
      desc: "Immediate life-saving intervention for trauma, poisoning, severe breathlessness, and acute surgical emergencies.",
      icon: "Siren",
      badge: "Available 24x7",
      color: "from-red-500 to-rose-600",
      details: ["Trauma & Accident Care", "Oxygen Therapy & ICU Cage", "Emergency Blood Transfusion", "Poisoning Triage"]
    },
    {
      id: "consultation",
      title: "General & Specialist Consultation",
      desc: "Routine wellness exams, pediatric kitten/puppy checkups, geriatric pet care, and dietary counseling.",
      icon: "Stethoscope",
      badge: "OPD Daily",
      color: "from-blue-500 to-indigo-600",
      details: ["Complete Physical Examination", "Nutritional Planning", "Skin & Coat Dermatology", "Behavioral Consults"]
    },
    {
      id: "vaccination",
      title: "Vaccination & Deworming",
      desc: "Essential preventive immunizations adhering to international veterinary protocols to protect against deadly viruses.",
      icon: "ShieldCheck",
      badge: "Preventive Care",
      color: "from-teal-500 to-emerald-600",
      details: ["Anti-Rabies & DHPPi", "Feline Tricat & Leukemia", "Schedule Reminder System", "Deworming & Anti-Tick"]
    },
    {
      id: "surgery",
      title: "Advanced Surgery & Operation Theatre",
      desc: "Fully sterile surgical suite with modern gas anesthesia and multi-parameter vital monitors for safe procedures.",
      icon: "Scissors",
      badge: "Sterile OT",
      color: "from-purple-500 to-violet-600",
      details: ["Spaying & Neutering", "Orthopedic Fracture Repair", "Soft Tissue & Tumor Surgery", "Dental Scaling & Extraction"]
    },
    {
      id: "diagnostics",
      title: "In-House Diagnostics & Lab",
      desc: "Rapid blood hematology, biochemistry, digital X-rays, and ultrasound imaging for precise and timely diagnosis.",
      icon: "Microscope",
      badge: "Instant Results",
      color: "from-amber-500 to-orange-600",
      details: ["Digital Radiography (X-Ray)", "Color Doppler Ultrasound", "CBC & Serum Biochemistry", "Urinalysis & Cytology"]
    },
    {
      id: "inpatient",
      title: "In-Patient Hospitalization",
      desc: "Comfortable, climate-controlled recovery wards with continuous veterinary monitoring and dedicated IV fluid therapy.",
      icon: "BedDouble",
      badge: "Monitored Care",
      color: "from-sky-500 to-cyan-600",
      details: ["Separate Dog & Cat Wards", "Infectious Isolation Unit", "Round-the-clock Nursing", "Post-Op Recovery Cages"]
    },
    {
      id: "grooming",
      title: "Medical Grooming & Spa",
      desc: "Hygienic baths, tick/flea medicated dips, nail clipping, and fur styling performed gently by skilled groomers.",
      icon: "Sparkles",
      badge: "Gentle Care",
      color: "from-pink-500 to-rose-500",
      details: ["Medicated Anti-Tick Bath", "Breed-Specific Haircuts", "Ear Cleaning & Nail Trim", "De-shedding Treatments"]
    },
    {
      id: "pharmacy",
      title: "24x7 Pet Pharmacy & Diet",
      desc: "Fully stocked in-house dispensary offering prescription medicines, supplements, and veterinary prescription diets.",
      icon: "Pill",
      badge: "Always Open",
      color: "from-indigo-500 to-purple-600",
      details: ["Prescription Medicines", "Royal Canin & Hill's Prescription", "Nutritional Supplements", "First-Aid Pet Supplies"]
    }
  ],
  facilities: [
    {
      title: "Modern Sterile Operation Theatre",
      desc: "Equipped with advanced Isoflurane anesthesia machines, cardiac vital monitors, and electrosurgical cautery unit.",
      image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
      category: "Surgical Suite"
    },
    {
      title: "Advanced Digital Imaging Suite",
      desc: "High-definition X-ray machines and diagnostic ultrasound enabling non-invasive internal organs evaluation.",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      category: "Diagnostics"
    },
    {
      title: "Dedicated ICU & Oxygen Wards",
      desc: "Specialized nebulization units and temperature-regulated ICU cages for pets recovering from acute respiratory distress.",
      image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80",
      category: "Critical Care"
    },
    {
      title: "Stress-Free Consultation Rooms",
      desc: "Hygienic, odor-free examination rooms designed to keep dogs and cats relaxed during veterinary visits.",
      image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80",
      category: "Outpatient"
    },
    {
      title: "Automated Pathology Laboratory",
      desc: "In-house blood chemistry analyzers delivering complete organ function reports within 15 minutes.",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
      category: "Laboratory"
    },
    {
      title: "Hygienic Pet Grooming Studio",
      desc: "Stainless steel tubs, warm water hydro-surge showers, and low-noise dryers tailored for sensitive pets.",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
      category: "Wellness Spa"
    }
  ],
  gallery: [
    { id: 1, title: "Dr. Examining Golden Retriever", category: "Consultation", image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "State-of-the-Art Surgical Care", category: "Surgery", image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Gentle Kitten Pediatric Checkup", category: "Happy Pets", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Hygienic In-Patient Ward", category: "Facilities", image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Happy Husky After Spa Grooming", category: "Grooming", image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80" },
    { id: 6, title: "Advanced Diagnostic Lab Analysis", category: "Facilities", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80" },
    { id: 7, title: "Puppy Vaccination & Immunity", category: "Consultation", image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80" },
    { id: 8, title: "Dedicated Emergency Triage", category: "Emergency", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80" }
  ],
  testimonials: [
    {
      name: "Rohan Sharma",
      pet: "Bruno (Labrador)",
      area: "Sector 22, Dwarka",
      rating: 5,
      text: "Tirupati Vets saved my Bruno's life during a midnight gastric torsion emergency. The doctors were at the clinic within minutes, surgery was flawless, and the 24x7 ICU care was world-class. Truly 30+ years of expertise!"
    },
    {
      name: "Priyanka Mehta",
      pet: "Simba (Persian Cat)",
      area: "Sector 23B, Dwarka",
      rating: 5,
      text: "We have been coming here for 8 years. The clinic is extremely hygienic, just like modern hospitals. The staff is so gentle with vaccinations and grooming. Highly recommended for pet parents in Dwarka!"
    },
    {
      name: "Ankit Verma",
      pet: "Rocky (Beagle)",
      area: "Golf Course Rd, Delhi",
      rating: 5,
      text: "Having a 24x7 pet hospital right near IGL station in Sector 23 is a blessing. Whether I call +91 97173 46793 or their senior vet line, they always answer promptly. Transparent pricing and ethical treatment."
    },
    {
      name: "Sneha Kapoor",
      pet: "Coco (Shih Tzu)",
      area: "Sarvanchal Enclave",
      rating: 5,
      text: "The grooming team is fantastic! Coco used to be terrified of baths, but the groomers at Tirupati Vets handled him with so much patience and care. Plus the doctors did a thorough skin checkup."
    }
  ],
  faqs: [
    {
      q: "Are you genuinely open 24 hours every day?",
      a: "Yes! Tirupati Vets operates 24 hours a day, 7 days a week, 365 days a year. Our emergency veterinary doctors and nursing staff are available round the clock for urgent trauma, surgeries, and intensive care."
    },
    {
      q: "Which contact number should I call for emergencies?",
      a: "You can reach us immediately at +91 97173 46793 (our primary confirmed 24x7 helpline) or +91 98107 47823. Both numbers connect directly to our clinic desk in Sector 23b, Dwarka."
    },
    {
      q: "Do I need an appointment for emergency visits?",
      a: "No appointment is needed for emergencies. If your pet is experiencing critical symptoms (accidents, bleeding, seizure, difficulty breathing, poisoning), please bring them directly to our hospital at Pocket-10, Sarvanchal Enclave."
    },
    {
      q: "What diagnostic facilities are available at the clinic?",
      a: "We are a fully equipped hospital with state-of-the-art digital X-rays, Doppler ultrasound, ECG, and an automated pathology lab providing instant blood test results (CBC, LFT, KFT) within minutes."
    },
    {
      q: "Do you offer pet grooming and vaccination packages?",
      a: "Yes, we provide comprehensive preventive healthcare including kitten/puppy vaccination schedules, deworming, microchipping, and hygienic breed-specific spa grooming."
    }
  ]
};
