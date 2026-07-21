'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, Users, Calendar, Award } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: <Star className="w-6 h-6 text-amber-300 fill-amber-300" />,
      number: "4.9★",
      label: "Average Rating",
      desc: "Outstanding Google Score",
    },
    {
      icon: <Award className="w-6 h-6 text-white" />,
      number: "167+",
      label: "Google Reviews",
      desc: "Verified Patient feedback",
    },
    {
      icon: <Calendar className="w-6 h-6 text-white" />,
      number: "7 Days",
      label: "Open Weekly",
      desc: "Continuous Medical Coverage",
    },
    {
      icon: <Users className="w-6 h-6 text-white" />,
      number: "1,000+",
      label: "Happy Patients",
      desc: "Recovered under our care",
    },
  ];

  return (
    <section className="relative py-16 bg-gradient-to-r from-medical-blue to-sky-blue text-white overflow-hidden">
      {/* Visual background overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              {/* Icon Container */}
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl mb-4 text-white shadow-inner">
                {stat.icon}
              </div>

              {/* Number */}
              <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none">
                {stat.number}
              </span>

              {/* Label */}
              <h3 className="text-sm font-extrabold mt-3 tracking-wide">
                {stat.label}
              </h3>

              {/* Desc */}
              <p className="text-[11px] font-medium text-white/70 mt-1 leading-normal">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
