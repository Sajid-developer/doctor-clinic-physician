'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  HeartHandshake,
  CheckCircle,
  BadgeDollarSign,
  Clock,
  MapPin,
  Calendar,
  Star,
  Users,
  Zap,
  Sparkles,
  Smile
} from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      icon: <Award className="w-5 h-5" />,
      title: "Experienced Medical Care",
      desc: "Dr. Dua brings over 15 years of seasoned clinical experience across private & public care sectors.",
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Patient-Centered Treatment",
      desc: "We focus on treating the entire individual, offering customized, sympathetic healthcare journeys.",
      color: "text-pink-600 bg-pink-50 border-pink-100"
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Accurate Diagnosis",
      desc: "Highly rigorous diagnoses prevent unnecessary treatments and guide patients to swift recovery.",
      color: "text-emerald-green bg-emerald-50 border-emerald-100"
    },
    {
      icon: <BadgeDollarSign className="w-5 h-5" />,
      title: "Affordable Consultation",
      desc: "Fair pricing structure that places high-standard medical guidance within everyone's reach.",
      color: "text-amber-600 bg-amber-50 border-amber-100"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Minimal Waiting Time",
      desc: "Streamlined scheduling limits in-clinic delays, respecting patients' busy schedules and times.",
      color: "text-purple-600 bg-purple-50 border-purple-100"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Easy Accessibility",
      desc: "Conveniently situated in Jawahar Nagar, right near and opposite the Jalandhar main Bus Stand.",
      color: "text-red-600 bg-red-50 border-red-100"
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Open Every Day",
      desc: "Open Mon-Sun (9 AM – 9:30 PM), ensuring you have reliable medical coverage even on Sundays.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },
    {
      icon: <Star className="w-5 h-5 fill-amber-400" />,
      title: "Excellent Google Reviews",
      desc: "Boasting a near-perfect 4.9 out of 5 stars with over 167 verified reviews from Punjabi families.",
      color: "text-yellow-600 bg-yellow-50 border-yellow-100"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Trusted by Families",
      desc: "Our patients recommend us across generations, making Dr. Dua Clinic Jalandhar's primary doctor.",
      color: "text-teal-600 bg-teal-50 border-teal-100"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Quick Appointment Booking",
      desc: "Book your slot in seconds online or coordinate directly on WhatsApp with instant confirmation.",
      color: "text-cyan-600 bg-cyan-50 border-cyan-100"
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Clean Clinic Environment",
      desc: "Immaculate sterilization routines and spacious layouts provide clean clinical reassurance.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      icon: <Smile className="w-5 h-5" />,
      title: "Friendly Staff",
      desc: "Welcome smiles, comfortable seating, and clear coordinate support at every step of your visit.",
      color: "text-orange-600 bg-orange-50 border-orange-100"
    }
  ];

  return (
    <section id="why-choose-us" className="scroll-mt-24 py-20 lg:py-28 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            Why Choose Dr. Dua Clinic
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Setting the Benchmark for <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Trust & Clinical Excellence</span>
          </h2>
          <p className="mt-4 text-base text-gray-500 font-medium leading-relaxed">
            We are dedicated to healthcare that empowers. Every diagnostic decision, treatment choice, and patient interaction is guided by our twelve core virtues.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white border border-gray-100 hover:border-medical-blue/30 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`p-3 rounded-xl border w-fit mb-5 transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-base font-black text-gray-900 mb-2.5 group-hover:text-medical-blue transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-xs font-semibold text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
