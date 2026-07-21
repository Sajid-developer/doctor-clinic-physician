'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  const reviewsList = [
    {
      name: "Rajbir",
      text: "The best treatment after being astrayed by private and govt doctor. I recommend everyone to visit over there to get treated soon and easily.",
      rating: 5,
      role: "Verified Patient",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-blue-600"
    },
    {
      name: "Deepak Kumar",
      text: "Best results of skin pigmentation over here. I specially came from Himachal for melasma treatment.",
      rating: 5,
      role: "Himachal Patient",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-pink-600"
    },
    {
      name: "Tanvir Singh",
      text: "Best results for skin pigmentation. Really satisfied with the treatment.",
      rating: 5,
      role: "Verified Patient",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-emerald-green"
    },
    {
      name: "Love Jeet",
      text: "Best ever experience over here. Highly recommend doctor in Jalandhar.",
      rating: 5,
      role: "Local Resident",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-purple-600"
    },
    {
      name: "Rajiv Lucky",
      text: "Best experience over here. I came from Amritsar for skin problems.",
      rating: 5,
      role: "Amritsar Patient",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-orange-600"
    },
    {
      name: "Gurpreet Singh",
      text: "Best results of nasal allergy. I had sinus issues for two years and finally found relief.",
      rating: 5,
      role: "Sinus Patient",
      source: "Google Review",
      imageUrl: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150&h=150",
      avatarBg: "bg-cyan-600"
    }
  ];

  // Adjust number of visible items based on screen width
  useEffect(() => {
    const handleResize = () => {
      let currentItemsPerView = 3;
      if (window.innerWidth < 640) {
        currentItemsPerView = 1;
      } else if (window.innerWidth < 1024) {
        currentItemsPerView = 2;
      }
      setItemsPerView(currentItemsPerView);
      
      const newMaxIndex = Math.max(0, reviewsList.length - currentItemsPerView);
      setCurrentIndex((prev) => Math.min(prev, newMaxIndex));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [reviewsList.length]);

  const maxIndex = Math.max(0, reviewsList.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 lg:py-28 bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-1 md:mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-black text-medical-blue uppercase tracking-widest block mb-3.5">
              Patient Testimonials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Real Stories of Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-sky-blue">Patient Recovery</span>
            </h2>
            <p className="mt-3 text-sm text-gray-500 font-medium">
              We are honored to have guided over a thousand families back to health. Read reviews from patients across Punjab and Himachal.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 self-end md:self-auto mt-3 md:mt-0">
            <button
              onClick={handlePrev}
              className="p-3 bg-white border border-gray-200/60 rounded-xl hover:bg-gray-50 text-gray-700 shadow-sm hover:shadow transition-all cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white border border-gray-200/60 rounded-xl hover:bg-gray-50 text-gray-700 shadow-sm hover:shadow transition-all cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Window */}
        <div className="relative overflow-hidden -mx-4 px-4 pt-4 pb-2 sm:pb-4">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
            }}
          >
            {reviewsList.map((review, index) => (
              <div
                key={index}
                className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
              >
                <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md hover:border-medical-blue/15 transition-all duration-300 flex flex-col justify-between h-full min-h-[300px]">
                  <div>
                    {/* Stars and Quote */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-medical-blue/10 shrink-0" />
                    </div>

                    {/* Text */}
                    <p className="text-sm font-semibold text-gray-600 leading-relaxed italic mb-8">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  {/* Profile Footer */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden shadow-inner shrink-0 bg-gray-100 border border-gray-200/50">
                      <Image
                        src={review.imageUrl}
                        alt={review.name}
                        width={44}
                        height={44}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900 flex items-center gap-1">
                        {review.name}
                        <BadgeCheck className="w-4 h-4 text-emerald-green shrink-0 fill-emerald-green/10" />
                      </h4>
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold mt-0.5">
                        <span>{review.role}</span>
                        <span>•</span>
                        <span className="text-medical-blue">{review.source}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Pagination dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-1.5 mt-3 sm:mt-6">
            {[...Array(maxIndex + 1)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-6 bg-medical-blue' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}



      </div>
    </section>
  );
}
