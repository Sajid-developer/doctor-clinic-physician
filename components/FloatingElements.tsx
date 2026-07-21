'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, ArrowUp, Calendar } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingElements() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToAppointment = () => {
    if (pathname !== '/') {
      router.push('/#appointment');
      return;
    }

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
    <>
      {/* 1. Scroll To Top Button (Desktop/Mobile) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="fixed bottom-20 right-6 z-40 p-3 bg-white hover:bg-gray-50 text-medical-blue border border-gray-200/80 shadow-xl rounded-full transition-all cursor-pointer focus:ring-2 focus:ring-medical-blue/20 hidden md:flex"
            aria-label="Scroll to top of the page"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. Sticky Floating Direct Booking Badge for Desktop (Lower-Left) */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <motion.button
          onClick={scrollToAppointment}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-medical-blue to-sky-blue text-white rounded-full shadow-2xl shadow-medical-blue/25 text-xs font-black cursor-pointer border border-white/10"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Free Slot Now</span>
        </motion.button>
      </div>

      {/* 3. Mobile Sticky Bottom Action Rail (The CRO masterpiece) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-100 p-3.5 grid grid-cols-2 gap-3 md:hidden shadow-2xl">
        {/* WhatsApp button */}
        <a
          href="https://wa.me/917888976462?text=Hello%20Dr.%20Dua%20Clinic%2C%20I%20would%20like%20to%20consult%20regarding%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 bg-emerald-green text-white rounded-xl text-[10px] font-black active:bg-emerald-green/90"
        >
          <WhatsAppIcon className="w-5 h-5 mb-1" />
          <span>WhatsApp Chat</span>
        </a>

        {/* Book Appointment button */}
        <button
          onClick={scrollToAppointment}
          className="flex flex-col items-center justify-center py-2 px-1 bg-gradient-to-r from-medical-blue to-sky-blue text-white rounded-xl text-[10px] font-black"
        >
          <Calendar className="w-5 h-5 mb-1" />
          <span>Book Online</span>
        </button>
      </div>
    </>
  );
}
