'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Stethoscope, Heart, ShieldCheck, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== '/') {
      return;
    }
    
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Optionally update the URL hash without scrolling
      window.history.pushState(null, '', href);
    }
  };

  const getHref = (href: string) => {
    return pathname === '/' ? href : `/${href}`;
  };

  const serviceLinks = [
    { name: "General Consultation", href: "#services" },
    { name: "Fever Treatment", href: "#services" },
    { name: "Cold, Flu & Cough", href: "#services" },
    { name: "Diabetes Management", href: "#services" },
    { name: "BP & Hypertension", href: "#services" },
    { name: "Melasma & Pigmentation", href: "#services" },
    { name: "Skin Allergies & Sinus", href: "#services" }
  ];

  const quickLinks = [
    { name: "Home Dashboard", href: "#home" },
    { name: "About Clinic", href: "#about" },
    { name: "Services Explored", href: "#services" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "Patient Testimonials", href: "#testimonials" },
    { name: "Clinical FAQs", href: "#faqs" },
    { name: "Contact & Directions", href: "#contact" }
  ];

  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-800 pb-12">
          
          {/* Col 1: Brand details */}
          <div className="space-y-4">
            <a href={getHref('#home')} onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-tr from-medical-blue to-sky-blue rounded-xl text-white shadow-md">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="font-display text-lg font-black tracking-tight text-white group-hover:text-medical-blue transition-colors">
                Dr. Dua Clinic
              </span>
            </a>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Providing modern, patient-first, and highly trusted primary care medical services to individuals and families across Jalandhar, Punjab. Rated 4.9 on Google based on 167+ reviews.
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
              <ShieldCheck className="w-4.5 h-4.5 text-medical-blue" />
              <span>Certified General Physician Jalandhar</span>
            </div>
          </div>

          {/* Col 2: Clinical Services links */}
          <div>
            <h4 className="text-sm font-black uppercase text-white tracking-wider mb-5">
              Clinical Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={getHref(link.href)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xs font-semibold text-gray-400 hover:text-medical-blue hover:translate-x-1.5 transition-all inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-medical-blue transition-colors" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-sm font-black uppercase text-white tracking-wider mb-5">
              Quick Navigations
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={getHref(link.href)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xs font-semibold text-gray-400 hover:text-medical-blue hover:translate-x-1.5 transition-all inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-600 group-hover:text-medical-blue transition-colors" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Clinic Info */}
          <div>
            <h4 className="text-sm font-black uppercase text-white tracking-wider mb-5">
              Clinic Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-medical-blue shrink-0 mt-0.5" />
                <p className="text-xs font-semibold text-gray-400 leading-relaxed">
                  Green Park, 124-B, Near Bus Stand,<br />
                  Opposite Bus Stand, Jawahar Nagar,<br />
                  Jalandhar, Punjab – 144001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-emerald-green shrink-0" />
                <a
                  href="tel:7888976462"
                  className="text-xs font-bold text-gray-400 hover:text-white transition-colors"
                >
                  +91 78889 76462
                </a>
              </div>
              <div className="pt-2 border-t border-gray-800">
                <p className="text-[10px] uppercase font-black text-gray-500 tracking-wide">
                  Timing Hours
                </p>
                <p className="text-xs text-gray-400 font-extrabold mt-0.5">
                  Mon – Sun: 9:30 AM – 9:30 PM
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer bottom block */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500 font-semibold flex items-center gap-1">
            <span>© {currentYear} Dr. Dua Clinic Jalandhar. All Rights Reserved.</span>
          </p>

          <div className="flex items-center gap-4 text-gray-500 font-semibold">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <span className="text-[10px] text-gray-600 font-bold uppercase">Jalandhar, Punjab</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
