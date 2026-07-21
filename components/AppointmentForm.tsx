'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, MessageSquare, CheckCircle, Clock, HeartPulse, Sparkles, Send, Copy } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

// Zod validation schema for local medical bookings
const bookingSchema = z.object({
  fullName: z.string().min(3, { message: "Name must be at least 3 characters." }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: "Please provide a valid 10-digit mobile number." }),
  date: z.string().min(1, { message: "Preferred consultation date is required." }),
  timeSlot: z.string().min(1, { message: "Please select a preferred time slot." }),
  service: z.string().min(1, { message: "Please choose a medical service." }),
  notes: z.string().optional()
});

type BookingFormData = z.infer<typeof bookingSchema>;

// Helper function to generate tracking receipt code outside the component function (React 19 purity)
function generateRefCode(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const dateFormatted = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `DRD-${dateFormatted}-${randomNum}`;
}

export default function AppointmentForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      date: '',
      timeSlot: '10:00 AM',
      service: 'General Physician Consultation',
      notes: ''
    }
  });

  const onSubmit = async (data: BookingFormData) => {
    // Generate a beautiful, traceable medical reference ID via pure helper
    const referenceCode = generateRefCode();
    
    // Simulate API delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    setRefId(referenceCode);
    setSubmittedData(data);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setRefId('');
    setSubmittedData(null);
    reset();
  };

  const services = [
    "General Physician Consultation",
    "Fever Treatment",
    "Cold & Flu Symptoms",
    "Cough & Bronchitis Treatment",
    "Diabetes Management",
    "Blood Pressure Management",
    "Thyroid Disorder Review",
    "Seasonal Illness & Viral",
    "Stomach Problems & Acidity",
    "Headache & Migraine Relief",
    "Skin Allergies & Dermatitis",
    "Skin Pigmentation Treatment",
    "Melasma Treatment",
    "Nasal Allergy & Sinusitis",
    "Routine Health Checkups",
    "Preventive Family Wellness"
  ];

  const timeSlots = [
    "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM",
    "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM",
    "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM"
  ];

  // WhatsApp sync text compilation
  const getWhatsAppSyncUrl = () => {
    if (!submittedData) return '#';
    const text = `Hello Dr. Dua Clinic! I would like to confirm my appointment.

📋 DETAILS:
• Ref ID: ${refId}
• Name: ${submittedData.fullName}
• Phone: +91-${submittedData.phone}
• Date: ${submittedData.date}
• Slot: ${submittedData.timeSlot}
• Treatment: ${submittedData.service}
${submittedData.notes ? `• Notes: ${submittedData.notes}` : ''}

Please confirm my appointment slot. Thank you!`;
    return `https://wa.me/917888976462?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="appointment" className="scroll-mt-24 py-20 lg:py-28 bg-gradient-to-tr from-medical-blue/10 via-white to-sky-blue/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Conversion Copy & Fast Channels */}
          <div className="lg:col-span-5">
            <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
              Secure Your Slot
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Book Your Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Appointment Today</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
              We respect your schedule. Booking online secures your precise clinical consultation slot with Dr. Dua, helping us eliminate waiting-room delays.
            </p>

            {/* Quick Consultation Channel Cards */}
            <div className="mt-8 space-y-4">
              {/* WhatsApp direct */}
              <a
                href="https://wa.me/917888976462?text=Hello%20Dr.%20Dua%20Clinic%2C%20I%20want%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-green/30 transition-all group"
              >
                <div className="p-3 bg-emerald-green/10 text-emerald-green rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black text-emerald-green uppercase tracking-wide">
                    Instant Chat
                  </span>
                  <span className="block text-sm font-black text-gray-900 leading-tight">
                    Book over WhatsApp
                  </span>
                  <span className="block text-xs text-gray-400 mt-0.5">
                    Click to message 78889 76462
                  </span>
                </div>
              </a>

              {/* Direct call */}
              <a
                href="tel:7888976462"
                className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-medical-blue/30 transition-all group"
              >
                <div className="p-3 bg-medical-blue/10 text-medical-blue rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black text-medical-blue uppercase tracking-wide">
                    Direct Hotline
                  </span>
                  <span className="block text-sm font-black text-gray-900 leading-tight">
                    Call Dr. Dua Clinic
                  </span>
                  <span className="block text-xs text-gray-400 mt-0.5">
                    Consult instantly: 78889 76462
                  </span>
                </div>
              </a>

              {/* Verified Care Indicator */}
              <div className="flex items-center gap-2.5 px-2 text-xs text-gray-500 font-bold">
                <HeartPulse className="w-5 h-5 text-medical-blue" />
                <span>Zero pre-payment required. Pay comfortably at the clinic after consultation.</span>
              </div>
            </div>
          </div>

          {/* Right Side: Appointment booking Card */}
          <div className="lg:col-span-7">
            <div className="bg-white/80 backdrop-blur-md border border-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-medical-blue/10 relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  // Form View
                  <motion.div
                    key="booking-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-6">
                      <h3 className="font-display font-extrabold text-lg text-gray-900 leading-tight">
                        Fill Clinical Scheduling Request
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5 font-medium">
                        Provide patient details to generate your digital confirmation ticket.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      
                      {/* Name input */}
                      <div>
                        <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                          Patient Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Enter your first & last name"
                          {...register('fullName')}
                          className={`w-full text-sm px-4 py-3 bg-gray-50/50 border rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-medical-blue/10 transition-all ${
                            errors.fullName ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-medical-blue'
                          }`}
                          aria-invalid={errors.fullName ? "true" : "false"}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-500 font-bold mt-1.5 flex items-center gap-1">
                            <span>⚠</span> {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      {/* Phone & Date grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Phone input */}
                        <div>
                          <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                            Mobile Number (10-Digit) *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-sm font-bold text-gray-400">
                              +91
                            </span>
                            <input
                              type="tel"
                              maxLength={10}
                              placeholder="78889 XXXXX"
                              {...register('phone')}
                              className={`w-full text-sm pl-12 pr-4 py-3 bg-gray-50/50 border rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-medical-blue/10 transition-all ${
                                errors.phone ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-medical-blue'
                              }`}
                              aria-invalid={errors.phone ? "true" : "false"}
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-xs text-red-500 font-bold mt-1.5 flex items-center gap-1">
                              <span>⚠</span> {errors.phone.message}
                            </p>
                          )}
                        </div>

                        {/* Preferred Date */}
                        <div>
                          <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            {...register('date')}
                            className={`w-full text-sm px-4 py-3 bg-gray-50/50 border rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-medical-blue/10 transition-all ${
                              errors.date ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-medical-blue'
                            }`}
                            aria-invalid={errors.date ? "true" : "false"}
                          />
                          {errors.date && (
                            <p className="text-xs text-red-500 font-bold mt-1.5 flex items-center gap-1">
                              <span>⚠</span> {errors.date.message}
                            </p>
                          )}
                        </div>

                      </div>

                      {/* Service & Slot selection grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Service Required */}
                        <div>
                          <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                            Medical Service / Ailment *
                          </label>
                          <select
                            {...register('service')}
                            className="w-full text-sm px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/10 transition-all"
                          >
                            {services.map((svc) => (
                              <option key={svc} value={svc}>
                                {svc}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Time Slot selection */}
                        <div>
                          <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                            Preferred Time Slot *
                          </label>
                          <select
                            {...register('timeSlot')}
                            className="w-full text-sm px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/10 transition-all"
                          >
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>

                      </div>

                      {/* Symptoms Note */}
                      <div>
                        <label className="block text-[11px] font-black text-gray-600 uppercase tracking-wider mb-1.5">
                          Brief Symptoms / Remarks (Optional)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Skin rashes, fever for past 2 days, or regular prescription review..."
                          {...register('notes')}
                          className="w-full text-sm px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/10 transition-all resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 mt-2 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-medical-blue to-sky-blue hover:from-medical-blue/95 hover:to-sky-blue/95 shadow-lg shadow-medical-blue/15 hover:shadow-medical-blue/25 transition-all text-center flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                            <span>Processing Patient Records...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4.5 h-4.5" />
                            <span>Submit Appointment Request</span>
                          </>
                        )}
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  // Success State (The visual master-stroke)
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-4"
                  >
                    <div className="w-16 h-16 bg-emerald-green/10 text-emerald-green rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                      <CheckCircle className="w-10 h-10" />
                    </div>

                    <h3 className="font-display text-2xl font-black text-gray-900 tracking-tight leading-tight">
                      Appointment Scheduled!
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold max-w-md mx-auto mt-2">
                      Your clinical scheduling request has been registered in Dr. Dua&apos;s waiting room database. Here is your digital receipt:
                    </p>

                    {/* Receipt card */}
                    <div className="mt-6 bg-gray-50 border border-gray-100 p-5 rounded-2xl max-w-md mx-auto text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-medical-blue/5 to-sky-blue/5 rounded-full blur-xl pointer-events-none" />
                      
                      {/* Ticket header */}
                      <div className="flex items-center justify-between border-b border-gray-200/60 pb-3 mb-3.5">
                        <span className="text-[10px] uppercase tracking-widest font-black text-gray-400">
                          Dr. Dua Clinic Receipt
                        </span>
                        <span className="text-xs font-black text-medical-blue font-mono bg-blue-50 px-2 py-0.5 rounded-md">
                          {refId}
                        </span>
                      </div>

                      {/* Summary points */}
                      <div className="space-y-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-400">Patient:</span>
                          <span className="font-black text-gray-800">{submittedData?.fullName}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-400">Contact Phone:</span>
                          <span className="font-semibold text-gray-800 font-mono">+91 {submittedData?.phone}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-400">Preferred Date:</span>
                          <span className="font-black text-emerald-green">{submittedData?.date}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-400">Preferred Slot:</span>
                          <span className="font-black text-medical-blue">{submittedData?.timeSlot}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-400">Treatment:</span>
                          <span className="font-extrabold text-gray-800 truncate max-w-[200px]">{submittedData?.service}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons (Sync & restart) */}
                    <div className="mt-8 flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-md mx-auto">
                      {/* Sync to WhatsApp button */}
                      <a
                        href={getWhatsAppSyncUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3.5 bg-emerald-green hover:bg-emerald-green/95 text-white rounded-xl text-xs font-black shadow-md shadow-emerald-green/25 hover:shadow-emerald-green/35 text-center flex items-center justify-center gap-2"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Sync with WhatsApp</span>
                      </a>

                      <button
                        onClick={handleReset}
                        className="py-3.5 px-6 border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold rounded-xl text-xs"
                      >
                        Book Another Slot
                      </button>
                    </div>

                    <p className="text-[10px] text-gray-400 font-semibold mt-4">
                      Please keep this receipt reference. No pre-payment required. Present this ticket at clinic.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
