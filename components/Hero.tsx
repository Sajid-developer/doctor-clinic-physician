'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Calendar, Star, Users, CheckCircle, Shield, Award, Clock } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const [selectedSlot, setSelectedSlot] = useState<string>('10:30 AM');
  const quickSlots = ['09:30 AM', '11:00 AM', '02:30 PM', '05:00 PM', '07:30 PM'];

  const [isMounted, setIsMounted] = useState(false);
  const [isOpenToday, setIsOpenToday] = useState(true);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTimeInMins = hours * 60 + minutes;

      const openTimeInMins = 9 * 60 + 30; // 09:30 AM
      const closeTimeInMins = 21 * 60 + 30; // 09:30 PM

      if (currentTimeInMins >= openTimeInMins && currentTimeInMins < closeTimeInMins) {
        setIsOpenToday(true);
      } else {
        setIsOpenToday(false);
      }
    };

    checkStatus();

    const mountTimer = setTimeout(() => {
      setIsMounted(true);
    }, 0);

    const interval = setInterval(checkStatus, 60000);
    return () => {
      clearTimeout(mountTimer);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Optionally update URL hash
      window.history.pushState(null, '', id);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/50 via-sky-50/20 to-white"
    >
      {/* Decorative background vectors/gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-200/30 blur-3xl rounded-full -mr-32 -mt-32 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-blue-100/30 blur-2xl rounded-full -ml-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Editorial Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Google Rating Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-medical-blue/10 to-sky-blue/10 border border-medical-blue/10 rounded-full w-fit mb-6"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-medical-blue">
                4.9/5 Rating
              </span>
              <span className="text-[10px] text-gray-400">•</span>
              <span className="text-xs font-semibold text-gray-600">
                167+ Google Reviews
              </span>
            </motion.div>

            {/* Core Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]"
            >
              Your Trusted{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">
                General Physician
              </span>{' '}
              in Jalandhar
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-gray-600 font-medium leading-relaxed max-w-2xl"
            >
              Providing compassionate, accurate, and affordable healthcare for individuals and families with personalized medical care. Treat skin disorders, diabetes, seasonal illnesses, and lifestyle ailments today.
            </motion.p>

            {/* Open Hours & Trust Bulletins */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 grid grid-cols-2 gap-y-3 gap-x-4 max-w-lg"
            >
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-green shrink-0" />
                <span className="font-semibold">Open 7 Days a Week</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-green shrink-0" />
                <span className="font-semibold">09:30 AM – 09:30 PM</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-green shrink-0" />
                <span className="font-semibold">Near Bus Stand Jalandhar</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4.5 h-4.5 text-emerald-green shrink-0" />
                <span className="font-semibold">Instant Diagnostics & Guidance</span>
              </div>
            </motion.div>

            {/* Call to Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 max-w-xl"
            >
              <button
                onClick={() => scrollToSection('#appointment')}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-medical-blue to-sky-blue hover:from-medical-blue/95 hover:to-sky-blue/95 shadow-xl shadow-medical-blue/20 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>

              <a
                href="https://wa.me/917888976462?text=Hello%20Dr.%20Dua%20Clinic%2C%20I%20would%20like%20to%20consult%20regarding%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-bold text-white bg-emerald-green hover:bg-emerald-green/95 shadow-lg shadow-emerald-green/15 hover:scale-[1.02] transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </motion.div>

            {/* Mini Trust Badges Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 pt-8 border-t border-gray-200/60 grid grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-50 text-medical-blue rounded-lg">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-gray-900">Certified Care</p>
                  <p className="text-[10px] text-gray-500">Registered GP</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-50 text-medical-blue rounded-lg">
                  <Users className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-gray-900">1000+ Families</p>
                  <p className="text-[10px] text-gray-500">Highly Trusted</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-blue-50 text-medical-blue rounded-lg">
                  <Award className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-gray-900">Skin Specialists</p>
                  <p className="text-[10px] text-gray-500">Famous in Melasma</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Smart Interactive Clinic Dashboard (The Visual Masterpiece) */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            {/* Background glowing rings */}
            <div className="absolute w-[360px] h-[360px] bg-gradient-to-tr from-medical-blue/20 to-sky-blue/20 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full max-w-[420px] bg-white/80 backdrop-blur-xl rounded-3xl border border-white p-6 shadow-2xl shadow-medical-blue/10 relative overflow-hidden"
            >
              {/* Top Banner indicating Live status */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-3 w-3">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${(!isMounted || isOpenToday) ? 'bg-emerald-green' : 'bg-rose-500'} opacity-75`}></span>
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${(!isMounted || isOpenToday) ? 'bg-emerald-green' : 'bg-rose-500'}`}></span>
                  </div>
                  <span className={`text-xs font-black uppercase tracking-wider ${(!isMounted || isOpenToday) ? 'text-emerald-green' : 'text-rose-500'}`}>
                    {!isMounted ? 'Clinic is Open Today' : isOpenToday ? 'Clinic is Open Now' : 'Clinic is Closed Now'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-50 rounded-lg text-[11px] font-bold text-gray-600">
                  <Clock className="w-3.5 h-3.5 text-medical-blue" />
                  <span>09:30 AM – 09:30 PM</span>
                </div>
              </div>

              {/* Doctor Quick Profile */}
              <div className="flex items-center gap-4 bg-gradient-to-r from-medical-blue/5 to-sky-blue/5 border border-medical-blue/5 p-4 rounded-2xl mb-5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-medical-blue to-sky-blue flex items-center justify-center text-white font-black text-xl shadow-md">
                  DD
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-gray-900 text-base flex items-center gap-1.5">
                    Dr. Dua
                    <span className="text-[10px] px-2 py-0.5 bg-medical-blue text-white rounded-full font-bold uppercase">
                      GP
                    </span>
                  </h3>
                  <p className="text-xs text-gray-600 font-medium">Chief General Physician Consultant</p>
                  <p className="text-[10px] text-medical-blue font-bold mt-0.5">15+ Yrs Experience • Jalandhar</p>
                </div>
              </div>



              {/* Quick-select scheduler */}
              <div className="mb-5">
                <label className="text-xs font-black text-gray-700 block mb-2.5 uppercase tracking-wide">
                  Quick Select Slot:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {quickSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`text-xs px-3 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                        selectedSlot === slot
                          ? 'bg-gradient-to-r from-medical-blue to-sky-blue text-white shadow-md shadow-medical-blue/20'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200/50'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Telemetry Actions (Book directly or Chat) */}
              <button
                onClick={() => scrollToSection('#appointment')}
                className="w-full py-3 bg-gradient-to-r from-medical-blue to-sky-blue text-white rounded-xl text-sm font-bold shadow-lg shadow-medical-blue/25 hover:shadow-medical-blue/35 transition-all text-center flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm {selectedSlot} Consultation</span>
              </button>

              {/* Floating review summary card within the container bounds */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                <span className="flex items-center gap-1 font-semibold text-gray-900">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  4.9 Rating
                </span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="font-semibold text-gray-900">167+ Patients Rated</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span className="text-emerald-green font-bold flex items-center gap-0.5">
                  ✔ 100% Verified
                </span>
              </div>
            </motion.div>

            {/* Extra decorative glassmorphic badge overlapping side of container */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="hidden sm:flex absolute -right-6 bottom-16 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-gray-100 shadow-xl items-center gap-2.5 max-w-[170px]"
            >
              <div className="p-2 bg-emerald-green/10 text-emerald-green rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs font-black text-gray-900">Fast Relief</span>
                <span className="text-[10px] text-gray-500">Safe recovery paths</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
