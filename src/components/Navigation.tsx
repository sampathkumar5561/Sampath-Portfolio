'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCMS } from '@/context/CMSContext';
import { CommandPalette } from '@/components/CommandPalette';
import { Search, Moon, Sun, Grid, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { draftMode, toggleDraftMode, darkMode, toggleDarkMode } = useCMS();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Thesis', href: '/thesis' },
    { label: 'Experience', href: '/experience' },
    { label: 'Executed', href: '/executed' },
    { label: 'Materials', href: '/materials' },
    { label: 'Photography', href: '/photography' },
    { label: 'Research', href: '/research' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel border-b border-concrete-300 dark:border-concrete-700 py-3 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Conceptual Brutalist Brand Monogram */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative border border-terracotta-500 bg-concrete-900 px-2 py-1 flex items-center gap-1 font-display font-black text-xs tracking-tighter text-white">
              <span className="absolute -top-1 -left-1 text-[8px] text-terracotta-500 font-mono font-bold">+</span>
              <span className="absolute -top-1 -right-1 text-[8px] text-terracotta-500 font-mono font-bold">+</span>
              <span className="absolute -bottom-1 -left-1 text-[8px] text-terracotta-500 font-mono font-bold">+</span>
              <span className="absolute -bottom-1 -right-1 text-[8px] text-terracotta-500 font-mono font-bold">+</span>
              <span>S</span>
              <span className="w-1 h-3 bg-terracotta-500 block" />
              <span>K</span>
            </div>
            <div>
              <span className="block font-display font-bold text-base tracking-tight text-concrete-900 dark:text-concrete-100">
                SAMPATH KUMAR
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
                Brutalist Architectural Monograph
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-mono">
            {navLinks.slice(0, 8).map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-terracotta-500 dark:text-terracotta-400 font-bold'
                      : 'text-concrete-900 hover:text-terracotta-500 dark:text-concrete-200 dark:hover:text-terracotta-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-terracotta-500 dark:bg-terracotta-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Controls & Triggers */}
          <div className="flex items-center gap-2 font-mono text-xs">
            {/* Search Command Palette Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 border border-concrete-300 dark:border-concrete-700 hover:bg-concrete-200 dark:hover:bg-concrete-800 transition-colors flex items-center gap-2 text-concrete-800 dark:text-concrete-200"
              title="Command Palette (Ctrl + K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[10px] bg-concrete-200 dark:bg-concrete-800 px-1.5 py-0.5 border border-concrete-300 dark:border-concrete-700">
                Ctrl+K
              </span>
            </button>

            {/* Blueprint Grid Toggle */}
            <button
              onClick={toggleDraftMode}
              className={`p-2 border transition-colors flex items-center gap-1.5 text-[10px] uppercase font-mono ${
                draftMode
                  ? 'border-terracotta-500 bg-terracotta-500 text-white dark:bg-terracotta-400 dark:text-black font-bold'
                  : 'border-concrete-300 dark:border-concrete-700 text-concrete-800 dark:text-concrete-200 hover:bg-concrete-200 dark:hover:bg-concrete-800'
              }`}
              title="Toggle Architectural CAD Grid"
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="hidden md:inline">CAD Grid</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 border border-concrete-300 dark:border-concrete-700 text-concrete-800 dark:text-concrete-200 hover:bg-concrete-200 dark:hover:bg-concrete-800 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-terracotta-400" /> : <Moon className="w-3.5 h-3.5 text-terracotta-500" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 border border-concrete-300 dark:border-concrete-700 text-concrete-900 dark:text-white"
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Architectural Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-concrete-100 dark:bg-concrete-900 flex flex-col justify-between p-8 font-sans transition-all duration-300">
          <div className="flex items-center justify-between pb-6 border-b border-concrete-300 dark:border-concrete-700">
            <div className="font-display font-bold text-lg tracking-tight text-concrete-900 dark:text-white">
              SAMPATH KUMAR • MONOGRAPH INDEX
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 border border-concrete-300 dark:border-concrete-700 text-concrete-900 dark:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-8 overflow-y-auto">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="group flex items-center justify-between p-4 border border-concrete-300 dark:border-concrete-700 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 transition-all"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-terracotta-500 dark:text-terracotta-400 group-hover:text-white">
                    0{idx + 1}
                  </span>
                  <span className="font-display font-medium text-lg tracking-wide">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-concrete-300 dark:border-concrete-700 flex justify-between items-center text-xs font-mono text-concrete-800 dark:text-concrete-300">
            <div>Sustainable Brutalist Architecture</div>
            <Link
              href="/admin"
              onClick={() => setIsMenuOpen(false)}
              className="px-3 py-1 border border-terracotta-500 text-terracotta-500 dark:text-terracotta-400 text-[10px] uppercase font-bold"
            >
              Admin CMS
            </Link>
          </div>
        </div>
      )}

      {/* Command Palette Modal */}
      <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
