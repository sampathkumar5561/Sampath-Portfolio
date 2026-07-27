'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BlueprintLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide scrollbar during preloader intro
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = 'unset';
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-concrete-900 text-concrete-100 flex flex-col items-center justify-center font-mono select-none overflow-hidden"
        >
          {/* Monolithic Solid Block SK Logo & SAMPATH KUMAR Name */}
          <div className="flex flex-col items-center justify-center space-y-10 text-center">
            {/* Monolithic Solid Terracotta Block with Negative SK Cutout */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-36 h-36 sm:w-44 sm:h-44 bg-terracotta-500 text-concrete-900 flex items-center justify-center font-display font-black text-6xl sm:text-7xl tracking-tighter shadow-2xl border border-concrete-100/10 hover:scale-105 transition-transform"
            >
              <span className="select-none tracking-tight">SK</span>
            </motion.div>

            {/* SAMPATH KUMAR Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase"
            >
              SAMPATH KUMAR
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
