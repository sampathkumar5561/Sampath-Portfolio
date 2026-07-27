'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BlueprintLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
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
          {/* Conceptual Brutalist SK Logo & SAMPATH KUMAR Name */}
          <div className="flex flex-col items-center justify-center space-y-10 text-center">
            {/* Conceptual Brutalist Architectural SK Emblem */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-8 border-2 border-terracotta-500 bg-concrete-900 shadow-2xl flex flex-col items-center justify-center"
            >
              {/* Corner Architectural Intersection Plus (+) Nodes */}
              <span className="absolute -top-2 -left-2 font-mono text-sm text-terracotta-500 font-bold leading-none select-none">+</span>
              <span className="absolute -top-2 -right-2 font-mono text-sm text-terracotta-500 font-bold leading-none select-none">+</span>
              <span className="absolute -bottom-2 -left-2 font-mono text-sm text-terracotta-500 font-bold leading-none select-none">+</span>
              <span className="absolute -bottom-2 -right-2 font-mono text-sm text-terracotta-500 font-bold leading-none select-none">+</span>

              {/* Structural S | K Monogram */}
              <div className="flex items-center gap-3 font-display font-black text-6xl sm:text-8xl tracking-tighter text-concrete-100">
                <span>S</span>
                <span className="w-2.5 h-16 sm:h-20 bg-terracotta-500 block" />
                <span>K</span>
              </div>

              {/* Sub-label Tectonic Marker */}
              <div className="mt-3 font-mono text-[9px] uppercase tracking-[0.3em] text-terracotta-400 font-bold">
                TECTONIC MATRIX
              </div>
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
