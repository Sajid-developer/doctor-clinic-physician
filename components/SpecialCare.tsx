'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, HeartPulse, Shield, FileText, Activity, Users } from 'lucide-react';

export default function SpecialCare() {
  const points = [
    {
      title: "Personalized Consultations",
      desc: "No rushed consults. We allot dedicated, spacious slots to hear your baseline health concerns and construct specific therapeutic programs.",
      icon: <Users className="w-5 h-5 text-medical-blue" />
    },
    {
      title: "Long-Term Health Monitoring",
      desc: "Advanced therapeutic programs for chronic management (diabetes, blood pressure, thyroid). Frequent metrics check-ins and adjustment reports.",
      icon: <HeartPulse className="w-5 h-5 text-emerald-green" />
    },
    {
      title: "Preventive Care Assessments",
      desc: "Proactive screening guidelines to preempt chronic diseases or catch seasonal triggers before they interfere with work or life.",
      icon: <Shield className="w-5 h-5 text-sky-blue" />
    },
    {
      title: "Medication & Dosage Guidance",
      desc: "Meticulous prescription auditing. We evaluate old prescriptions, avoid double dosing, and simplify instructions for elderly patients.",
      icon: <FileText className="w-5 h-5 text-purple-600" />
    },
    {
      title: "Lifestyle & Nutrition Advice",
      desc: "Scientific medical nutrition and physical guidelines. Adjust stress levels, salt intake, sugar, and sleep cycles for complete drug-free support.",
      icon: <Activity className="w-5 h-5 text-amber-600" />
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-tr from-medical-blue/5 via-white to-sky-blue/5 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Section Header & Copy */}
          <div className="lg:col-span-5">
            <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
              Comprehensive Medical Programs
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Specialized Care Beyond <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Just Prescriptions</span>
            </h2>
            <p className="mt-4 text-base text-gray-500 font-medium leading-relaxed">
              Dr. Dua Clinic believes true recovery lies at the intersection of accurate medical diagnostics, proactive monitoring, and therapeutic adjustments. Our medical consulting integrates every pillar of complete family medicine.
            </p>
            
            {/* Visual badge */}
            <div className="mt-8 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-emerald-green/10 text-emerald-green rounded-xl shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-gray-700 leading-normal">
                Includes specialized daily support coordinate via digital WhatsApp reports for chronics.
              </p>
            </div>
          </div>

          {/* Right: Point Cards */}
          <div className="lg:col-span-7 space-y-4">
            {points.map((pt, index) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm flex gap-4 hover:border-medical-blue/15 transition-all duration-300"
              >
                <div className="p-3 bg-gray-50 rounded-xl shrink-0 h-fit">
                  {pt.icon}
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-900 mb-1 leading-none">
                    {pt.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
