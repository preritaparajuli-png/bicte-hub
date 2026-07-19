/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from "react";
import { Layers, MonitorPlay, Coins, ShieldCheck, Shuffle, Sparkles } from "lucide-react";
import { benefitsData } from "../data";
import Card from "./Card";
import { motion } from "motion/react";

const getIcon = (id: string) => {
  switch (id) {
    case "hybrid":
      return <Layers className="h-6 w-6 text-charcoal" />;
    case "edtech":
      return <MonitorPlay className="h-6 w-6 text-charcoal" />;
    case "affordability":
      return <Coins className="h-6 w-6 text-charcoal" />;
    case "practicum":
      return <ShieldCheck className="h-6 w-6 text-charcoal" />;
    case "adaptability":
      return <Shuffle className="h-6 w-6 text-charcoal" />;
    default:
      return <Sparkles className="h-6 w-6 text-charcoal" />;
  }
};

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Key Advantages
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Why BICTE is the Perfect Choice
          </h2>
          <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
            BICTE is designed to meet the demands of our modern digital world, offering incredible value and practical skills.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsData.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Card className="p-8 h-full bg-purple-card border border-charcoal/10 flex flex-col justify-between hover:scale-[1.01] hover:shadow-premium rounded-3xl transition-all duration-300">
                <div className="space-y-6">
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between">
                    <div className="bg-grass p-3 rounded-2xl border border-charcoal/10">
                      {getIcon(benefit.id)}
                    </div>
                    <span className="font-mono text-[9px] font-bold text-charcoal px-3 py-1 bg-accent-yellow border border-charcoal/10 rounded-full uppercase tracking-widest shadow-xs">
                      {benefit.badge}
                    </span>
                  </div>

                  {/* Main Copy */}
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-lg text-charcoal tracking-tight">
                      {benefit.title}
                    </h3>
                    <p className="font-sans text-charcoal/85 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-charcoal/10 pt-4 mt-6">
                  <span className="font-mono text-[9px] text-charcoal/60 uppercase tracking-widest font-semibold block">
                    Strategic Focus • 0{idx + 1}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
