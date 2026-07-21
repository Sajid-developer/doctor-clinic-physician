'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Do I need an appointment before visiting?",
      answer: "While we accept walk-in patients, we highly recommend booking an appointment online or calling us at +91 78889 76462. Securing a slot online guarantees minimal waiting-room times."
    },
    {
      question: "What are Dr. Dua Clinic's timings?",
      answer: "The clinic is open seven days a week, Monday through Sunday, from 9:00 AM to 9:30 PM. This ensures you always have access to trustworthy medical consultations, even on weekends."
    },
    {
      question: "Do you treat severe skin allergies and skin pigmentation / Melasma?",
      answer: "Yes. Dr. Dua is highly experienced in dermatological conditions. Our clinic has a reputation for treating severe melasma, skin allergies, and hyperpigmentation, with patients traveling from Amritsar and Himachal."
    },
    {
      question: "Do you treat chronic metabolic illnesses like diabetes & blood pressure?",
      answer: "Yes, we specialize in chronic care. We conduct comprehensive diagnostic checks, HbA1c monitoring, sodium adjustment advice, and construct personalized dietary guidelines for long-term health."
    },
    {
      question: "Can I visit the clinic without an online booking?",
      answer: "Absolutely. Walk-in patients are fully welcomed throughout the day. However, patients with scheduled online appointments receive direct priority to maintain clinic flow."
    },
    {
      question: "Where exactly is the clinic located in Jalandhar?",
      answer: "The clinic is centrally located at Green Park, 124-B, Near Bus Stand, Opposite Bus Stand, Jawahar Nagar, Jalandhar, Punjab - 144001. Being opposite the main bus stand makes it extremely easy to reach for travelers."
    },
    {
      question: "Do you treat elderly patients with multiple prescriptions?",
      answer: "Yes, geriatric family medicine is one of our primary services. We carefully review complex medication schedules, ensure there are no adverse drug-to-drug interactions, and provide easily readable guidance for our seniors."
    }
  ];

  return (
    <section id="faqs" className="scroll-mt-24 py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Clear Answers to Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Clinical Inquiries</span>
          </h2>
          <p className="mt-4 text-sm text-gray-500 font-medium">
            Learn more about clinic appointments, dermatological treatments, chronic care checkups, and accessibility.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className="bg-white border border-gray-100 hover:border-medical-blue/15 rounded-2xl shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Trigger bar */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${
                      isOpen ? 'text-medical-blue' : 'text-gray-400'
                    }`} />
                    <span className="text-sm font-black text-gray-900 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-lg bg-gray-50 text-gray-500 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-medical-blue/5 text-medical-blue' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated collapsible panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-6 pt-1 border-t border-gray-50">
                        <p className="text-xs sm:text-sm font-semibold text-gray-600 leading-relaxed pl-8">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Call CTA inline */}
        <div className="mt-12 text-center text-xs text-gray-500 font-semibold bg-gray-50 p-5 rounded-2xl border border-gray-100">
          Have a different question about your specific health condition? 
          <a
            href="tel:7888976462"
            className="text-medical-blue font-black ml-1.5 hover:underline inline-flex items-center gap-0.5"
          >
            Ask Dr. Dua directly at 78889 76462
          </a>
        </div>

      </div>
    </section>
  );
}
