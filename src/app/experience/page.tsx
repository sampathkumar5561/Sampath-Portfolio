'use client';

import React from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { Building2, MapPin, Calendar, CheckCircle2, ShieldCheck, Camera, ArrowUpRight } from 'lucide-react';

export default function ExperiencePage() {
  const { data } = useCMS();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-16 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          05 • Professional Practice & Site Logs
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Professional Experience</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Chronological record of architectural practice at design studios, GFC working drawings, structural site coordination, and material testing.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-12">
        {data.experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-8 space-y-8"
          >
            {/* Header info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-6 gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[#203A31] text-white font-bold">
                  {exp.duration}
                </span>
                <h2 className="text-2xl sm:text-3xl font-light text-[#111111] dark:text-white mt-2">
                  {exp.role}
                </h2>
                <div className="font-mono text-xs text-[#203A31] dark:text-[#709A8A] font-bold mt-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span>{exp.company} • {exp.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 max-w-md">
                {exp.softwareUsed.map((sw, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] font-mono text-[10px]"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>

            {/* Responsibilities & Work Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-mono text-xs uppercase font-bold text-[#888888]">
                  Key Responsibilities & Deliverables
                </h3>
                <ul className="space-y-3 font-mono text-xs text-[#333333] dark:text-[#CCCCCC]">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#203A31] dark:text-[#709A8A] flex-shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-[#F7F6F2] dark:bg-[#111111] p-5 border border-[#DDDDDD] dark:border-[#2D2D2D] space-y-3 font-mono text-xs">
                  <span className="font-bold text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
                    Construction Site Exposure
                  </span>
                  <p className="text-[#444444] dark:text-[#CCCCCC] leading-relaxed">
                    {exp.constructionExposure}
                  </p>
                </div>

                <div className="space-y-2 font-mono text-xs">
                  <span className="text-[10px] uppercase text-[#888888]">Projects Contributed</span>
                  <ul className="list-disc list-inside text-[#333333] dark:text-[#CCCCCC]">
                    {exp.projectsWorkedOn.map((p, pIdx) => (
                      <li key={pIdx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Site Images */}
            {exp.images && exp.images.length > 0 && (
              <div className="pt-4 border-t border-[#DDDDDD] dark:border-[#2D2D2D] space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#888888]">
                  On-Site Inspection Photography
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {exp.images.map((img, iIdx) => (
                    <img
                      key={iIdx}
                      src={img}
                      alt="Site Inspection photo"
                      className="w-full h-36 object-cover border border-[#DDDDDD] dark:border-[#333333]"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
