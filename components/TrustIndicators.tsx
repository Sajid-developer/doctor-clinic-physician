'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, Shield, Clock, MapPin, BadgeCheck, Zap } from 'lucide-react';

export default function TrustIndicators() {
  const trustBadges = [
    {
      icon: <Star className="w-5 h-5 text-amber-500 fill-amber-500" />,
      title: "4.9 Google Rating",
      desc: "Based on 167+ Patient Reviews",
      bgColor: "bg-amber-500/5",
      borderColor: "border-amber-500/10"
    },
    {
      icon: <Clock className="w-5 h-5 text-medical-blue" />,
      title: "Open Every Day",
      desc: "Mon – Sun | 9:00 AM – 9:30 PM",
      bgColor: "bg-medical-blue/5",
      borderColor: "border-medical-blue/10"
    },
    {
      icon: <BadgeCheck className="w-5 h-5 text-emerald-green" />,
      title: "Personalized Care",
      desc: "Accurate diagnosis & family health",
      bgColor: "bg-emerald-green/5",
      borderColor: "border-emerald-green/10"
    },
    {
      icon: <MapPin className="w-5 h-5 text-sky-blue" />,
      title: "Central Location",
      desc: "Opposite Bus Stand Jalandhar",
      bgColor: "bg-sky-blue/5",
      borderColor: "border-sky-blue/10"
    }
  ];

  return (
    <div className="bg-white py-10 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex items-center gap-4 p-5 rounded-2xl bg-white border ${badge.borderColor} shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <div className={`p-3 rounded-xl ${badge.bgColor} shrink-0`}>
                {badge.icon}
              </div>
              <div>
                <h4 className="text-sm font-black text-gray-900 leading-tight">
                  {badge.title}
                </h4>
                <p className="text-xs font-semibold text-gray-500 mt-0.5 leading-normal">
                  {badge.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
