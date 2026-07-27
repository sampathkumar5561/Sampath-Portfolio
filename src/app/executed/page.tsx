'use client';

import React from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { CheckCircle, AlertCircle, ArrowUpRight, Wrench, ShieldCheck, MapPin } from 'lucide-react';

export default function ExecutedProjectsPage() {
  const { data } = useCMS();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-16 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          06 • Built Work & Fabrication
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Executed Projects</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Dedicated portfolio showcasing physical structure execution, on-site problem solving, material joinery, and completed community builds.
        </p>
      </div>

      {/* Executed Items */}
      <div className="space-y-12">
        {data.executedProjects.map((item) => (
          <div
            key={item.id}
            className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-8 space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-6 gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 bg-green-800 text-white font-bold">
                  {item.constructionProgress}
                </span>
                <h2 className="text-3xl font-light text-[#111111] dark:text-white mt-2">
                  {item.title}
                </h2>
                <div className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] mt-1">
                  Client: <strong className="text-[#111111] dark:text-white">{item.client}</strong> • Location: <strong>{item.location}</strong>
                </div>
              </div>

              <div className="font-mono text-xs text-right">
                <span className="block text-[10px] uppercase text-[#888888]">Role</span>
                <span className="font-bold text-[#203A31] dark:text-[#709A8A]">{item.role}</span>
              </div>
            </div>

            {/* Execution Photos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {item.executionPhotos.map((photo, pIdx) => (
                <div key={pIdx} className="relative h-72 overflow-hidden border border-[#DDDDDD] dark:border-[#333333]">
                  <img
                    src={photo}
                    alt={item.title}
                    className="w-full h-full object-cover img-reveal-hover"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/80 text-white font-mono text-[9px] uppercase px-2 py-0.5">
                    Execution Log Photo 0{pIdx + 1}
                  </div>
                </div>
              ))}
            </div>

            {/* Challenges vs Solutions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="p-5 bg-[#F7F6F2] dark:bg-[#111111] border border-amber-300 dark:border-amber-900 space-y-2">
                <span className="font-bold text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  On-Site Construction Challenge
                </span>
                <p className="text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                  {item.challenges}
                </p>
              </div>

              <div className="p-5 bg-[#F7F6F2] dark:bg-[#111111] border border-green-300 dark:border-green-900 space-y-2">
                <span className="font-bold text-[10px] uppercase tracking-widest text-green-700 dark:text-green-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  Implemented Engineering Solution
                </span>
                <p className="text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                  {item.solutions}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
