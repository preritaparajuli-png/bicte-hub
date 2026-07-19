/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, GraduationCap, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Why BICTE", href: "#benefits" },
  { label: "Eligibility", href: "#eligibility" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Institutions", href: "#institutions" },
  { label: "Careers", href: "#careers" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    // Each nav link is now a real route, not an anchor on one long page.
    // Setting the hash triggers App.tsx's hashchange listener, which renders
    // the matching standalone page (and scrolls to top on its own).
    window.location.hash = href === "#" ? "" : href;
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-charcoal/10 shadow-premium"
          : "bg-cream border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleNavigate(e, "#")}
            className="flex items-center gap-3 group"
            id="nav-logo"
          >
            <div className="bg-charcoal text-white p-2.5 rounded-xl group-hover:bg-charcoal/90 border border-charcoal/10 transition-all">
              <GraduationCap className="h-6 w-6 text-accent-yellow" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-extrabold text-lg tracking-tight text-charcoal leading-tight">
                BICTE Portal
              </span>
              <span className="font-mono text-[10px] text-grass uppercase tracking-widest leading-none font-bold">
                TU Nepal
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavigate(e, link.href)}
                className="font-sans text-sm font-semibold text-charcoal/80 hover:text-charcoal px-4 py-2 rounded-xl hover:bg-purple-card transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="#eligibility"
              onClick={(e) => handleNavigate(e, "#eligibility")}
              className="inline-flex items-center gap-1.5 bg-charcoal hover:bg-charcoal/90 text-white font-sans text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-premium border border-charcoal/10 transition-all duration-300"
            >
              Check Eligibility
              <ChevronRight className="h-4 w-4 text-accent-yellow animate-pulse" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-charcoal/80 hover:text-charcoal hover:bg-purple-card transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="lg:hidden border-t border-charcoal/10 bg-cream"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavigate(e, link.href)}
                  className="block font-sans text-base font-semibold text-charcoal/80 hover:text-charcoal hover:bg-purple-card px-4 py-3 rounded-2xl transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 px-4">
                <a
                  href="#eligibility"
                  onClick={(e) => handleNavigate(e, "#eligibility")}
                  className="flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal/90 text-white font-sans text-base font-semibold py-3.5 px-6 rounded-2xl shadow-md w-full border border-charcoal/10"
                >
                  Check Eligibility
                  <ChevronRight className="h-5 w-5 text-accent-yellow" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}