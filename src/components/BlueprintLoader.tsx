'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BlueprintLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-concrete-900 text-concrete-100 flex flex-col items-center justify-center font-mono select-none overflow-hidden"
        >
          {/* Central SK Logo & SAMPATH KUMAR Name Only */}
          <div className="flex flex-col items-center justify-center space-y-8 text-center">
            {/* Monumental SK Badge */}
            <motion.div
              initial={{ scale: 0.8, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-40 h-40 md:w-52 md:h-52 bg-terracotta-500 text-white flex items-center justify-center font-display font-black text-8xl md:text-9xl tracking-tighter shadow-2xl border-4 border-concrete-100/20"
            >
              SK
              {/* Corner Framing Marks */}
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-white" />
              <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-white" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-white" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-white" />
            </motion.div>

            {/* SAMPATH KUMAR Title Only */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase"
            >
              SAMPATH KUMAR
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
