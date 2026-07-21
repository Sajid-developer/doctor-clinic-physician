'use client';

import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import { Scale, Clock, Heart, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function TermsOfService() {
  // Ensure we scroll to the top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-light/40 selection:bg-medical-blue/20 selection:text-medical-blue">
      {/* Sticky header navigation */}
      <Header />

      <main className="relative pt-24 pb-16 md:pt-32 md:pb-24">
        {/* Decorative Background Accents */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-b from-sky-blue/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-t from-medical-blue/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Header Card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm mb-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-medical-blue to-sky-blue rounded-b-full" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-medical-blue/5 rounded-full text-xs font-bold text-medical-blue mb-4">
              <Scale className="w-3.5 h-3.5" />
              <span>Patient Agreement & Policy Guidelines</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Terms of Service
            </h1>
            <p className="text-xs text-gray-400 font-semibold mt-3 flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>Last Updated: July 20, 2026</span>
              <span>•</span>
              <span>Dr. Dua Clinic Jalandhar</span>
            </p>
          </div>

          {/* Terms Body */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm space-y-8 text-sm text-gray-600 leading-relaxed font-sans">
            
            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-medical-blue" />
                <span>1. Acceptance of Terms</span>
              </h2>
              <p>
                By visiting, viewing, or interacting with the <strong>Dr. Dua Clinic</strong> website, or using our digital systems to schedule consultation time slots, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please refrain from using our online scheduling utility.
              </p>
            </section>

            {/* Crucial Medical Disclaimer */}
            <section className="space-y-3.5 bg-rose-50/40 p-5 rounded-2xl border border-rose-100/50">
              <h2 className="font-display text-lg font-black text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>2. Crucial Medical Disclaimer</span>
              </h2>
              <p className="text-rose-950/80">
                <strong>THIS WEBSITE DOES NOT PROVIDE EMERGENCY MEDICAL SERVICES.</strong>
              </p>
              <p className="text-rose-900/80">
                The information provided on this website, including clinical care highlights, FAQs, treatment descriptions, and diagnostic suggestions, is intended for general patient education and administrative scheduling purposes only. It does not constitute formal diagnostic advice, a medical opinion, or an active patient-physician relationship.
              </p>
              <p className="text-rose-900/80">
                If you are experiencing severe clinical emergency symptoms (such as extreme chest pain, major breathing distress, sudden stroke indicators, or critical allergies), you must seek immediate emergency care at the nearest hospital or contact emergency services directly.
              </p>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-medical-blue" />
                <span>3. Appointment Scheduling & Confirmations</span>
              </h2>
              <p>
                Our slot scheduler helps patients organize and reserve consultations smoothly. Please note:
              </p>
              <ul className="space-y-2 pl-4 border-l-2 border-gray-100 mt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>No Guarantee of Immediate Care:</strong> While we work hard to respect booked times, medical emergencies may sometimes cause slight scheduling delays. Walk-ins are always welcomed but patients with scheduled times are prioritized.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>Accurate Input Requirement:</strong> You must supply a valid, operational Indian mobile number to receive your digital WhatsApp ticket receipt. Providing fake or unreachable contact details may result in automatic cancellation of your slot.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>Cancellations & Adjustments:</strong> If you are unable to attend, please cancel or reschedule as early as possible so that the slot can be assigned to another waiting patient.</span>
                </li>
              </ul>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-medical-blue" />
                <span>4. Limitation of Liability</span>
              </h2>
              <p>
                Dr. Dua Clinic, its physicians, and staff members are not liable for any direct, indirect, incidental, or consequential damages resulting from:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc list-outside">
                <li>Your reliance on informational contents or FAQs published on this website.</li>
                <li>Temporary scheduling system interruptions or server maintenance outages.</li>
                <li>Incorrect personal details entered by the user during the booking process.</li>
                <li>Any communication lag related to WhatsApp deliveries, which are operated by third-party telecom API systems.</li>
              </ul>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-medical-blue" />
                <span>5. Governing Law & Jurisdiction</span>
              </h2>
              <p>
                These terms and any clinical or administrative disputes arising from your use of this website will be governed by, interpreted, and enforced in accordance with the laws of <strong>Punjab, India</strong>. You agree that any legal actions or proceedings shall be filed exclusively in the courts located in <strong>Jalandhar, Punjab, India</strong>.
              </p>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5 text-medical-blue" />
                <span>6. Revisions & Updates</span>
              </h2>
              <p>
                We reserve the right to modify these Terms of Service at any time without prior individual notice. Revisions take effect immediately upon being posted on this webpage. Continued use of our website or booking system constitutes full acceptance of the updated terms.
              </p>
            </section>

            {/* Direct Contact Info */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-semibold bg-gray-50/50 p-6 rounded-2xl">
              <div className="space-y-1">
                <p className="text-gray-900 font-extrabold text-sm">Need help or clarification?</p>
                <p className="text-gray-500">Reach our medical clinic support lines directly.</p>
              </div>
              <a
                href="tel:7888976462"
                className="px-4 py-2 bg-white text-medical-blue border border-gray-200 hover:border-medical-blue hover:text-medical-blue rounded-xl transition-all shadow-sm shrink-0"
              >
                Call: +91 78889 76462
              </a>
            </div>

          </div>
        </div>
      </main>

      {/* Semantic links footer */}
      <Footer />

      {/* Floating Elements for quick contact and scroll-to-top */}
      <FloatingElements />
    </div>
  );
}
