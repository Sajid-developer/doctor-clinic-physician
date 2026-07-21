'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Stethoscope,
  Phone,
  MessageSquare,
  Menu,
  X,
  Calendar,
  Home,
  Info,
  HeartPulse,
  ShieldCheck,
  Star,
  HelpCircle,
  MapPin,
  ChevronRight
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll handler to style header when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home', icon: Home, desc: 'Return to start page' },
    { name: 'About', href: '#about', icon: Info, desc: 'Clinical background & credentials' },
    { name: 'Services', href: '#services', icon: HeartPulse, desc: 'Treatments & diagnostic guide' },
    { name: 'Why Choose Us', href: '#why-choose-us', icon: ShieldCheck, desc: 'Our clinic core principles' },
    { name: 'Testimonials', href: '#testimonials', icon: Star, desc: 'What our patients say' },
    { name: 'FAQs', href: '#faqs', icon: HelpCircle, desc: 'Common patient questions' },
    { name: 'Contact', href: '#contact', icon: MapPin, desc: 'Directions, phone & hours' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If not on the homepage, let the default Link behavior navigate to '/#section'
    if (pathname !== '/') {
      return;
    }

    e.preventDefault();
    
    if (isOpen) {
      setIsOpen(false);
      // Wait for the mobile drawer animation to collapse before scrolling
      setTimeout(() => {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          window.history.pushState(null, '', href);
        }
      }, 300);
    } else {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        window.history.pushState(null, '', href);
      }
    }
  };

  const getHref = (href: string) => {
    return pathname === '/' ? href : `/${href}`;
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? `bg-white shadow-md pt-3 ${isOpen ? 'pb-10 lg:pb-3' : 'pb-3'}`
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href={getHref('#home')}
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2.5 group"
              aria-label="Dr. Dua Clinic Home"
            >
              <div className="p-2 bg-gradient-to-tr from-medical-blue to-sky-blue rounded-xl text-white shadow-md shadow-medical-blue/20 transition-transform duration-300 group-hover:scale-110">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display text-xl font-extrabold tracking-tight bg-gradient-to-r from-medical-blue via-medical-blue to-sky-blue bg-clip-text text-transparent">
                  Dr. Dua Clinic
                </span>
                <span className="block text-[10px] uppercase tracking-widest font-semibold text-gray-500 -mt-1">
                  General Physician
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={getHref(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-2.5 py-2 rounded-lg text-[13px] font-bold text-gray-600 hover:text-medical-blue hover:bg-gray-50 transition-all duration-200"
                >
                  <span>{item.name}</span>
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:7888976462"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-medical-blue border border-medical-blue/20 hover:border-medical-blue/50 hover:bg-medical-blue/5 transition-all duration-200"
                aria-label="Call Dr. Dua Clinic"
              >
                <Phone className="w-4 h-4" />
                <span>Call 78889 76462</span>
              </a>
              <a
                href={getHref('#appointment')}
                onClick={(e) => handleNavClick(e, '#appointment')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-medical-blue to-sky-blue hover:from-medical-blue/90 hover:to-sky-blue/90 shadow-lg shadow-medical-blue/15 hover:shadow-medical-blue/25 transition-all duration-200"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>

            {/* Mobile/Tablet Menu Trigger */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="tel:7888976462"
                className="p-2 text-medical-blue bg-medical-blue/5 hover:bg-medical-blue/10 rounded-lg transition-all"
                aria-label="Call Doctor"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-700 hover:text-medical-blue hover:bg-gray-100 rounded-lg transition-all"
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile/Tablet Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-gray-100 bg-white shadow-inner overflow-hidden"
            >
              <div className="px-4 pt-3 pb-16 h-[calc(100dvh-64px)] flex flex-col justify-between overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                
                {/* 1. Staggered navigation links grid */}
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.04
                      }
                    }
                  }}
                  initial="hidden"
                  animate="show"
                >
                  {navItems.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      variants={{
                        hidden: { opacity: 0, y: 8 },
                        show: { opacity: 1, y: 0 }
                      }}
                      className={idx === navItems.length - 1 ? 'sm:col-span-2' : ''}
                    >
                      <a
                        href={getHref(item.href)}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-50/70 hover:bg-blue-50/40 hover:text-medical-blue border border-gray-100/80 hover:border-medical-blue/10 transition-all group"
                      >
                        <div className="p-2.5 bg-white text-gray-500 group-hover:text-medical-blue group-hover:bg-medical-blue/10 rounded-xl shrink-0 transition-all border border-gray-100 shadow-sm">
                          <item.icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="block text-xs font-black text-gray-900 group-hover:text-medical-blue transition-colors">
                            {item.name}
                          </span>
                          <span className="block text-[10px] text-gray-400 font-semibold mt-0.5 truncate">
                            {item.desc}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-medical-blue group-hover:translate-x-0.5 transition-all shrink-0" />
                      </a>
                    </motion.div>
                  ))}
                </motion.div>

                {/* 2. Direct Action CTAs Block inside menu */}
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="tel:7888976462"
                      className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-medical-blue border border-medical-blue/20 bg-gray-50 hover:bg-gray-100 text-center transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href="https://wa.me/917888976462?text=Hello%20Dr.%20Dua%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-emerald-green hover:bg-emerald-green/90 shadow-md shadow-emerald-green/10 text-center transition-all"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                  <a
                    href={getHref('#appointment')}
                    onClick={(e) => handleNavClick(e, '#appointment')}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-medical-blue to-sky-blue hover:from-medical-blue/90 hover:to-sky-blue/90 text-center shadow-lg shadow-medical-blue/15 transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment Now</span>
                  </a>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
