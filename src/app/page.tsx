/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from "react";
import { Award, ShieldCheck, BookOpen, Building2, Briefcase, HelpCircle, ArrowRight } from "lucide-react";
import Hero from "../components/Hero";

// Each of these used to be a full section stacked on this one page. They're
// now separate pages (src/app/<slug>/page.tsx), routed via the hash in
// App.tsx -- this grid is how visitors get to them from Home.
const QUICK_LINKS = [
  { href: "#benefits", icon: Award, title: "Why BICTE", description: "Two career tracks, one degree." },
  { href: "#eligibility", icon: ShieldCheck, title: "Eligibility", description: "Requirements and how to apply." },
  { href: "#curriculum", icon: BookOpen, title: "Curriculum", description: "The full 8-semester syllabus." },
  { href: "#institutions", icon: Building2, title: "Institutions", description: "Where you can study BICTE." },
  { href: "#careers", icon: Briefcase, title: "Careers", description: "Where the degree actually leads." },
  { href: "#faqs", icon: HelpCircle, title: "FAQs", description: "Common questions, answered." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Hero />

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Explore the Program
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {QUICK_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.hash = link.href;
                  }}
                  className="group bg-purple-card border border-charcoal/10 hover:border-charcoal/20 rounded-[2rem] shadow-premium hover:shadow-premium-lg transition-all duration-300 transform hover:-translate-y-1 p-6 sm:p-8 flex flex-col"
                >
                  <div className="bg-cream p-3 rounded-2xl border border-charcoal/10 w-fit mb-4 text-charcoal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-charcoal mb-2">
                    {link.title}
                  </h3>
                  <p className="text-sm text-charcoal/70 leading-relaxed mb-4">
                    {link.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-charcoal group-hover:gap-2.5 transition-all">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}