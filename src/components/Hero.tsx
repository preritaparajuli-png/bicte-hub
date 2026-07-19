/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from "react";
import { BookOpen, Sparkles, Terminal, Award, ChevronRight, Laptop, Users, GraduationCap, Code } from "lucide-react";
import { introData } from "../data";
import { motion } from "motion/react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-cream overflow-hidden border-b border-charcoal/10"
    >
      {/* Decorative Premium Grid Lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(11,59,36,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,59,36,0.03)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Elegant Forest and Cyan Blur Orbs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-grass/10 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-charcoal/5 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest"
            >
              <Sparkles className="h-3 w-3 text-charcoal" />
              Tribhuvan University Official Program
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif font-extrabold text-charcoal tracking-tight leading-[1.1]"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl block">
                Shape the Future of
              </span>
              <span className="text-4xl sm:text-5xl md:text-6xl block text-charcoal mt-2 relative inline-block">
                Modern IT Education
                <span className="absolute left-0 bottom-1 w-full h-1.5 bg-grass -z-10 rounded-full" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-charcoal/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              The <strong>BICTE</strong> degree is a perfect blend of high-demand computer coding and modern, practical teaching skills. Gain the real-world skills needed to lead, code, and teach in Nepal and beyond.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <button
                onClick={() => handleScrollTo("#curriculum")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal/90 text-white font-sans text-base font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-premium-lg transition-all duration-300 border border-charcoal/10 cursor-pointer"
              >
                Explore Syllabus
                <ChevronRight className="h-5 w-5 text-accent-yellow animate-pulse" />
              </button>
              <button
                onClick={() => handleScrollTo("#eligibility")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-purple-card border border-charcoal/15 text-charcoal font-sans text-base font-semibold px-8 py-4 rounded-full shadow-xs hover:shadow-premium transition-all duration-300 cursor-pointer"
              >
                Check Admission Rules
              </button>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-charcoal/10 text-left"
            >
              <div>
                <span className="block font-serif font-bold text-3xl sm:text-4xl text-charcoal">
                  {introData.creditHours} Hrs
                </span>
                <span className="block font-mono text-[10px] text-charcoal/60 uppercase tracking-widest mt-1">
                  Full Course Credits
                </span>
              </div>
              <div>
                <span className="block font-serif font-bold text-3xl sm:text-4xl text-charcoal">
                  4 Years
                </span>
                <span className="block font-mono text-[10px] text-charcoal/60 uppercase tracking-widest mt-1">
                  8 Semesters
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-serif font-bold text-3xl sm:text-4xl text-charcoal font-extrabold">
                  60% Labs
                </span>
                <span className="block font-mono text-[10px] text-grass uppercase tracking-widest mt-1 font-bold">
                  Practical Focus
                </span>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Block */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md bg-purple-card border border-charcoal/10 p-8 rounded-[2.5rem] shadow-premium relative overflow-hidden"
            >
              {/* Premium Top Line Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-grass via-charcoal to-accent-yellow" />
              
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-charcoal/10 pb-3">
                  <span className="font-serif font-bold text-sm text-charcoal">BICTE Program Core</span>
                  <span className="inline-flex h-2 w-2 rounded-full bg-magenta animate-ping" />
                </div>

                <div className="space-y-4">
                  {/* Practical Coding Focus Block */}
                  <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-cream/40 transition-colors">
                    <div className="bg-charcoal text-accent-yellow p-2.5 rounded-xl">
                      <Code className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">Practical Programming</h4>
                      <p className="text-xs text-charcoal/70 mt-0.5">Learn modern programming languages like Python, Java, C++, and Web design.</p>
                    </div>
                  </div>

                  {/* Smart Classrooms Block */}
                  <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-cream/40 transition-colors">
                    <div className="bg-grass text-charcoal p-2.5 rounded-xl">
                      <Laptop className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">EdTech Innovation</h4>
                      <p className="text-xs text-charcoal/70 mt-0.5">Master digital learning tools, smart classrooms, and teaching software.</p>
                    </div>
                  </div>

                  {/* TSC License Block */}
                  <div className="flex items-start gap-4 p-3 rounded-2xl hover:bg-cream/40 transition-colors">
                    <div className="bg-charcoal text-accent-yellow p-2.5 rounded-xl">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">Professional License</h4>
                      <p className="text-xs text-charcoal/70 mt-0.5">Instantly qualify for Nepal's Secondary Level Teaching License exam.</p>
                    </div>
                  </div>
                </div>

                {/* Bottom mini badge */}
                <div className="bg-cream p-4 rounded-2xl border border-charcoal/10 flex items-center gap-3">
                  <div className="bg-purple-card text-charcoal p-1.5 rounded-lg border border-charcoal/10 shrink-0">
                    <GraduationCap className="h-5 w-5 text-grass" />
                  </div>
                  <div>
                    <span className="block font-serif font-extrabold text-xs text-charcoal">Tribhuvan University FoE</span>
                    <span className="block text-[10px] text-charcoal/60">Dual career opportunities in IT and Education</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
