/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { faqsData } from "../data";
import Card from "./Card";
import { motion, AnimatePresence } from "motion/react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faqs" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Curriculum Help Desk
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
            Have pressing questions regarding the Tribhuvan University BICTE accreditation, pathways, or postgraduate studies? See answers below.
          </p>
        </div>

        {/* FAQs Accordion Column */}
        <div className="space-y-4">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Card
                key={index}
                className="overflow-hidden border border-charcoal/10 bg-purple-card rounded-3xl shadow-xs hover:shadow-premium transition-all duration-300"
              >
                {/* Question Header button */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between gap-4 p-6 sm:p-8 text-left transition-colors hover:bg-cream/40 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex gap-3.5 items-start">
                    <HelpCircle className="h-5.5 w-5.5 text-grass shrink-0 mt-0.5" />
                    <span className="font-serif font-bold text-charcoal text-base sm:text-lg leading-tight tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  <div className="bg-cream border border-charcoal/10 p-1.5 rounded-full text-charcoal shrink-0">
                    {isOpen ? <ChevronUp className="h-4 w-4 text-grass" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                {/* Animated Dropdown Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 sm:px-8 border-t border-charcoal/10 pt-5 bg-cream">
                        <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
