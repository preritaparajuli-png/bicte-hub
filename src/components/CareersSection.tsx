/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from "react";
import { Briefcase, CheckSquare, Compass, Terminal, Shield, Award } from "lucide-react";
import { careerProspectsData, skillsGainedData } from "../data";
import Card from "./Card";

export default function CareersSection() {
  return (
    <section id="careers" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Career & Outcomes
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Careers & Real-World Skills
          </h2>
          <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
            BICTE graduates do not compromise between tech and education. Explore the professional roles you can assume in the software, enterprise, and educational markets.
          </p>
        </div>

        {/* Part A: Career Roles */}
        <div className="space-y-6 mb-20">
          <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-charcoal flex items-center gap-2.5">
            <Briefcase className="h-6 w-6 text-charcoal/70" /> Major Career Pathways
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerProspectsData.map((career) => (
              <Card
                key={career.title}
                className="p-6 sm:p-8 bg-purple-card border border-charcoal/10 hover:scale-[1.01] hover:shadow-premium rounded-3xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-[9px] font-bold text-charcoal uppercase tracking-widest px-3 py-1 bg-accent-yellow border border-charcoal/10 rounded-full">
                      {career.role}
                    </span>
                    <h4 className="font-serif font-bold text-lg text-charcoal mt-3 tracking-tight">
                      {career.title}
                    </h4>
                  </div>
                  <p className="font-sans text-charcoal/85 text-xs sm:text-sm leading-relaxed">
                    {career.description}
                  </p>
                </div>

                <div className="border-t border-charcoal/10 pt-4 mt-6">
                  <span className="font-sans text-xs text-charcoal/80 font-bold flex items-center gap-1 cursor-pointer hover:text-charcoal">
                    Learn Requirements <Compass className="h-3.5 w-3.5 text-grass" />
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Part B: Skills Gained */}
        <div className="space-y-6">
          <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-charcoal flex items-center gap-2.5">
            <CheckSquare className="h-6 w-6 text-charcoal/70" /> Practical Skills Acquired
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {skillsGainedData.map((skill, idx) => (
              <Card
                key={skill.category}
                className="p-8 border border-charcoal/10 bg-purple-card shadow-xs rounded-3xl hover:border-charcoal/30 transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Category Identifier */}
                  <div className="flex items-center gap-3">
                    <div className="bg-charcoal p-2.5 rounded-xl text-white border border-charcoal/10 shrink-0">
                      {idx === 0 ? (
                        <Terminal className="h-5 w-5 text-accent-yellow" />
                      ) : idx === 1 ? (
                        <Shield className="h-5 w-5 text-accent-yellow" />
                      ) : (
                        <Award className="h-5 w-5 text-accent-yellow" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-charcoal text-sm sm:text-base leading-snug">
                        {skill.category}
                      </h4>
                    </div>
                  </div>

                  <p className="font-sans text-charcoal/85 text-xs sm:text-sm leading-relaxed">
                    {skill.description}
                  </p>

                  {/* Bullet Lists */}
                  <ul className="space-y-2.5">
                    {skill.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5 items-start">
                        <span className="font-mono text-xs text-grass mt-0.5">•</span>
                        <span className="font-sans text-charcoal/80 text-xs sm:text-sm leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
