/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from "react";
import { GraduationCap, ShieldCheck, Mail, MapPin, ExternalLink, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="footer" className="bg-charcoal text-white/80 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Logo & Info column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-accent-yellow text-charcoal p-2.5 rounded-xl border border-white/10">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="block font-serif font-bold text-white text-lg tracking-tight">
                  BICTE Portal
                </span>
                <span className="block font-mono text-[9px] text-accent-yellow uppercase tracking-widest font-semibold">
                  Tribhuvan University
                </span>
              </div>
            </div>

            <p className="font-sans text-white/70 text-sm leading-relaxed max-w-sm">
              Supporting the next generation of educational developers, tech teachers, and software engineers in Nepal.
            </p>

            <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-3 rounded-xl w-fit">
              <ShieldCheck className="h-4 w-4 text-accent-yellow" />
              <span className="font-sans text-xs text-white/95 font-semibold">
                TSC Accredited Program
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <a href="#about" className="hover:text-accent-yellow transition-colors">
                  Degree Overview
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-accent-yellow transition-colors">
                  Key Benefits
                </a>
              </li>
              <li>
                <a href="#eligibility" className="hover:text-accent-yellow transition-colors">
                  Entry Checker
                </a>
              </li>
              <li>
                <a href="#curriculum" className="hover:text-accent-yellow transition-colors">
                  Syllabus Breakdown
                </a>
              </li>
              <li>
                <a href="#institutions" className="hover:text-accent-yellow transition-colors">
                  Campuses
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">
              Regulatory Info
            </h4>
            <ul className="space-y-3 font-sans text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-accent-yellow shrink-0 mt-0.5" />
                <span>
                  Faculty of Education, Tribhuvan University, Kirtipur, Kathmandu, Nepal
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-accent-yellow shrink-0" />
                <a href="mailto:info@tufoe.edu.np" className="hover:text-accent-yellow transition-colors">
                  info@tufoe.edu.np
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <ExternalLink className="h-5 w-5 text-accent-yellow shrink-0" />
                <a
                  href="https://tufoe.edu.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-yellow transition-colors inline-flex items-center gap-1"
                >
                  Visit TU FOE Site
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/50 text-center sm:text-left">
            © {new Date().getFullYear()} BICTE Portal. Administered in collaboration with TU Constituent & Affiliate Colleges. All rights reserved.
          </p>

          <button
            onClick={handleScrollToTop}
            className="p-3 bg-white/5 hover:bg-white/10 text-accent-yellow rounded-full transition-all duration-200 cursor-pointer border border-white/10"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
