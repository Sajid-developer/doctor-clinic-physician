'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Stethoscope, FileSearch, Heart, Sparkles, ChevronRight } from 'lucide-react';

export default function PatientJourney() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Book Appointment",
      desc: "Fill our rapid online slot booker, call us directly, or coordinate with our team instantly on WhatsApp.",
      actionText: "Online or via WhatsApp"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Visit Clinic",
      desc: "Arrive at our neat, sterile clinical facility in Jawahar Nagar Jalandhar. Zero queue lag with scheduled slots.",
      actionText: "Near Jalandhar Bus Stand"
    },
    {
      icon: <Stethoscope className="w-5 h-5" />,
      title: "Consult Doctor",
      desc: "Detailed personal consultation with Dr. Dua. Express your symptoms, concerns, and clinical background.",
      actionText: "Attentive, detailed session"
    },
    {
      icon: <FileSearch className="w-5 h-5" />,
      title: "Accurate Diagnosis",
      desc: "Dr. Dua conducts thorough screenings to isolate seasonal viruses, chronic parameters, or skin conditions.",
      actionText: "Reliable testing & review"
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Targeted Treatment",
      desc: "Receive customized prescription plans, metabolic diet routines, or specific dermo-cosmetic therapies.",
      actionText: "Optimized recovery plan"
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Healthy Recovery",
      desc: "Gain comprehensive post-consultation support with easy digital follow-ups on progress and medication.",
      actionText: "Fast return to full health"
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            Our Patient Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            The Journey to <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Full Health & Wellness</span>
          </h2>
          <p className="mt-4 text-base text-gray-500 font-medium leading-relaxed">
            Every patient&apos;s recovery path at Dr. Dua Clinic is defined by structured clinical excellence. Here is what you can expect from your consultation.
          </p>
        </div>

        {/* Desktop Journey Timeline (Horizontal Grid) */}
        <div className="hidden lg:block relative mt-8">
          {/* Connecting line */}
          <div className="absolute top-[34px] left-12 right-12 h-1 bg-gray-100 -z-1" />
          <motion.div
            className="absolute top-[34px] left-12 h-1 bg-gradient-to-r from-medical-blue to-sky-blue -z-1"
            initial={{ width: '0%' }}
            whileInView={{ width: `${(activeStep / (steps.length - 1)) * 90}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, idx) => {
              const isCompleted = idx <= activeStep;
              return (
                <div
                  key={step.title}
                  onMouseEnter={() => setActiveStep(idx)}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  {/* Step bubble */}
                  <motion.div
                    className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-gradient-to-tr from-medical-blue to-sky-blue border-white text-white shadow-lg shadow-medical-blue/20 scale-105'
                        : 'bg-white border-gray-100 text-gray-400 group-hover:border-medical-blue/30 group-hover:text-medical-blue'
                    }`}
                  >
                    {step.icon}
                  </motion.div>

                  {/* Step numbering */}
                  <span className={`text-[10px] font-black uppercase tracking-widest mt-4 ${
                    isCompleted ? 'text-medical-blue' : 'text-gray-400'
                  }`}>
                    Step 0{idx + 1}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm font-black text-gray-900 mt-2 mb-1.5 leading-tight px-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] font-semibold text-gray-400 leading-relaxed px-3">
                    {step.desc}
                  </p>

                  {/* Highlight label */}
                  <span className="text-[10px] font-bold text-medical-blue/70 bg-medical-blue/5 border border-medical-blue/5 rounded-full px-2.5 py-1 mt-3">
                    {step.actionText}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Journey Timeline (Vertical List) */}
        <div className="block lg:hidden mt-8 space-y-8 relative pl-6">
          {/* Vertical line connector */}
          <div className="absolute top-4 left-[27px] bottom-4 w-1 bg-gray-100 -z-1" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-4 relative"
            >
              <div className="w-[10px] h-[10px] bg-gradient-to-tr from-medical-blue to-sky-blue rounded-full absolute left-[-4px] top-6 border-2 border-white shadow-md shadow-medical-blue/20" />
              
              <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl w-full">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 bg-white text-medical-blue rounded-xl shadow-sm border border-gray-100 shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest font-bold text-gray-400">
                      Step 0{idx + 1}
                    </span>
                    <h3 className="text-sm font-black text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <p className="text-xs font-semibold text-gray-500 leading-relaxed">
                  {step.desc}
                </p>
                <div className="inline-block text-[10px] font-bold text-medical-blue bg-medical-blue/5 px-2.5 py-0.5 rounded-md mt-3.5">
                  {step.actionText}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
