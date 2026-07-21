'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Activity,
  Thermometer,
  Shield,
  HeartPulse,
  Sparkles,
  Baby,
  Smile,
  Compass,
  FileText,
  ChevronRight,
  X,
  Stethoscope,
  Calendar,
  Phone,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  category: 'general' | 'chronic' | 'skin-allergy' | 'preventive';
  iconKey: string;
  details: {
    symptoms: string[];
    guidelines: string;
    prevention: string[];
  };
}

const servicesList: ServiceItem[] = [
  {
    id: "gen-consult",
    title: "General Physician Consultation",
    desc: "Comprehensive diagnostic assessment and consultation for overall family wellbeing.",
    category: "general",
    iconKey: "activity",
    details: {
      symptoms: ["Fatigue", "Mild pain", "General fatigue", "Vague health complaints"],
      guidelines: "Recommended once every 6 months for adults to establish baseline health tracking.",
      prevention: ["Eat a balanced diet", "Aim for 7-8 hours of sleep", "Monitor baseline metrics yearly"]
    }
  },
  {
    id: "fever-treat",
    title: "Fever Treatment",
    desc: "Accurate viral/bacterial diagnosis, monitoring, and fever relief pathways.",
    category: "general",
    iconKey: "thermometer",
    details: {
      symptoms: ["Chills", "Elevated body temperature", "Body aches", "Headaches"],
      guidelines: "Do not self-medicate with high-dose antibiotics. Visit Dr. Dua for proper blood evaluation.",
      prevention: ["Maintain proper hand hygiene", "Stay hydrated", "Avoid direct contact with sick individuals"]
    }
  },
  {
    id: "cold-flu",
    title: "Cold & Flu",
    desc: "Symptom management and rapid recovery support for common seasonal viruses.",
    category: "general",
    iconKey: "shield",
    details: {
      symptoms: ["Runny nose", "Sneezing", "Sore throat", "Congestion"],
      guidelines: "Primary rest and specific saline gargling can speed recovery. Check with Dr. Dua for severe cough.",
      prevention: ["Get annual seasonal vaccinations", "Use hand sanitizer", "Boost immunity with vitamin C"]
    }
  },
  {
    id: "cough-treat",
    title: "Cough Treatment",
    desc: "Resolving chronic and acute coughs, chest congestion, and breathing discomfort.",
    category: "general",
    iconKey: "activity",
    details: {
      symptoms: ["Dry cough", "Wet cough with mucus", "Chest tightness", "Throat irritation"],
      guidelines: "Requires stethoscope assessment to rule out bronchial infections or chest congestion.",
      prevention: ["Avoid smoke and dust exposure", "Use humidifiers in dry environments", "Stay well-hydrated with warm liquids"]
    }
  },
  {
    id: "diabetes-manage",
    title: "Diabetes Management",
    desc: "Long-term monitoring, HbA1c tracking, insulin adjustments, and customized dietary charts.",
    category: "chronic",
    iconKey: "heart",
    details: {
      symptoms: ["Frequent urination", "Excessive thirst", "Unexplained weight loss", "Blurry vision"],
      guidelines: "Critical to track blood glucose regularly. We construct custom lifestyle guidelines to control parameters.",
      prevention: ["Reduce refined sugar intake", "Walk 30 minutes daily", "Check HbA1c levels every 3 months"]
    }
  },
  {
    id: "bp-manage",
    title: "Blood Pressure Management",
    desc: "Professional hypertension therapies, sodium regulation, and cardiovascular safety checks.",
    category: "chronic",
    iconKey: "heart",
    details: {
      symptoms: ["Dizziness", "Shortness of breath", "Headaches at the back of the skull", "Palpitations"],
      guidelines: "Maintain a daily low-sodium diet and record BP readings. Consult Dr. Dua for stable drug dosing.",
      prevention: ["Restrict table salt", "Manage workplace/life stress", "Engage in cardiovascular exercises"]
    }
  },
  {
    id: "thyroid",
    title: "Thyroid Disorders",
    desc: "Hormonal therapy, accurate blood testing, weight, and thyroid medication guidance.",
    category: "chronic",
    iconKey: "heart",
    details: {
      symptoms: ["Weight gain or loss", "Extreme fatigue", "Hair fall", "Sensitivity to cold or heat"],
      guidelines: "Fasting T3, T4, TSH blood tests are required for accurate diagnosis and customized dosages.",
      prevention: ["Maintain adequate iodine intake", "Minimize intake of highly processed foods", "Screen blood yearly"]
    }
  },
  {
    id: "seasonal-illness",
    title: "Seasonal Illness",
    desc: "Rapid relief from monsoon viruses, typhoid, malaria, dengue, and weather-shift allergies.",
    category: "general",
    iconKey: "thermometer",
    details: {
      symptoms: ["Sudden joint pains", "Fever spikes", "Rashes", "Nausea"],
      guidelines: "Early blood reports prevent complications in seasonal vector-borne diseases.",
      prevention: ["Use insect repellents", "Avoid drinking stagnant water", "Do not eat uncovered street food"]
    }
  },
  {
    id: "stomach-problems",
    title: "Stomach Problems & Acidity",
    desc: "Treating gastritis, bloating, acid reflux, stomach infection, and digestive discomfort.",
    category: "general",
    iconKey: "activity",
    details: {
      symptoms: ["Heartburn", "Stomach ache", "Nausea", "Bloated feeling"],
      guidelines: "Reflux can often be controlled through targeted timing of eating and safe antacid prescriptions.",
      prevention: ["Avoid sleeping immediately after meals", "Restrict highly spiced foods", "Drink sufficient water"]
    }
  },
  {
    id: "migraine-headache",
    title: "Headache & Migraine",
    desc: "Specific pain management, trigger tracking, and prescription medication guidance.",
    category: "general",
    iconKey: "activity",
    details: {
      symptoms: ["Throbbing head pain on one side", "Sensitivity to light & sound", "Nausea", "Auras"],
      guidelines: "Identify individual migraine triggers (e.g., strong smell, certain foods, screen time).",
      prevention: ["Keep a regular sleeping pattern", "Stay hydrated", "Minimize trigger foods"]
    }
  },
  {
    id: "skin-allergies",
    title: "Skin Allergies",
    desc: "Symptomatic hives, eczema, contact dermatitis diagnostics, and allergen treatment.",
    category: "skin-allergy",
    iconKey: "sparkles",
    details: {
      symptoms: ["Red itchy patches", "Hives", "Swelling", "Dry cracked skin"],
      guidelines: "Avoid scratching. Use cold compresses and seek professional antihistamine guidelines from Dr. Dua.",
      prevention: ["Avoid known allergen triggers", "Moisturize skin with fragrance-free creams", "Use mild body soaps"]
    }
  },
  {
    id: "melasma-treatment",
    title: "Skin Pigmentation & Melasma",
    desc: "Highly famous treatment outcomes. Gentle peeling, targeted creams, and UV block guidelines.",
    category: "skin-allergy",
    iconKey: "sparkles",
    details: {
      symptoms: ["Dark patches on cheeks", "Forehead discoloration", "Symmetrical face pigmentation"],
      guidelines: "Dr. Dua Clinic has specific, celebrated recovery rates for severe melasma. Patients travel across Punjab.",
      prevention: ["Always apply Broad-Spectrum SPF 50", "Wear wide-brimmed hats in sun", "Avoid harsh skin bleaching"]
    }
  },
  {
    id: "nasal-allergy",
    title: "Nasal Allergy & Sinus",
    desc: "Effective therapy for allergic rhinitis, recurring sinus blockages, and sneezing.",
    category: "skin-allergy",
    iconKey: "sparkles",
    details: {
      symptoms: ["Continuous sneezing", "Nasal congestion", "Face pressure", "Watery eyes"],
      guidelines: "Steam inhalation and customized nasal sprays can safely prevent seasonal sinus flareups.",
      prevention: ["Minimize dust and pollen contact", "Wash bedsheets weekly in warm water", "Ensure proper home ventilation"]
    }
  },
  {
    id: "routine-checkups",
    title: "Routine Health Checkups",
    desc: "Preventive vital profiling, blood testing, lipid monitoring, and key system parameters.",
    category: "preventive",
    iconKey: "compass",
    details: {
      symptoms: ["No symptoms", "Wanting to verify complete baseline health levels"],
      guidelines: "Includes complete blood count, kidney function, liver function, and lipid profiles.",
      prevention: ["Get tested once a year", "Understand family medical history", "Avoid smoking and alcohol"]
    }
  },
  {
    id: "preventive-care",
    title: "Preventive Healthcare",
    desc: "Proactive immunization schedules, stress guidelines, and metabolic monitoring.",
    category: "preventive",
    iconKey: "compass",
    details: {
      symptoms: ["Lifestyle stress", "Fatigue", "Susceptibility to recurrent bugs"],
      guidelines: "Comprehensive consultation evaluating stress, cardiac risks, and custom nutrition pathways.",
      prevention: ["Incorporate antioxidant-rich foods", "Walk regularly", "Engage in mindful stress reduction"]
    }
  },
  {
    id: "elderly-care",
    title: "Elderly Care & Family Medicine",
    desc: "Sympathetic geriatric checkups, bone health, multivitamins, and complex multi-drug safety checks.",
    category: "preventive",
    iconKey: "baby",
    details: {
      symptoms: ["Joint stiffness", "Forgetfulness", "Weakness", "Multiple prescriptions coordination"],
      guidelines: "Evaluating potential drug-interactions is vital for elderly patients on multiple chronic medications.",
      prevention: ["Conduct safety slip-checks in bathrooms", "Incorporate calcium & Vitamin D", "Schedule soft weekly exercises"]
    }
  }
];

const resolveIcon = (key: string) => {
  switch (key) {
    case 'activity':
      return <Activity className="w-5 h-5" />;
    case 'thermometer':
      return <Thermometer className="w-5 h-5" />;
    case 'shield':
      return <Shield className="w-5 h-5" />;
    case 'heart':
      return <HeartPulse className="w-5 h-5" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" />;
    case 'baby':
      return <Baby className="w-5 h-5" />;
    case 'compass':
      return <Compass className="w-5 h-5" />;
    default:
      return <Activity className="w-5 h-5" />;
  }
};

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'general', label: 'General Physician' },
    { id: 'chronic', label: 'Chronic Management' },
    { id: 'skin-allergy', label: 'Skin & Allergy Care' },
    { id: 'preventive', label: 'Preventive Care' }
  ];

  // Filtering Logic
  const filteredServices = useMemo(() => {
    return servicesList.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.desc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'all' || service.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const scrollToAppointment = () => {
    setSelectedService(null);
    const el = document.querySelector('#appointment');
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      window.history.pushState(null, '', '#appointment');
    }
  };

  return (
    <section id="services" className="scroll-mt-24 py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Specialized Care Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Your Complete Recovery</span>
          </h2>
          <p className="mt-4 text-base text-gray-500 font-medium leading-relaxed">
            From seasonal fever assessments to highly specialized skin pigmentation treatments, Dr. Dua Clinic is equipped to handle your family&apos;s diverse healthcare requirements.
          </p>
        </div>

        {/* Search & Category Filter bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-gray-50/70 p-4 rounded-2xl border border-gray-100">
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs px-4 py-2.5 rounded-xl font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-medical-blue to-sky-blue text-white shadow-md shadow-medical-blue/15'
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm pl-10 pr-4 py-2.5 bg-white border border-gray-200 focus:border-medical-blue rounded-xl focus:ring-2 focus:ring-medical-blue/10 transition-all outline-none"
            />
          </div>

        </div>

        {/* Grid of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-gray-100 hover:border-medical-blue/20 p-6 rounded-2xl shadow-sm hover:shadow-md flex flex-col justify-between transition-all duration-300 group"
                >
                  <div>
                    <div className="p-3 bg-medical-blue/5 text-medical-blue rounded-xl w-fit mb-4 transition-colors group-hover:bg-medical-blue group-hover:text-white">
                      {resolveIcon(service.iconKey)}
                    </div>
                    <h3 className="text-sm font-black text-gray-900 mb-2 leading-snug group-hover:text-medical-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-medical-blue group-hover:gap-2.5 transition-all self-start cursor-pointer"
                  >
                    <span>Learn clinical guidelines</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="font-bold text-gray-700">No matching clinical services found.</p>
                <p className="text-xs text-gray-400 mt-1">Try modifying your search queries or category filters.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Learn More Drawer / Modal (Accessibility-first) */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
              {/* Overlay background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="fixed inset-0 bg-black/50"
              />

              <div className="flex min-h-full items-center justify-center p-4 text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  className="w-full max-w-lg transform overflow-hidden rounded-3xl bg-white p-6 sm:p-8 text-left align-middle shadow-2xl transition-all relative z-10"
                >
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Header */}
                  <div className="flex items-center gap-3.5 border-b border-gray-100 pb-5 mb-5 pr-8">
                    <div className="p-3 bg-medical-blue/10 text-medical-blue rounded-xl">
                      {resolveIcon(selectedService.iconKey)}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-medical-blue">
                        {selectedService.category === 'general' && 'General Physician'}
                        {selectedService.category === 'chronic' && 'Chronic Disease Management'}
                        {selectedService.category === 'skin-allergy' && 'Skin & Allergy Care'}
                        {selectedService.category === 'preventive' && 'Preventive Wellness'}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-gray-900 mt-0.5">
                        {selectedService.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-6">
                    {/* Symptoms block */}
                    <div>
                      <h4 className="text-xs font-black text-gray-700 uppercase tracking-wider mb-2">
                        Common Symptoms:
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedService.details.symptoms.map((sym) => (
                          <span
                            key={sym}
                            className="text-xs px-2.5 py-1 bg-red-50 text-red-600 font-bold rounded-lg border border-red-100"
                          >
                            {sym}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Diagnostic Advice */}
                    <div>
                      <h4 className="text-xs font-black text-gray-700 uppercase tracking-wider mb-2">
                        Doctor&apos;s Clinical Guidelines:
                      </h4>
                      <p className="text-xs font-semibold text-gray-600 leading-relaxed bg-blue-50/50 p-3.5 rounded-xl border border-blue-100/30">
                        {selectedService.details.guidelines}
                      </p>
                    </div>

                    {/* Prevention Tips */}
                    <div>
                      <h4 className="text-xs font-black text-gray-700 uppercase tracking-wider mb-2">
                        Prevention & Wellness Tips:
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.details.prevention.map((prev, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-600 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-green mt-1.5 shrink-0" />
                            <span>{prev}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-stretch gap-3">
                    <button
                      onClick={scrollToAppointment}
                      className="flex-1 py-3 bg-gradient-to-r from-medical-blue to-sky-blue text-white rounded-xl text-xs font-extrabold shadow-md shadow-medical-blue/15 hover:shadow-medical-blue/25 text-center cursor-pointer"
                    >
                      Book Free Appointment
                    </button>
                    <a
                      href="tel:7888976462"
                      className="py-3 px-5 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-xs font-bold text-center"
                    >
                      Call Clinic
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
