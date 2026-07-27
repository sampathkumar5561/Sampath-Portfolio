'use client';

import React from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { Check, Code } from 'lucide-react';

export default function AboutPage() {
  const { data } = useCMS();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-20 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-sandstone-300 dark:border-obsidian-700 pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-bronze-600 dark:text-bronze-400 font-bold">
          01 • Biography & Monograph
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif font-light tracking-tight">About Sampath Kumar</h1>
        <p className="font-mono text-xs text-sandstone-800 dark:text-sandstone-300 max-w-2xl">
          Architecture Student, Researcher & Designer specializing in Sustainable Systems, Brutalist Monolithic Tectonics, Climate Micro-Modeling, and Tactile Material Exploration.
        </p>
      </div>

      {/* Portrait & Biography Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Portrait & Quick Parameters */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative border border-sandstone-300 dark:border-obsidian-700 overflow-hidden group shadow-md">
            <img
              src={data.bio.portraitUrl}
              alt={data.bio.name}
              className="w-full h-[460px] object-cover img-reveal-hover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 text-white font-mono text-xs">
              <div className="font-serif text-lg font-bold">{data.bio.name}</div>
              <div className="text-[10px] text-sandstone-300">{data.bio.title}</div>
              <div className="text-[10px] text-bronze-400 mt-1 font-bold">{data.bio.location}</div>
            </div>
          </div>

          <div className="bg-sandstone-200 dark:bg-obsidian-800 p-6 border border-sandstone-300 dark:border-obsidian-700 space-y-4 font-mono text-xs shadow-sm">
            <div className="font-serif font-bold text-xs uppercase tracking-widest text-bronze-600 dark:text-bronze-400 border-b border-sandstone-300 dark:border-obsidian-700 pb-2">
              Direct Contact & Socials
            </div>
            <div className="space-y-1 text-sandstone-900 dark:text-sandstone-200">
              <div><strong className="text-sandstone-800 dark:text-sandstone-400">Email:</strong> {data.bio.email}</div>
              <div><strong className="text-sandstone-800 dark:text-sandstone-400">Phone:</strong> {data.bio.phone}</div>
              <div><strong className="text-sandstone-800 dark:text-sandstone-400">Location:</strong> {data.bio.location}</div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={data.bio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 border border-bronze-600 text-bronze-600 dark:text-bronze-400 hover:bg-bronze-600 hover:text-white transition-all text-[10px] font-bold"
              >
                LinkedIn ↗
              </a>
              <a
                href={data.bio.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 border border-bronze-600 text-bronze-600 dark:text-bronze-400 hover:bg-bronze-600 hover:text-white transition-all text-[10px] font-bold"
              >
                Behance ↗
              </a>
              <Link
                href="/resume"
                className="px-3 py-1 bg-bronze-600 text-white font-bold text-[10px]"
              >
                Download CV ↗
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Full Biography, Journey & Philosophy */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl font-serif font-light tracking-tight text-sandstone-900 dark:text-white border-b border-sandstone-300 dark:border-obsidian-700 pb-2">
              Architectural Philosophy
            </h2>
            <p className="text-base text-sandstone-800 dark:text-sandstone-200 leading-relaxed font-light whitespace-pre-line">
              {data.bio.biography}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-serif font-light tracking-tight text-sandstone-900 dark:text-white border-b border-sandstone-300 dark:border-obsidian-700 pb-2">
              Academic & Design Journey
            </h2>
            <p className="text-sm text-sandstone-800 dark:text-sandstone-300 leading-relaxed whitespace-pre-line">
              {data.bio.journey}
            </p>
          </div>

          {/* Areas of Interest Grid */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-bronze-600 dark:text-bronze-400 font-bold">
              Core Areas of Interest
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.bio.areasOfInterest.map((interest, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-sandstone-200 dark:bg-obsidian-800 border border-sandstone-300 dark:border-obsidian-700 font-mono text-xs text-sandstone-900 dark:text-sandstone-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-bronze-600 dark:bg-bronze-400" />
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Future Goals */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-bronze-600 dark:text-bronze-400 font-bold">
              Future Architectural Goals
            </h3>
            <ul className="space-y-2 font-mono text-xs text-sandstone-800 dark:text-sandstone-300">
              {data.bio.futureGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-bronze-600 dark:text-bronze-400 font-bold">→</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Software & Architectural Skills Grid */}
      <section className="space-y-8 pt-12 border-t border-sandstone-300 dark:border-obsidian-700">
        <div className="border-b border-sandstone-300 dark:border-obsidian-700 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-bronze-600 dark:text-bronze-400 font-bold">
            Technical Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight">Software Stack & Architectural Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.skillsList.map((skillGroup, idx) => (
            <div
              key={idx}
              className="bg-sandstone-200 dark:bg-obsidian-800 p-6 border border-sandstone-300 dark:border-obsidian-700 space-y-4 shadow-sm"
            >
              <div className="font-serif font-bold text-sm uppercase tracking-wider text-bronze-600 dark:text-bronze-400 border-b border-sandstone-300 dark:border-obsidian-700 pb-2 flex items-center justify-between">
                <span>{skillGroup.category}</span>
                <Code className="w-4 h-4 opacity-70" />
              </div>
              <ul className="space-y-2 text-xs font-mono text-sandstone-900 dark:text-sandstone-200">
                {skillGroup.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-bronze-600 dark:bg-bronze-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Timeline & Milestone Log */}
      <section className="space-y-8 pt-8">
        <div className="border-b border-sandstone-300 dark:border-obsidian-700 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-bronze-600 dark:text-bronze-400 font-bold">
            Chronological Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-tight">Milestones & Education</h2>
        </div>

        <div className="relative border-l border-bronze-600/50 dark:border-bronze-400/50 ml-4 pl-6 space-y-10">
          {data.education.map((edu, idx) => (
            <div key={idx} className="relative space-y-2">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-bronze-600 dark:bg-bronze-400" />
              <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 bg-bronze-600/10 text-bronze-600 dark:bg-bronze-400/20 dark:text-bronze-400 font-bold">
                {edu.duration}
              </span>
              <h3 className="text-2xl font-serif font-light text-sandstone-900 dark:text-white">{edu.institution}</h3>
              <p className="font-mono text-xs text-sandstone-800 dark:text-sandstone-300 font-bold">{edu.degree}</p>
              <ul className="list-disc list-inside text-xs font-mono text-sandstone-800 dark:text-sandstone-300 space-y-1 pt-2">
                {edu.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
          ))}

          {data.achievements.map((ach, idx) => (
            <div key={idx} className="relative space-y-2">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-sandstone-900 dark:bg-white" />
              <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 bg-sandstone-900/10 dark:bg-white/10 text-sandstone-900 dark:text-white font-bold">
                {ach.year} • {ach.organization}
              </span>
              <h3 className="text-xl font-serif font-light text-sandstone-900 dark:text-white">{ach.title}</h3>
              <p className="text-xs text-sandstone-800 dark:text-sandstone-300 font-mono">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
