'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'The Gold Collection',
    subtitle: 'Illuminate Your Beauty',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop',
    cta: 'Shop the Collection',
    link: '/shop/gold-collection'
  },
  {
    id: 2,
    title: 'Rose Elegance',
    subtitle: 'Soft, Feminine, Timeless',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=2680&auto=format&fit=crop',
    cta: 'Discover More',
    link: '/shop/rose'
  },
  {
    id: 3,
    title: 'Flawless Skin',
    subtitle: 'Premium Skincare Essentials',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2574&auto=format&fit=crop',
    cta: 'Explore Skincare',
    link: '/shop/skincare'
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-farmelle-beige">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Elegant overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-farmelle-taupe/60 via-farmelle-taupe/20 to-transparent" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-lg">
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-farmelle-gold font-sans uppercase tracking-[0.3em] text-sm mb-4"
                >
                  {slides[current].subtitle}
                </motion.h3>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-farmelle-white font-serif text-5xl md:text-7xl mb-8 leading-tight"
                >
                  {slides[current].title}
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Link 
                    href={slides[current].link}
                    className="inline-block bg-farmelle-white text-farmelle-taupe font-bold uppercase tracking-wider text-sm py-4 px-10 hover:bg-farmelle-pink hover:text-farmelle-white transition-all duration-300 shadow-lg"
                  >
                    {slides[current].cta}
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-farmelle-white hover:text-farmelle-gold transition-colors z-10"
      >
        <ChevronLeft size={40} strokeWidth={1} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-farmelle-white hover:text-farmelle-gold transition-colors z-10"
      >
        <ChevronRight size={40} strokeWidth={1} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1 transition-all duration-500 ${current === idx ? 'w-12 bg-farmelle-gold' : 'w-6 bg-farmelle-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
