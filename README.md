# 🐾 Tirupati Vets - Complete React Web Application

Welcome to the production-grade React web application for **Tirupati Vets**, Dwarka's premier 24x7 Veterinary Clinic & Pet Care Hospital. Built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**, drawing design inspiration from modern pet healthcare leaders like *Vetic.in*.

---

## 🌟 Key Highlights & Design Alignment

1. **Light & Airy Aesthetic**: Designed with clean typography, soft pastel lilac/blue gradient backgrounds, crisp white cards, and warm medical/veterinary accent colors (Indigo, Rose Red for emergency, Emerald Green for 24x7 indicators).
2. **Dual Hotline Verification System**: Directly resolves conflicting public directory snapshots by clearly displaying both verified hotlines:
   - **Primary 24x7 Dispatch**: `+91 97173 46793`
   - **Shared Archive Helpline**: `+91 98107 47823`
   - Includes **One-Click Copy** to clipboard and **Click-to-Call** (`tel:`) support.
3. **Dedicated Emergency Positioning**: Prominent 🚨 **24x7 Emergency ICU & Surgery** banner, pulsing status indicators, and clear trauma guidelines (Poisoning triage, oxygen therapy, accident stabilization).
4. **Interactive Triage Quiz**: An integrated *Pet Symptom Checker* allowing pet parents to select active symptoms (bleeding, breathlessness, vomiting, limping) and receive instant advice on whether to rush to the hospital.
5. **Comprehensive Service Grid**: 8 structured medical specialities with bulleted treatments and direct booking triggers.
6. **Instant Appointment Scheduler**: Pop-up modal allowing users to reserve OPD slots with instant confirmation.

---

## 📂 Project Structure

```bash
tirupati-vets/
├── index.html                  # SEO optimized entry HTML with meta descriptions
├── public/
│   └── favicon.svg             # Veterinary cross & paw favicon
├── src/
│   ├── data/
│   │   └── clinicData.js       # Centralized business info, hours, services & FAQs
│   ├── components/
│   │   ├── TopBar.jsx          # Top pulsing emergency notification banner
│   │   ├── Navbar.jsx          # Sticky header with hotline dropdown & mobile menu
│   │   ├── Hero.jsx            # Vetic inspired hero with verified homepage overview
│   │   ├── StatsBar.jsx        # 4 trust pillars (30+ Yrs, 24x7, 50k+ Pets)
│   │   ├── AboutUs.jsx         # 30+ year hospital legacy in Sector 23b Dwarka
│   │   ├── ServicesGrid.jsx    # 8 holistic pet healthcare service cards
│   │   ├── EmergencySection.jsx# Emergency trauma protocol & number verification
│   │   ├── Facilities.jsx      # Hospital equipment & sterile ward showcase
│   │   ├── SymptomChecker.jsx  # Interactive symptom triage evaluation tool
│   │   ├── Gallery.jsx         # Filterable photo tour of clinic infrastructure
│   │   ├── Testimonials.jsx    # Pet parent reviews & FAQ accordions
│   │   ├── ContactUs.jsx       # Address, inquiry form & interactive map simulation
│   │   ├── BookingModal.jsx    # Real-time appointment scheduling pop-up
│   │   └── Footer.jsx          # Multi-column footer with legal disclaimers
│   ├── App.jsx                 # Main state controller & layout wrapper
│   ├── index.css               # Tailwind CSS v4 base & custom animations
│   └── main.jsx                # React DOM root entry
├── vite.config.js              # Vite configuration with @tailwindcss/vite plugin
└── package.json                # Dependencies (react, lucide-react, tailwindcss)
```

---

## 📍 Clinic Information Reference

- **Business Name**: Tirupati Vets
- **Business Type**: Veterinary clinic / pet care hospital
- **Location**: Pocket-10, Sarvanchal Enclave, Plot no.124, Golf Course Rd, near IGL station, Sector 23b, Dwarka, Delhi, 110077
- **Hours**: Open 24 hours / 24x7 throughout the year (365 Days)
- **Primary Confirmed Number**: `+91 97173 46793`
- **Secondary Shared Number**: `+91 98107 47823`
- **Homepage Overview**: *"Tirupati Vets is a trusted 24x7 veterinary clinic in Sector-23, Dwarka, Delhi. With an experienced team of vets, a fully equipped hospital, and emergency services available throughout the year, we provide dedicated care for your pet’s health and well-being."*

---

## 🚀 Getting Started & Running Locally

Navigate to the project directory and launch the Vite development server:

```bash
cd tirupati-vets
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```
