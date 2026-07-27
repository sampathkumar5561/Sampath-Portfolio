'use client';

import React from 'react';
import { useCMS } from '@/context/CMSContext';
import { Download, Printer, GraduationCap, Briefcase, Award, Code, CheckCircle } from 'lucide-react';

export default function ResumePage() {
  const { data } = useCMS();

  const handleDownloadResume = () => {
    alert('Initiating download for "Sampath_Kumar_Architectural_Resume_2026.pdf"');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 space-y-12 font-sans">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-6 font-mono text-xs">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
            08 • Curriculum Vitae
          </span>
          <h1 className="text-3xl font-light tracking-tight text-[#111111] dark:text-white">
            Interactive Resume
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#DDDDDD] dark:border-[#333333] hover:bg-[#ECEBE8] dark:hover:bg-[#222222] transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print CV</span>
          </button>
          <button
            onClick={handleDownloadResume}
            className="inline-flex items-center gap-2 px-5 py-2 bg-[#203A31] text-white dark:bg-white dark:text-black font-bold uppercase hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <div className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-8 md:p-12 space-y-10">
        {/* Header Name & Info */}
        <div className="border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-8 space-y-2">
          <h2 className="text-4xl font-extralight tracking-tight text-[#111111] dark:text-white">
            {data.bio.name}
          </h2>
          <p className="font-mono text-sm uppercase tracking-widest text-[#203A31] dark:text-[#709A8A] font-bold">
            {data.bio.title}
          </p>
          <div className="flex flex-wrap gap-4 font-mono text-xs text-[#555555] dark:text-[#AAAAAA] pt-2">
            <span>Location: {data.bio.location}</span>
            <span>•</span>
            <span>Email: {data.bio.email}</span>
            <span>•</span>
            <span>Phone: {data.bio.phone}</span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2 font-mono text-xs">
          <span className="font-bold text-[10px] uppercase tracking-widest text-[#888888]">
            Architectural Profile
          </span>
          <p className="text-[#333333] dark:text-[#CCCCCC] leading-relaxed font-sans text-sm">
            {data.bio.biography}
          </p>
        </div>

        {/* Education */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#203A31] dark:text-[#709A8A] border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </div>
          {data.education.map((edu, idx) => (
            <div key={idx} className="space-y-1 font-mono text-xs">
              <div className="flex justify-between items-start font-bold text-sm text-[#111111] dark:text-white">
                <span>{edu.institution}</span>
                <span className="text-[#888888] font-normal text-xs">{edu.duration}</span>
              </div>
              <p className="text-[#203A31] dark:text-[#709A8A]">{edu.degree}</p>
              <ul className="list-disc list-inside text-[#555555] dark:text-[#AAAAAA] pt-1 space-y-1">
                {edu.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Professional Experience */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#203A31] dark:text-[#709A8A] border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-2">
            <Briefcase className="w-4 h-4" />
            <span>Professional Experience</span>
          </div>
          {data.experiences.map((exp) => (
            <div key={exp.id} className="space-y-2 font-mono text-xs">
              <div className="flex justify-between items-start font-bold text-sm text-[#111111] dark:text-white">
                <span>{exp.role} — {exp.company}</span>
                <span className="text-[#888888] font-normal text-xs">{exp.duration}</span>
              </div>
              <p className="text-[#666666] text-[11px]">{exp.location}</p>
              <ul className="list-disc list-inside text-[#444444] dark:text-[#CCCCCC] space-y-1 font-sans">
                {exp.responsibilities.map((r, rIdx) => (
                  <li key={rIdx}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#203A31] dark:text-[#709A8A] border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-2">
            <Code className="w-4 h-4" />
            <span>Technical Software & Architectural Competencies</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
            {data.skillsList.map((sg, idx) => (
              <div key={idx} className="p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]">
                <span className="font-bold text-[10px] uppercase text-[#888888] block mb-1">{sg.category}</span>
                <div className="flex flex-wrap gap-1">
                  {sg.skills.map((s, sIdx) => (
                    <span key={sIdx} className="px-1.5 py-0.5 bg-[#ECEBE8] dark:bg-[#222222] text-[10px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#203A31] dark:text-[#709A8A] border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-2">
            <Award className="w-4 h-4" />
            <span>Awards & Recognition</span>
          </div>
          <div className="space-y-3 font-mono text-xs">
            {data.achievements.map((ach, idx) => (
              <div key={idx} className="flex justify-between items-start border-b border-dashed border-[#DDDDDD] dark:border-[#333333] pb-2">
                <div>
                  <h4 className="font-bold text-[#111111] dark:text-white">{ach.title}</h4>
                  <p className="text-[#666666] text-[11px]">{ach.organization}</p>
                </div>
                <span className="text-[#888888] font-bold">{ach.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
