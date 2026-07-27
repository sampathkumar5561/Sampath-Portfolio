'use client';

import React, { useState } from 'react';
import { useCMS } from '@/context/CMSContext';
import { Mail, Phone, MapPin, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { data } = useCMS();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Architecture Firm Application / Position',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-16 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          09 • Direct Dialogue & Inquiries
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Initiate Conversation</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Available for architecture firm positions, research collaborations, thesis presentations, and selective commissions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Info & Social Channels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-6 font-mono text-xs">
            <span className="font-bold text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A] border-b border-[#DDDDDD] dark:border-[#333333] pb-2 block">
              Contact Matrix
            </span>

            <div className="space-y-4 text-[#333333] dark:text-[#CCCCCC]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#203A31] dark:text-[#709A8A] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-[#888888] uppercase">Direct Email</span>
                  <a href={`mailto:${data.bio.email}`} className="font-bold text-sm text-[#111111] dark:text-white hover:underline">
                    {data.bio.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#203A31] dark:text-[#709A8A] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-[#888888] uppercase">Phone / WhatsApp</span>
                  <span className="font-bold text-sm text-[#111111] dark:text-white">{data.bio.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#203A31] dark:text-[#709A8A] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-[#888888] uppercase">Location</span>
                  <span className="font-bold text-sm text-[#111111] dark:text-white">{data.bio.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DDDDDD] dark:border-[#333333] space-y-2">
              <span className="text-[10px] text-[#888888] uppercase block">Digital Portfolios</span>
              <div className="flex flex-col space-y-1">
                <a
                  href={data.bio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#203A31] dark:hover:text-white flex items-center justify-between py-1 border-b border-[#DDDDDD] dark:border-[#222222]"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={data.bio.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#203A31] dark:hover:text-white flex items-center justify-between py-1 border-b border-[#DDDDDD] dark:border-[#222222]"
                >
                  <span>Behance Portfolio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={data.bio.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#203A31] dark:hover:text-white flex items-center justify-between py-1 border-b border-[#DDDDDD] dark:border-[#222222]"
                >
                  <span>Instagram ArchPhoto</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Map Simulation Frame */}
          <div className="relative h-64 border border-[#DDDDDD] dark:border-[#2A2A2A] overflow-hidden bg-[#ECEBE8] dark:bg-[#181818] p-4 flex flex-col justify-between font-mono text-xs">
            <div className="flex justify-between items-start">
              <span className="text-[10px] uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                STUDIO COORDINATES
              </span>
              <span className="text-[10px] text-[#888888]">12.9716° N, 77.5946° E</span>
            </div>
            <div className="text-center space-y-1 my-auto">
              <div className="text-lg font-light text-[#111111] dark:text-white">BANGALORE / CHENNAI</div>
              <p className="text-[10px] text-[#777777]">SOUTH ASIAN TROPICAL CLIMATE MATRIX ZONE</p>
            </div>
            <div className="text-[9px] text-[#888888] text-right">GOOGLE MAPS API INTEGRATED</div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7 bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2A2A2A] font-sans">
          {submitted ? (
            <div className="text-center py-12 space-y-4 font-mono">
              <CheckCircle2 className="w-12 h-12 text-[#203A31] dark:text-[#709A8A] mx-auto" />
              <h3 className="text-2xl font-light text-[#111111] dark:text-white">Message Transmitted</h3>
              <p className="text-xs text-[#555555] dark:text-[#AAAAAA] max-w-md mx-auto">
                Thank you for reaching out, {formData.name}. Sampath Kumar will review your inquiry and respond promptly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 bg-[#203A31] text-white text-xs font-bold uppercase mt-4"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-4">
                <h3 className="text-2xl font-light text-[#111111] dark:text-white">Dispatch Inquiry</h3>
                <p className="font-mono text-xs text-[#666666] dark:text-[#AAAAAA] mt-1">
                  Fill in the details below to initiate contact directly with Sampath Kumar.
                </p>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Architect Sarah Chen"
                    className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none focus:border-[#203A31]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@studio-architecture.com"
                    className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none focus:border-[#203A31]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Inquiry Purpose *</label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none focus:border-[#203A31]"
                  >
                    <option>Architecture Firm Application / Position</option>
                    <option>Internship / Design Collaboration</option>
                    <option>Freelance / Private Project Inquiry</option>
                    <option>Thesis Monograph Discussion</option>
                    <option>Architectural Photography Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Message / Details *</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe project scope, firm details, or inquiry parameters..."
                    className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none focus:border-[#203A31]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#203A31] text-white dark:bg-white dark:text-black font-mono text-xs uppercase font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md"
              >
                <span>Dispatch Inquiry</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
