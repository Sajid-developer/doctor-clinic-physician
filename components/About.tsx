'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, HeartHandshake, ShieldCheck, BadgeDollarSign, Award, ArrowRight } from 'lucide-react';

export default function About() {
  const bulletPoints = [
    {
      title: "Patient-First Approach",
      desc: "Every consultation is thorough. We listen, guide, and formulate dedicated recovery plans tailored specifically to your lifestyle."
    },
    {
      title: "Accurate Diagnosis",
      desc: "Highly precise evaluations utilizing modern clinical methods for rapid disease identification and treatment pathways."
    },
    {
      title: "Affordable Consultations",
      desc: "Top-tier family healthcare shouldn't be a financial burden. High quality medical consulting kept accessible for everyone."
    },
    {
      title: "Friendly & Clean Environment",
      desc: "A spacious, sterilized clinical space designed to make families, children, and elderly patients feel completely at home."
    }
  ];

  const scrollToAppointment = () => {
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
    <section id="about" className="scroll-mt-24 py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            About Our Clinic
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Compassionate Family Medicine & <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Accurate Diagnostics</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Editorial Clinic Profile Graphics */}
          <div className="lg:col-span-5 relative">
            <div className="absolute top-0 left-0 w-72 h-72 bg-medical-blue/5 rounded-full blur-2xl -mt-8 -ml-8 pointer-events-none" />
            
            {/* Visual Medical Panel Wrapper */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-tr from-medical-blue to-sky-blue p-1 rounded-3xl shadow-xl shadow-medical-blue/10"
            >
              <div className="bg-white rounded-[22px] p-6 sm:p-8">
                {/* Visual Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-medical-blue/10 text-medical-blue rounded-xl">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-gray-900 text-lg leading-tight">
                      Dr. Dua Clinic
                    </h3>
                    <p className="text-xs font-bold text-gray-500">Established Jalandhar Clinic</p>
                  </div>
                </div>

                {/* Substantive statistics inside About column */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-medical-blue mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-extrabold text-gray-800">15+ Years Clinical Expertise</p>
                      <p className="text-xs text-gray-500 font-semibold">Treated thousands of acute & chronic cases in Punjab</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-medical-blue mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-extrabold text-gray-800">Primary Care Excellence</p>
                      <p className="text-xs text-gray-500 font-semibold">Specialized in diabetes management, sinus, and fever</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-medical-blue mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-extrabold text-gray-800">Famous Dermatological Care</p>
                      <p className="text-xs text-gray-500 font-semibold">Renowned results for Melasma, Pigmentation, & Allergies</p>
                    </div>
                  </div>
                </div>

                {/* Patient-Centric Highlights Banner */}
                <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <span className="block text-xl font-black text-medical-blue">100%</span>
                    <span className="text-[10px] uppercase font-bold text-gray-400">Sterilization</span>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <span className="block text-xl font-black text-emerald-green">99%</span>
                    <span className="text-[10px] uppercase font-bold text-gray-400">Happy Patients</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Overlap Badges */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-emerald-green text-white p-4 rounded-2xl shadow-lg shadow-emerald-green/20 max-w-[180px]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <span className="text-xs font-black leading-tight">Patient Safety Priority Certified</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Editorial Narrative */}
          <div className="lg:col-span-7">
            <p className="text-gray-600 font-medium leading-relaxed">
              Dr. Dua Clinic has earned its stellar reputation as Jalandhar&apos;s top choice for comprehensive primary medical care. Located centrally in Jawahar Nagar, near the main Jalandhar Bus Stand, our clinic delivers highly personalized healthcare consultations in a friendly, sterile, and reassuring environment.
            </p>

            {/* Core Pillars Bullet Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {bulletPoints.map((point, index) => (
                <div key={point.title} className="flex items-start gap-3">
                  <div className="p-1 bg-medical-blue/5 text-medical-blue rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900 leading-none mb-1.5">
                      {point.title}
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 leading-normal">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA in About */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToAppointment}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-medical-blue hover:bg-medical-blue/90 shadow-md shadow-medical-blue/15 transition-all cursor-pointer"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:7888976462"
                className="text-xs font-bold text-gray-700 hover:text-medical-blue flex items-center gap-1 py-2 px-1 transition-all"
              >
                <span>Urgent? Call Doctor</span>
                <span className="text-medical-blue font-extrabold">78889 76462</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
