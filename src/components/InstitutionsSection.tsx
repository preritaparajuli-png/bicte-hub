/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState } from "react";
import { School, MapPin, CheckCircle, ExternalLink, Award } from "lucide-react";
import { institutionsData } from "../data";
import Card from "./Card";

// Campus photos — files live in /public/images/institutions/ (see the
// README.txt in that folder for exact filenames). Any campus missing here,
// or whose file hasn't been added yet, falls back to a plain icon below
// instead of a broken image.
const CAMPUS_IMAGES: Record<string, string> = {
  "Aadikavi Bhanubhakta Campus": "/images/institutions/aadikavi-bhanubhakta.jpg",
  "Sanothimi Campus": "/images/institutions/sanothimi.jpg",
  "Mahendra Ratna Campus": "/images/institutions/mahendra-ratna.jpg",
  "Birendra Multiple Campus": "/images/institutions/birendra-multiple.jpg",
  "Sukuna Multiple Campus": "/images/institutions/sukuna-multiple.jpg",
  "Janta Multiple Campus": "/images/institutions/janta-multiple.jpg",
  "Butwal Multiple Campus": "/images/institutions/butwal-multiple.jpg",
  "Surkhet Multiple Campus": "/images/institutions/surkhet-multiple.jpg"
};

// Shows the campus photo if one exists and loads successfully; otherwise
// falls back to a plain icon tile. This is what prevents the broken-image
// + overflowing-alt-text look you saw before, for any campus whose photo
// hasn't been added yet (or whose file name doesn't match).
function CampusThumbnail({
  name,
  className,
  iconClassName
}: {
  name: string;
  className: string;
  iconClassName: string;
}) {
  const src = CAMPUS_IMAGES[name];
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`${className} bg-cream flex items-center justify-center`}>
        <School className={`${iconClassName} text-charcoal/40`} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={`${className} object-cover`}
      onError={() => setFailed(true)}
    />
  );
}

export default function InstitutionsSection() {
  // Separate featured and general institutions
  const featuredCampus = institutionsData.find((inst) => inst.isFeatured);
  const generalCampuses = institutionsData.filter((inst) => !inst.isFeatured);

  return (
    <section id="institutions" className="py-20 md:py-28 bg-cream border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
            Academic Network
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
            Campuses Offering BICTE in Nepal
          </h2>
          <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
            A selective list of colleges in Nepal permitted to run the BICTE program under high academic standards.
          </p>
        </div>

        {/* Featured Campus Spotlight (Aadikavi Bhanubhakta Campus) */}
        {featuredCampus && (
          <div className="mb-16">
            <Card className="p-8 sm:p-12 bg-purple-card border border-charcoal/10 relative overflow-hidden shadow-premium hover:shadow-premium-lg transition-all duration-300">
              {/* Decorative Spotlight Indicator */}
              <div className="absolute top-0 right-0 bg-charcoal text-white font-sans text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-bl-3xl flex items-center gap-1.5 border-l border-b border-charcoal/10">
                <Award className="h-3.5 w-3.5 text-accent-yellow" /> Featured Spotlight
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Intro Copy */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-4">
                    {/* Real Image of Campus matching small size but premium */}
                    <div className="relative shrink-0">
                      <CampusThumbnail
                        name={featuredCampus.name}
                        className="w-16 h-16 rounded-2xl border border-charcoal/10 shadow-md"
                        iconClassName="h-7 w-7"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-charcoal text-white p-1 rounded-lg border border-white">
                        <School className="h-3.5 w-3.5" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif font-extrabold text-2xl sm:text-3xl text-charcoal">
                        {featuredCampus.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-grass font-sans text-xs sm:text-sm font-semibold mt-1">
                        <MapPin className="h-4 w-4 text-grass" />
                        <span className="text-charcoal/80">{featuredCampus.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="font-serif font-bold text-lg text-charcoal/90 leading-snug">
                    {featuredCampus.tagline}
                  </p>

                  <p className="font-sans text-charcoal/80 text-sm sm:text-base leading-relaxed">
                    {featuredCampus.description}
                  </p>

                  {/* Website link */}
                  <div className="pt-2 flex flex-wrap gap-4 items-center">
                    <button
                      onClick={() => {
                        window.location.hash = "#aadikavi";
                      }}
                      className="inline-flex items-center gap-1.5 bg-grass hover:bg-grass/90 text-charcoal font-sans text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-md hover:shadow-premium border border-charcoal/10 transition-all cursor-pointer"
                    >
                      Explore Aadikavi Program
                    </button>
                    {featuredCampus.website && (
                      <a
                        href={featuredCampus.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wider text-charcoal/70 hover:text-charcoal transition-colors"
                      >
                        Official Website
                        <ExternalLink className="h-3.5 w-3.5 text-grass" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Key Strengths Grid */}
                <div className="lg:col-span-5 bg-cream p-6 sm:p-8 rounded-[2rem] border border-charcoal/10 shadow-sm space-y-4">
                  <h4 className="font-serif font-bold text-charcoal text-base border-b border-charcoal/10 pb-3">
                    Campus Highlights & Resources
                  </h4>

                  <ul className="space-y-3.5">
                    {featuredCampus.strengths?.map((strength, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <CheckCircle className="h-4 w-4 text-grass shrink-0 mt-0.5" />
                        <span className="font-sans text-charcoal/80 text-xs sm:text-sm leading-normal">
                          {strength}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* General Campuses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generalCampuses.map((inst, idx) => (
            <Card
              key={inst.name}
              className="p-6 bg-purple-card hover:scale-[1.01] hover:shadow-premium flex flex-col justify-between border border-charcoal/10 transition-all duration-300 rounded-3xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* Real Image of College replacing simple generic icon */}
                  <div className="relative">
                    <CampusThumbnail
                      name={inst.name}
                      className="w-12 h-12 rounded-xl border border-charcoal/10 shadow-xs"
                      iconClassName="h-5 w-5"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-charcoal text-white p-0.5 rounded-md border border-white">
                      <School className="h-3 w-3" />
                    </div>
                  </div>
                  <span className="font-mono text-[9px] text-charcoal font-bold uppercase tracking-widest bg-accent-yellow px-2 py-0.5 rounded border border-charcoal/10">
                    Affiliate 0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-charcoal text-base tracking-tight leading-snug">
                    {inst.name}
                  </h4>
                  <div className="flex items-center gap-1 text-grass font-sans text-xs font-semibold">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="text-charcoal/80">{inst.location}</span>
                  </div>
                </div>

                <p className="font-sans text-charcoal/80 text-xs leading-relaxed">
                  {inst.description}
                </p>
              </div>

              <div className="border-t border-charcoal/10 pt-4 mt-6 flex items-center justify-between">
                <span className="font-sans text-[9px] font-bold text-charcoal/60 uppercase tracking-widest block">
                  Regulated by TU FoE
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}