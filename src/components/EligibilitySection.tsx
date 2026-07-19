/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState } from "react";
import { BookOpen, Award, ClipboardList, HelpCircle, XCircle, CheckCircle2 } from "lucide-react";
import { eligibilityData } from "../data";
import Card from "./Card";

export default function EligibilitySection() {
  // Checklist State
  const [hasCompleted10Plus2, setHasCompleted10Plus2] = useState<boolean | null>(null);
  const [hasMinGpa, setHasMinGpa] = useState<boolean | null>(null);
  const [willTakeEntrance, setWillTakeEntrance] = useState<boolean | null>(null);

  const checkEligibilityResult = () => {
    if (hasCompleted10Plus2 === null || hasMinGpa === null || willTakeEntrance === null) {
      return "incomplete";
    }
    if (hasCompleted10Plus2 && hasMinGpa && willTakeEntrance) {
      return "eligible";
    }
    return "ineligible";
  };

  const status = checkEligibilityResult();

  return (
    <section id="eligibility" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Admissions Criteria
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Qualifications & Eligibility
          </h2>
          <p className="font-sans text-charcoal/85 text-sm sm:text-base leading-relaxed">
            Interested in joining the next batch of BICTE? Check if you satisfy the requirements regulated by Tribhuvan University (TU).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Eligibility Requirements List */}
          <div className="lg:col-span-7 space-y-8">
            {/* Stream */}
            <div className="flex gap-6 items-start">
              <div className="bg-grass text-white p-3.5 rounded-2xl border border-charcoal/10 shrink-0 shadow-xs">
                <BookOpen className="h-6 w-6 text-accent-yellow" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-lg text-charcoal">
                  {eligibilityData.academicStreams.title}
                </h3>
                <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
                  {eligibilityData.academicStreams.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Science", "Management", "Humanities", "Education", "Vocational"].map((stream) => (
                    <span
                      key={stream}
                      className="font-sans text-xs font-semibold text-charcoal bg-accent-yellow border border-charcoal/10 px-3 py-1 rounded-full shadow-xs"
                    >
                      {stream}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* GPA */}
            <div className="flex gap-6 items-start">
              <div className="bg-grass text-white p-3.5 rounded-2xl border border-charcoal/10 shrink-0 shadow-xs">
                <Award className="h-6 w-6 text-accent-yellow" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-lg text-charcoal">
                  {eligibilityData.gradeCutoff.title}
                </h3>
                <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
                  {eligibilityData.gradeCutoff.description}
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="bg-purple-card border border-charcoal/10 p-3 rounded-2xl">
                    <span className="block font-serif font-bold text-lg text-grass">≥ D+</span>
                    <span className="block font-mono text-[9px] text-charcoal/75 uppercase tracking-widest mt-0.5">
                      Letter Grade
                    </span>
                  </div>
                  <div className="bg-purple-card border border-charcoal/10 p-3 rounded-2xl">
                    <span className="block font-serif font-bold text-lg text-grass">≥ 1.60</span>
                    <span className="block font-mono text-[9px] text-charcoal/75 uppercase tracking-widest mt-0.5">
                      GPA Scale
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Entrance Pathway */}
            <div className="flex gap-6 items-start">
              <div className="bg-grass text-white p-3.5 rounded-2xl border border-charcoal/10 shrink-0 shadow-xs">
                <ClipboardList className="h-6 w-6 text-accent-yellow" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-lg text-charcoal">
                  {eligibilityData.entrancePathway.title}
                </h3>
                <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
                  {eligibilityData.entrancePathway.description}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Checklist Widget */}
          <div className="lg:col-span-5">
            <Card className="p-8 sm:p-10 border border-charcoal/10 bg-purple-card rounded-[2.5rem] shadow-premium relative overflow-hidden">
              <h3 className="font-serif font-bold text-xl text-charcoal mb-6 border-b border-charcoal/10 pb-2">
                Eligibility Checker
              </h3>

              <div className="space-y-6">
                {/* Question 1 */}
                <div className="space-y-2">
                  <span className="block font-mono text-[9px] font-bold text-grass uppercase tracking-widest">
                    Step 1: Academic Background
                  </span>
                  <p className="font-sans text-charcoal text-sm font-medium">
                    Have you completed 10+2, PCL, or equivalent recognized by NEB?
                  </p>
                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={() => setHasCompleted10Plus2(true)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        hasCompleted10Plus2 === true
                          ? "bg-charcoal border-charcoal text-white shadow-md"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      Yes, completed
                    </button>
                    <button
                      onClick={() => setHasCompleted10Plus2(false)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        hasCompleted10Plus2 === false
                          ? "bg-magenta/10 border-magenta/20 text-magenta shadow-sm"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {/* Question 2 */}
                <div className="space-y-2">
                  <span className="block font-mono text-[9px] font-bold text-grass uppercase tracking-widest">
                    Step 2: Grade Cut-Off
                  </span>
                  <p className="font-sans text-charcoal text-sm font-medium">
                    Did you secure at least a D+ grade (cumulative 1.6 GPA or minimum C in older percentage system)?
                  </p>
                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={() => setHasMinGpa(true)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        hasMinGpa === true
                          ? "bg-charcoal border-charcoal text-white shadow-md"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      Yes, I secured this
                    </button>
                    <button
                      onClick={() => setHasMinGpa(false)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        hasMinGpa === false
                          ? "bg-magenta/10 border-magenta/20 text-magenta shadow-sm"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {/* Question 3 */}
                <div className="space-y-2">
                  <span className="block font-mono text-[9px] font-bold text-grass uppercase tracking-widest">
                    Step 3: Central Entrance Exam
                  </span>
                  <p className="font-sans text-charcoal text-sm font-medium">
                    Are you ready to sit for the official TU Faculty of Education Entrance Exam?
                  </p>
                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={() => setWillTakeEntrance(true)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        willTakeEntrance === true
                          ? "bg-charcoal border-charcoal text-white shadow-md"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      Yes, ready
                    </button>
                    <button
                      onClick={() => setWillTakeEntrance(false)}
                      className={`flex-1 font-sans text-xs font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${
                        willTakeEntrance === false
                          ? "bg-magenta/10 border-magenta/20 text-magenta shadow-sm"
                          : "bg-cream border-charcoal/10 text-charcoal hover:bg-accent-yellow"
                      }`}
                    >
                      No / Unsure
                    </button>
                  </div>
                </div>

                {/* Calculator Results Feedback */}
                <div className="border-t border-charcoal/10 pt-6 mt-6">
                  {status === "incomplete" && (
                    <div className="flex gap-3 items-center bg-cream p-4 rounded-2xl border border-charcoal/10 shadow-sm">
                      <HelpCircle className="h-5 w-5 text-grass shrink-0" />
                      <span className="font-sans text-xs text-charcoal/80 font-medium leading-normal">
                        Select answers above to verify your eligibility instantly.
                      </span>
                    </div>
                  )}

                  {status === "eligible" && (
                    <div className="bg-cream border border-grass/30 p-5 rounded-2xl flex gap-3 items-start shadow-premium">
                      <CheckCircle2 className="h-5 w-5 text-grass shrink-0 mt-0.5 animate-bounce" />
                      <div className="space-y-1">
                        <span className="block font-serif font-bold text-sm text-charcoal">
                          Eligible for Admission!
                        </span>
                        <span className="block font-sans text-xs text-charcoal/80 leading-relaxed">
                          Excellent! You meet the criteria set by Tribhuvan University. Keep track of entrance exam deadlines!
                        </span>
                      </div>
                    </div>
                  )}

                  {status === "ineligible" && (
                    <div className="bg-magenta/5 border border-magenta/30 p-5 rounded-2xl flex gap-3 items-start shadow-sm">
                      <XCircle className="h-5 w-5 text-magenta shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="block font-serif font-bold text-sm text-charcoal">
                          Review Requirements
                        </span>
                        <span className="block font-sans text-xs text-charcoal/80 leading-relaxed">
                          It looks like you do not fully meet the standard requirements. Contact the nearest constituent campus to discuss alternative paths.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
