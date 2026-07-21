'use client';

import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import { Shield, Clock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export default function PrivacyPolicy() {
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-sky-blue/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-t from-medical-blue/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Header Card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm mb-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-medical-blue to-sky-blue rounded-b-full" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-medical-blue/5 rounded-full text-xs font-bold text-medical-blue mb-4">
              <Shield className="w-3.5 h-3.5" />
              <span>Patient Trust & Confidentiality</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-400 font-semibold mt-3 flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              <span>Last Updated: July 20, 2026</span>
              <span>•</span>
              <span>Dr. Dua Clinic Jalandhar</span>
            </p>
          </div>

          {/* Policy Body */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-10 shadow-sm space-y-8 text-sm text-gray-600 leading-relaxed font-sans">
            
            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-medical-blue" />
                <span>1. Introduction</span>
              </h2>
              <p>
                At <strong>Dr. Dua Clinic</strong>, we prioritize the confidentiality and safety of our patients. This Privacy Policy details how we collect, handle, protect, and use your personal information when you visit our clinic website, utilize our online appointment slot scheduler, or interact with our clinical help channels (such as WhatsApp).
              </p>
              <p>
                By using our website or booking an appointment, you acknowledge and agree to the guidelines specified in this document. We do not sell, rent, or lease your private medical or personal data to any third-party entities.
              </p>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Eye className="w-5 h-5 text-medical-blue" />
                <span>2. Information We Collect</span>
              </h2>
              <p>
                To provide safe, accurate, and structured healthcare planning services, we may collect the following information when you explicitly input it on our website:
              </p>
              <ul className="space-y-2 pl-4 border-l-2 border-gray-100 mt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>Personal Identifiers:</strong> Name, age, gender, and contact details (phone number and email address).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>Appointment Details:</strong> Selected date, time slot, and desired consulting medical service (such as General Consultation, Fever, Skin Allergy, or Diabetes management).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-green shrink-0 mt-0.5" />
                  <span><strong>Patient Queries:</strong> Optional symptom notes or medical history summaries you share when using our query submission forms.</span>
                </li>
              </ul>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-medical-blue" />
                <span>3. How We Use Your Information</span>
              </h2>
              <p>
                The information collected is used exclusively for medical administration, patient care, and communication, including:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc list-outside">
                <li>Processing, scheduling, and confirming your clinical appointments.</li>
                <li>Generating and delivering your digital WhatsApp appointment ticket receipts.</li>
                <li>Responding to questions regarding treatments, services, and diagnostic guidance.</li>
                <li>Updating you on clinic hours, emergency cancelations, or scheduling changes.</li>
                <li>Improving clinical experience, staff allocation, and flow management.</li>
              </ul>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-medical-blue" />
                <span>4. Data Security & Storage</span>
              </h2>
              <p>
                We execute highly protective technical safeguards to prevent unauthorized access, alteration, or disclosure of your data:
              </p>
              <p>
                Our booking system holds inputs safely. Standard browser session details (such as your chosen appointment slot) may be temporarily cached in your device’s local storage to ensure smooth page behavior and prevent data loss during network updates. Our website employs HTTPS/SSL encryption to secure all client-server communications.
              </p>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-medical-blue" />
                <span>5. Patient Rights & Controls</span>
              </h2>
              <p>
                As a patient of Dr. Dua Clinic, you hold absolute authority over your personal information:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc list-outside">
                <li>You may request to inspect or modify the contact information associated with your booking.</li>
                <li>You can cancel your appointment or request the deletion of your historical diagnostic queries from our digital records.</li>
                <li>To submit a privacy query, request changes, or opt out of notification channels, you can call us directly at <strong>+91 78889 76462</strong>.</li>
              </ul>
            </section>

            <section className="space-y-3.5">
              <h2 className="font-display text-lg font-black text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-medical-blue" />
                <span>6. Updates to This Policy</span>
              </h2>
              <p>
                We may periodically update this Privacy Policy to reflect changing clinical operations, legal requirements, or security upgrades. Any revisions will be published on this page with an updated &ldquo;Last Updated&rdquo; date. We recommend checking back regularly to stay informed.
              </p>
            </section>

            {/* Direct Contact Info */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-semibold bg-gray-50/50 p-6 rounded-2xl">
              <div className="space-y-1">
                <p className="text-gray-900 font-extrabold text-sm">Have any privacy questions?</p>
                <p className="text-gray-500">Reach our clinical administration department directly.</p>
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
