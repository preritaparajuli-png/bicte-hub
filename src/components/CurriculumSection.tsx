/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState } from "react";
import { BookOpen, Award, Code, Calendar, ArrowRight, ShieldAlert } from "lucide-react";
import { curriculumData } from "../data";

import Card from "./Card";
import { motion, AnimatePresence } from "motion/react";

export default function CurriculumSection() {
  const [selectedSemester, setSelectedSemester] = useState<number>(1);

  const activeSemester = curriculumData.find((sem) => sem.number === selectedSemester) || curriculumData[0];

  return (
    <section id="curriculum" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Syllabus Framework
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Official 8-Semester Curriculum
          </h2>
          <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
            A comprehensive, modern curriculum totaling <strong>138 Credits</strong>. Explore the precise courses taken across all eight academic semesters.
          </p>
        </div>

        {/* Semester Selection Tab Buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {curriculumData.map((sem) => (
            <button
              key={sem.number}
              onClick={() => setSelectedSemester(sem.number)}
              className={`font-sans text-xs sm:text-sm font-bold px-5 py-3 rounded-full border transition-all duration-200 cursor-pointer ${
                selectedSemester === sem.number
                  ? "bg-charcoal border-charcoal text-white shadow-md"
                  : "bg-purple-card border-charcoal/10 text-charcoal hover:bg-accent-yellow hover:border-charcoal/30"
              }`}
            >
              {sem.number}
              {sem.number === 1
                ? "st"
                : sem.number === 2
                ? "nd"
                : sem.number === 3
                ? "rd"
                : "th"}{" "}
              Semester
            </button>
          ))}
        </div>

        {/* Semester Active Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Course List Detail */}
          <div className="lg:col-span-8">
            <Card className="p-6 sm:p-8 h-full bg-cream border border-charcoal/10 rounded-3xl shadow-sm relative">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-5 mb-6">
                <div>
                  <span className="font-mono text-[9px] text-charcoal/60 uppercase tracking-widest font-bold block">
                    Course Outline
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-charcoal mt-1">
                    {activeSemester.title} Focus
                  </h3>
                </div>
                <div className="bg-charcoal text-white border border-charcoal/15 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xs">
                  <Calendar className="h-4 w-4 text-accent-yellow" />
                  <span className="font-sans text-xs font-semibold">
                    {activeSemester.subjects.length} Courses
                  </span>
                </div>
              </div>

              {/* Subject Rows with transition animation */}
              <div className="space-y-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSemester}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    {activeSemester.subjects.map((subj) => (
                      <div
                        key={subj.code}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-purple-card/40 border border-charcoal/10 hover:border-charcoal/30 hover:bg-purple-card transition-all duration-200"
                      >
                        <div className="flex items-start sm:items-center gap-3">
                          <div className="bg-cream p-2 rounded-xl text-charcoal border border-charcoal/10 shadow-xs">
                            <Code className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="font-mono text-[9px] font-bold text-charcoal/70 bg-cream border border-charcoal/10 px-2 py-0.5 rounded-md uppercase tracking-wider block sm:inline-block sm:mr-2">
                              {subj.code}
                            </span>
                            <span className="font-sans font-bold text-sm sm:text-base text-charcoal">
                              {subj.name}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 self-end sm:self-auto bg-cream px-3 py-1 rounded-full border border-charcoal/10 shadow-2xs">
                          <Award className="h-3.5 w-3.5 text-charcoal/60" />
                          <span className="font-sans text-xs font-bold text-charcoal/80">
                            {subj.credits} Credits
                          </span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Card>
          </div>

          {/* Static Sidebar Feature Highlighter */}
          <div className="lg:col-span-4">
            <Card className="p-6 sm:p-8 bg-charcoal text-white h-full flex flex-col justify-between border border-charcoal/10 rounded-3xl shadow-premium">
              <div className="space-y-6">
                <span className="font-mono text-[9px] text-accent-yellow uppercase tracking-widest font-bold block">
                  Curriculum Highlights
                </span>

                <div className="space-y-6">
                  {/* Item 1 */}
                  <div className="space-y-1">
                    <span className="block font-serif font-bold text-sm text-cream">
                      High Practical Application
                    </span>
                    <p className="font-sans text-xs text-white/80 leading-relaxed">
                      60% of curriculum credits are assigned to hands-on programming labs, web workshops, network design portfolios, and enterprise servers.
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="space-y-1">
                    <span className="block font-serif font-bold text-sm text-cream">
                      EdTech & Digital Pedagogy
                    </span>
                    <p className="font-sans text-xs text-white/80 leading-relaxed">
                      Students acquire deep knowledge in deploying digital platforms, E-learning formats, cloud environments, and advanced educational statistics.
                    </p>
                  </div>

                  {/* Item 3 */}
                  <div className="space-y-1">
                    <span className="block font-serif font-bold text-sm text-cream">
                      Intensive Professional Practicum
                    </span>
                    <p className="font-sans text-xs text-white/80 leading-relaxed">
                      Eighth-semester students undergo a mandatory 6-credit hands-on teaching practicum, placing them directly into top educational organizations for career onboarding.
                    </p>
                  </div>
                </div>
              </div>

              {/* Total credits badge footer */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 mt-8 flex items-center gap-3">
                <div className="bg-grass text-charcoal p-2 rounded-xl">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-accent-yellow uppercase tracking-widest font-bold">
                    Curriculum Total
                  </span>
                  <span className="block font-serif font-bold text-base text-white mt-0.5">
                    138 Comprehensive Credits
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
