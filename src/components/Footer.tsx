'use client';

import React from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { data } = useCMS();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-concrete-200 dark:bg-concrete-800 border-t border-concrete-300 dark:border-concrete-700 text-concrete-900 dark:text-concrete-100 font-sans pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        {/* Monograph Top Quote & Call to Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-concrete-300 dark:border-concrete-700 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 border border-terracotta-500/30 px-2 py-0.5 font-bold">
              Brutalist Architectural Monograph
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight leading-tight">
              Designing spaces through sustainability, raw materials, research, and human sensory experience.
            </h2>
            <p className="font-mono text-xs text-concrete-800 dark:text-concrete-300">
              Open for architecture firm positions, research collaborations, thesis inquiries, and selective freelance projects.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-between items-start lg:items-end space-y-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-terracotta-500 text-white font-mono text-xs uppercase tracking-wider hover:bg-terracotta-600 transition-colors shadow-sm font-bold"
            >
              <span>Initiate Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="font-mono text-[11px] text-concrete-800 dark:text-concrete-300 text-left lg:text-right">
              <div>{data.bio.email}</div>
              <div>{data.bio.location}</div>
            </div>
          </div>
        </div>

        {/* Links & Navigation Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono">
          <div className="space-y-3">
            <div className="font-display font-bold text-xs uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400">
              Selected Index
            </div>
            <ul className="space-y-2 text-concrete-800 dark:text-concrete-300">
              <li>
                <Link href="/projects" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  All Projects & Studies
                </Link>
              </li>
              <li>
                <Link href="/thesis" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Academic Thesis Monograph
                </Link>
              </li>
              <li>
                <Link href="/executed" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Executed Projects
                </Link>
              </li>
              <li>
                <Link href="/materials" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Material Exploration Library
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-display font-bold text-xs uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400">
              Documentation
            </div>
            <ul className="space-y-2 text-concrete-800 dark:text-concrete-300">
              <li>
                <Link href="/photography" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Architectural Photography
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Research Papers & Writings
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Professional Experience
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors">
                  Interactive Resume & CV
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-display font-bold text-xs uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400">
              Digital Channels
            </div>
            <ul className="space-y-2 text-concrete-800 dark:text-concrete-300">
              <li>
                <a
                  href={data.bio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors flex items-center gap-1"
                >
                  LinkedIn <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={data.bio.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors flex items-center gap-1"
                >
                  Behance Portfolio <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={data.bio.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors flex items-center gap-1"
                >
                  Instagram ArchPhoto <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={data.bio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors flex items-center gap-1"
                >
                  GitHub Parametrics <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-display font-bold text-xs uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400">
              Admin & CMS
            </div>
            <ul className="space-y-2 text-concrete-800 dark:text-concrete-300">
              <li>
                <Link href="/admin" className="text-terracotta-500 dark:text-terracotta-400 font-bold hover:underline">
                  Admin CMS Portal (/admin)
                </Link>
              </li>
              <li>
                <span className="text-[10px] text-concrete-800 dark:text-concrete-400">Built with Next.js 15, TypeScript & Tailwind</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-concrete-300 dark:border-concrete-700 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-concrete-800 dark:text-concrete-400 gap-4">
          <div>
            © {new Date().getFullYear()} SAMPATH KUMAR • BRUTALIST ARCHITECTURAL MONOGRAPH.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors border border-concrete-300 dark:border-concrete-700 px-3 py-1"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
