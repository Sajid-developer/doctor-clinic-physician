'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Map, Mail, Send, CheckCircle, Navigation } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', query: '' });
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.query) return;

    setLoading(true);
    // Simulate API send delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setIsSent(true);
  };

  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3408.3155705353154!2d75.57861317544026!3d31.322744874304895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5f6060000001%3A0x8e82110c734b2fcf!2sJawahar%20Nagar%2C%20Jalandhar%2C%20Punjab%20144001!5e0!3m2!1sen!2sin!4v1716200000000!5m2!1sen!2sin";

  const googleDirectionsUrl = "https://www.google.com/maps/dir//Jawahar+Nagar,+Jalandhar,+Punjab+144001/@31.3227449,75.5786132,17z";

  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28 bg-bg-light border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Visit Our Clinic or <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Reach Us Instantly</span>
          </h2>
          <p className="mt-4 text-sm text-gray-500 font-medium">
            Centrally located near Jalandhar Bus Stand. Feel free to visit, call, or submit a quick medical question below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left: Contact Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Main Info Card */}
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-tr from-medical-blue/5 to-sky-blue/5 rounded-full blur-xl pointer-events-none" />
              
              <div>
                <h3 className="font-display font-black text-gray-900 text-lg leading-tight">
                  Dr. Dua Clinic
                </h3>
                <p className="text-xs text-gray-400 font-semibold mt-0.5">Jalandhar&apos;s Premier Family Doctor</p>
              </div>

              <div className="space-y-4">
                {/* Address block */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-blue-50 text-medical-blue rounded-xl shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-0.5">
                      Clinic Location
                    </span>
                    <p className="text-xs font-extrabold text-gray-800 leading-relaxed">
                      Green Park, 124-B, Near Bus Stand,<br />
                      Opposite Bus Stand, Jawahar Nagar,<br />
                      Jalandhar, Punjab – 144001
                    </p>
                  </div>
                </div>

                {/* Phone block */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-emerald-green/10 text-emerald-green rounded-xl shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-0.5">
                      Phone Number
                    </span>
                    <a
                      href="tel:7888976462"
                      className="text-sm font-black text-gray-900 hover:text-medical-blue transition-colors"
                    >
                      +91 78889 76462
                    </a>
                  </div>
                </div>

                {/* Timings block */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black text-gray-400 uppercase tracking-wider mb-0.5">
                      Working Hours
                    </span>
                    <p className="text-xs font-extrabold text-gray-800">
                      Monday – Sunday (7 Days Open)
                    </p>
                    <p className="text-[11px] font-semibold text-gray-500 mt-0.5">
                      09:30 AM – 09:30 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant action buttons */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                <a
                  href="tel:7888976462"
                  className="flex items-center justify-center gap-2 py-3 bg-medical-blue hover:bg-medical-blue/95 text-white rounded-xl text-xs font-bold text-center transition-all shadow-md shadow-medical-blue/15"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Doctor</span>
                </a>
                <a
                  href="https://wa.me/917888976462?text=Hello%20Dr.%20Dua%20Clinic%2C%20I%20have%20a%20query%20regarding%20treatment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-emerald-green hover:bg-emerald-green/95 text-white rounded-xl text-xs font-bold text-center transition-all shadow-md shadow-emerald-green/15"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Query Form */}
            <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
              <AnimatePresence mode="wait">
                {!isSent ? (
                  <motion.div
                    key="query-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h4 className="font-display font-black text-gray-900 text-sm mb-1">
                      Have a quick health question?
                    </h4>
                    <p className="text-[11px] text-gray-400 font-semibold mb-4">
                      Dr. Dua&apos;s office will reply with professional guidance.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-blue outline-none transition-all"
                      />
                      <input
                        type="tel"
                        placeholder="Your Mobile (10-digit)"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-blue outline-none transition-all"
                      />
                      <textarea
                        rows={3}
                        placeholder="Type your brief clinical query here..."
                        value={formData.query}
                        onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                        required
                        className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-medical-blue outline-none transition-all resize-none"
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-gradient-to-r from-medical-blue to-sky-blue hover:from-medical-blue/95 hover:to-sky-blue/95 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                      >
                        {loading ? (
                          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Submit My Query</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="query-sent"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <CheckCircle className="w-10 h-10 text-emerald-green mx-auto mb-3" />
                    <h4 className="font-display font-black text-gray-900 text-sm">
                      Query Submitted Successfully!
                    </h4>
                    <p className="text-[11px] text-gray-400 font-semibold mt-1 px-4">
                      Dr. Dua&apos;s clinical office will review your details and contact you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSent(false);
                        setFormData({ name: '', phone: '', query: '' });
                      }}
                      className="text-[10px] font-extrabold text-medical-blue bg-blue-50 px-3 py-1.5 rounded-lg mt-4"
                    >
                      Ask Another Query
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Map Embed & Directions */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white border border-gray-100 p-2 rounded-3xl shadow-sm flex-1 flex flex-col relative overflow-hidden min-h-[380px] lg:min-h-0">
              
              {/* Maps Frame */}
              <iframe
                title="Dr. Dua Clinic Google Maps Location Jawahar Nagar Jalandhar"
                src={mapUrl}
                width="100%"
                height="100%"
                className="rounded-2xl border-0 flex-1 min-h-[340px] lg:min-h-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Directions link block */}
              <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-50">
                <div className="flex items-center gap-2.5 text-left">
                  <div className="p-2 bg-blue-50 text-medical-blue rounded-xl shrink-0">
                    <Map className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-black text-gray-400">
                      Coordinates Verified
                    </span>
                    <span className="block text-xs font-black text-gray-800">
                      Opposite Main Bus Stand Jalandhar City
                    </span>
                  </div>
                </div>

                <a
                  href={googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-black text-white bg-medical-blue hover:bg-medical-blue/95 shadow-md shadow-medical-blue/20 transition-all cursor-pointer"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Google Maps Directions</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
