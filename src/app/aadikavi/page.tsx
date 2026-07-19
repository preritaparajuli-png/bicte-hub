/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Laptop, 
  BookOpen, 
  GraduationCap, 
  Award, 
  Users, 
  CheckCircle, 
  Calendar, 
  Clock, 
  Sparkles, 
  Send,
  Building,
  ArrowRight,
  ShieldAlert,
  Server,
  Zap,
  BookmarkCheck,
  Code,
  Terminal,
  Layers,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Quote
} from "lucide-react";
import { institutionsData, aadikaviDetailsData, scholarshipData, admissionProcessData, programObjectivesData, campusContactData } from "../../data";
import FadeIn from "../../components/FadeIn";

// Campus photos — files live in /public/images/aadikavi/ (see the README.txt
// in that folder for exactly which filename each slot expects). Vite serves
// everything in /public at the site root, so "/images/aadikavi/x.jpg" maps
// straight to public/images/aadikavi/x.jpg — no import statement needed.
const GALLERY_PLACEHOLDERS = [
  {
    id: "gallery-1",
    title: "BICTE State-of-the-Art ICT Lab",
    category: "Coding Lab",
    description: "Equipped with high-speed internet, dual-boot Linux/Windows workstations, and smart boards.",
    imageUrl: "/images/aadikavi/coding-lab.jpg"
  },
  {
    id: "gallery-2",
    title: "Smart Pedagogical Micro-Teaching Studio",
    category: "EdTech Studio",
    description: "Equipped with recording tools, interactive panels, and professional teaching simulations.",
    imageUrl: "/images/aadikavi/edtech-studio.jpg"
  },
  {
    id: "gallery-3",
    title: "Student Tech Hackathon",
    category: "Events & Workshops",
    description: "Regular coding challenges, soft skills bootcamps, and digital app development contests.",
    imageUrl: "/images/aadikavi/seminar.png"
  },
  {
    id: "gallery-4",
    title: "Campus Library & E-Learning Center",
    category: "Academic Library",
    description: "Access to thousands of IT textbooks, educational journals, and official Tribhuvan University papers.",
    imageUrl: "/images/aadikavi/library.jpg"
  },
  {
    id: "gallery-5",
    title: "Collaborative Study Lounge",
    category: "Student Hub",
    description: "Modern, open-concept lounge designed for study groups, discussions, and student club meetups.",
    imageUrl: "/images/aadikavi/seminar.jpg"
  },
  {
    id: "gallery-6",
    title: "Annual EdTech Seminar",
    category: "Seminars",
    description: "Guest lectures from leading Nepalese programmers, system admins, and school principals.",
    imageUrl: "/images/aadikavi/workshop.png"
  },
  {
    id: "gallery-7",
    title: "Figma & Design Workshop",
    category: "Non-Credit Course",
    description: "Students practicing UI/UX design and prototyping during the Figma non-credit course.",
    imageUrl: "/images/aadikavi/figma-workshop.jpg"
  },
  {
    id: "gallery-8",
    title: "IoT & Robotics Lab",
    category: "Non-Credit Course",
    description: "Hands-on IoT and robotics session, part of the campus's non-credit course offerings.",
    imageUrl: "/images/aadikavi/iot-robotics-lab.jpg"
  },
  {
    id: "gallery-9",
    title: "Scholarship Award Ceremony",
    category: "Campus Life",
    description: "Top-ranking students being recognized during the semester scholarship distribution.",
    imageUrl: "/images/aadikavi/scholarship-ceremony.jpg"
  }
];

export default function AadikaviPage() {
  // In-page section links must NOT use plain href="#id" — this app's router
  // in App.tsx treats window.location.hash as the entire route key
  // (currentHash === "#aadikavi" ? <AadikaviPage/> : <Home/>), so setting the
  // hash to anything else (like "#scholarships") makes the router think
  // you've navigated away and renders Home instead. This helper scrolls to
  // the section directly, without ever touching location.hash.
  const scrollToId = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const campus = institutionsData.find((inst) => inst.name.includes("Aadikavi")) || institutionsData[0];
  const { whyAadikavi, nonCreditCourses, highlights, testimonials } = aadikaviDetailsData;

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const handleBackToHome = () => {
    window.location.hash = "";
  };

  // Helper to map icon name to Lucide components with forest-and-ice theme colors
  const getIcon = (name: string) => {
    switch (name) {
      case "GraduationCap": return <GraduationCap className="h-6 w-6 text-charcoal" />;
      case "Laptop": return <Laptop className="h-6 w-6 text-charcoal" />;
      case "Award": return <Award className="h-6 w-6 text-charcoal" />;
      case "Users": return <Users className="h-6 w-6 text-charcoal" />;
      case "Code": return <Code className="h-6 w-6 text-charcoal" />;
      default: return <Sparkles className="h-6 w-6 text-charcoal" />;
    }
  };

  return (
    <main className="min-h-screen bg-cream text-charcoal font-sans selection:bg-grass selection:text-charcoal">
      {/* Sticky top navigation header */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-charcoal/10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={handleBackToHome}
            className="group inline-flex items-center gap-2 text-sm font-bold text-charcoal hover:text-grass transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Portal Home
          </button>
          
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal uppercase tracking-widest bg-accent-yellow px-3 py-1.5 rounded-full border border-charcoal/10 shadow-xs">
              <Sparkles className="h-3 w-3 animate-pulse text-charcoal" /> Spotlit Campus Highlight
            </span>
          </div>
        </div>
      </header>

      {/* Hero Spotlight Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream">
        {/* Ambient background decoration */}
        <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-grass/10 blur-3xl opacity-60" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-charcoal/5 blur-3xl opacity-40" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Campus Introduction */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn direction="up">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-yellow border border-charcoal/10 rounded-full text-charcoal font-sans text-xs font-bold uppercase tracking-widest">
                  <Building className="h-3.5 w-3.5 text-charcoal" />
                  Damauli, Tanahun, Gandaki Province
                </span>
              </FadeIn>

              <FadeIn direction="up" delay={0.1}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-charcoal leading-tight tracking-tight">
                  Aadikavi Bhanubhakta <span className="text-grass block mt-1">Campus Spotlit Portal</span>
                </h1>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <p className="text-lg sm:text-xl text-charcoal/90 font-serif font-medium leading-relaxed max-w-2xl border-l-4 border-grass pl-4">
                  {campus.tagline} — Western Nepal's ultimate accredited community educational pioneer, setting supreme parameters for high-ROI professional tech training.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.3}>
                <p className="text-base text-charcoal/80 leading-relaxed max-w-2xl">
                  {campus.description} We enhance Tribhuvan University's official BICTE program with custom computer administration seminars, micro-teaching studio reviews, and deep-level industry preparation bootcamps.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.4} className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#admission-hotline"
                  onClick={scrollToId("admission-hotline")}
                  className="inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal/90 text-white font-sans text-base font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer text-center border border-charcoal/10"
                >
                  Admissions Counseling Support
                  <ArrowRight className="h-5 w-5 text-accent-yellow" />
                </a>
                
                {campus.website && (
                  <a 
                    href={campus.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-charcoal/15 hover:border-charcoal bg-white text-charcoal font-sans text-base font-semibold px-8 py-4 rounded-full shadow-xs hover:shadow-premium transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Globe className="h-5 w-5 text-grass" />
                    Visit Official Campus Site
                  </a>
                )}
              </FadeIn>
            </div>

            {/* Right Column: High-Credibility Institutional Card */}
            <div className="lg:col-span-5">
              <FadeIn direction="left" delay={0.2}>
                <div className="bg-purple-card p-8 rounded-[2.5rem] border border-charcoal/10 shadow-premium relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2.5 h-full bg-grass" />
                  
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl font-bold text-charcoal">Campus Profile</h3>
                    <Award className="h-6 w-6 text-grass" />
                  </div>

                  <div className="divide-y divide-charcoal/10">
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-charcoal/80 text-sm font-medium">Institution Category</span>
                      <span className="text-charcoal text-xs font-bold bg-accent-yellow px-2.5 py-1 rounded-md border border-charcoal/10">TU Community Affiliate</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-charcoal/80 text-sm font-medium">Primary Location</span>
                      <span className="text-charcoal text-sm font-bold">Damauli, Tanahun, Nepal</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-charcoal/80 text-sm font-medium">University Affiliation</span>
                      <span className="text-charcoal text-sm font-bold">Tribhuvan University</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-charcoal/80 text-sm font-medium">Contact Email</span>
                      <span className="text-charcoal text-xs font-bold">{campusContactData.email}</span>
                    </div>
                  </div>

                  <div className="bg-cream p-4 rounded-2xl border border-charcoal/10 flex items-start gap-3 mt-4">
                    <BookmarkCheck className="h-5 w-5 text-grass shrink-0 mt-0.5" />
                    <p className="text-xs text-charcoal/85 leading-relaxed">
                      Graduates receive the prestigious, globally recognized 4-year undergraduate BICTE degree issued by Tribhuvan University, Kathmandu, Nepal.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* BICTE Program Photos at Aadikavi Bhanubhakta Campus - Beautiful Responsive Card Grid Style */}
      <section className="py-16 sm:py-24 bg-cream border-y border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-grass">Photo Showcase</span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              BICTE Program Activities at Aadikavi
            </h2>
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
              Explore our real-world labs, student events, and classrooms.
            </p>
          </div>

          {/* Premium Card Grid for Image Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(showAllPhotos ? GALLERY_PLACEHOLDERS : GALLERY_PLACEHOLDERS.slice(0, 3)).map((item, idx) => {
              return (
                <div 
                  key={item.id}
                  className="group relative bg-purple-card rounded-[2.5rem] border border-charcoal/10 overflow-hidden shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col justify-between"
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Photo Container */}
                  <div className="relative h-56 overflow-hidden bg-charcoal">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 bg-charcoal text-white font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-charcoal/10 shadow-md">
                      {item.category}
                    </span>
                  </div>

                  {/* Information Panel */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif font-bold text-lg text-charcoal tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-charcoal/80 text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* See More / See Less toggle */}
          {GALLERY_PLACEHOLDERS.length > 3 && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAllPhotos(!showAllPhotos)}
                className="inline-flex items-center gap-2 bg-charcoal hover:bg-charcoal/90 text-white font-sans text-sm font-semibold px-8 py-3.5 rounded-full shadow-md border border-charcoal/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                {showAllPhotos ? (
                  <>
                    Show Fewer Photos
                    <ChevronUp className="h-4 w-4 text-accent-yellow" />
                  </>
                ) : (
                  <>
                    See More Photos
                    <ChevronDown className="h-4 w-4 text-accent-yellow" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why Aadikavi Section */}
      <section className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-grass font-sans">Core Philosophy</span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Pristine Program Architecture
            </h2>
            <p className="text-charcoal/85 text-sm sm:text-base leading-relaxed">
              Discover the pillars that set Aadikavi Bhanubhakta Campus apart as Gandaki Province's absolute leader in EdTech and System Pedagogies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyAadikavi.map((item, idx) => (
              <FadeIn key={idx} direction="up" delay={0.1 * idx} className="bg-purple-card p-8 rounded-3xl border border-charcoal/10 hover:border-grass/30 shadow-sm hover:shadow-premium transition-all group">
                <div className="p-3.5 bg-charcoal text-accent-yellow group-hover:bg-grass group-hover:text-charcoal rounded-2xl w-fit mb-6 border border-charcoal/10 transition-all duration-300">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="font-serif font-bold text-charcoal text-lg mb-3">{item.title}</h3>
                <p className="text-sm text-charcoal/80 leading-relaxed">{item.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Non-Credit Professional Courses Section */}
      <section className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left column: descriptive text */}
            <div className="lg:col-span-4 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-grass">Beyond the Syllabus</span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight leading-tight">
                Non-Credit Professional Training
              </h2>
              <p className="text-sm text-charcoal/80 leading-relaxed">
                Tribhuvan University's curriculum is superb, but we believe in real-world dominance. We provide these fully funded professional modules alongside standard semesters to ensure graduates exit as premium industry professionals.
              </p>
              
              <div className="bg-purple-card p-5 rounded-2xl border border-charcoal/10 space-y-3">
                <div className="flex gap-2 items-center text-charcoal font-bold text-xs uppercase tracking-wider">
                  <Zap className="h-4 w-4 text-grass" /> 100% Funded for BICTE Students
                </div>
                <p className="text-xs text-charcoal/70">
                  No additional fees required. Integrated directly into afternoon lab blocks and weekend development schedules.
                </p>
              </div>
            </div>

            {/* Right column: Non-Credit Course Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {nonCreditCourses.map((course, idx) => (
                <div key={idx} className="bg-purple-card p-6 sm:p-8 rounded-[2rem] border border-charcoal/10 shadow-sm flex flex-col justify-between hover:border-grass/25 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-charcoal bg-accent-yellow border border-charcoal/10 px-2.5 py-1 rounded-md flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-charcoal" />
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-charcoal leading-tight">
                      {course.title}
                    </h3>

                    <p className="text-xs text-charcoal/70 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-charcoal/10">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal block mb-2">Core Skills Developed</span>
                    <div className="flex flex-wrap gap-1.5">
                      {course.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[10px] font-semibold text-charcoal bg-white border border-charcoal/10 px-2 py-0.5 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships Section */}
      <section id="scholarships" className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-grass">Financial Support</span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              Scholarships for BICTE Students
            </h2>
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
              The campus rewards high-achieving students every semester and helps ease the cost of studying here.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: rank tiers */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {scholarshipData.tiers.map((tier, idx) => (
                  <FadeIn key={idx} direction="up" delay={0.1 * idx} className="bg-purple-card p-6 rounded-3xl border border-charcoal/10 text-center shadow-sm">
                    <div className="h-12 w-12 mx-auto rounded-full bg-accent-yellow flex items-center justify-center border border-charcoal/10 mb-4">
                      <Award className="h-6 w-6 text-charcoal" />
                    </div>
                    <h4 className="font-serif font-bold text-charcoal text-base mb-1">{tier.rank}</h4>
                    <p className="text-sm text-charcoal/80 font-semibold">{tier.amount}</p>
                  </FadeIn>
                ))}
              </div>
              <div className="bg-cream border border-dashed border-charcoal/20 rounded-2xl p-5 text-center">
                <p className="text-xs sm:text-sm text-charcoal/80">
                  Total scholarship fund per semester: <span className="font-bold text-charcoal">{scholarshipData.totalFundPerSemester}</span>, shared among the top 3 rank holders.
                </p>
              </div>
            </div>

            {/* Right: rules and other opportunities */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-purple-card p-6 rounded-3xl border border-charcoal/10">
                <h4 className="font-serif font-bold text-charcoal text-base mb-2">If Students Tie in Rank</h4>
                <p className="text-xs text-charcoal/80 leading-relaxed">{scholarshipData.tieRule}</p>
              </div>
              <div className="bg-purple-card p-6 rounded-3xl border border-charcoal/10">
                <h4 className="font-serif font-bold text-charcoal text-base mb-3">Other Scholarship Options</h4>
                <ul className="space-y-2">
                  {scholarshipData.externalOptions.map((opt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-charcoal/80">
                      <CheckCircle className="h-4 w-4 text-grass shrink-0 mt-0.5" />
                      {opt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-card p-6 rounded-3xl border border-charcoal/10">
                <h4 className="font-serif font-bold text-charcoal text-base mb-2">Best Student Prize</h4>
                <p className="text-xs text-charcoal/80 leading-relaxed">{scholarshipData.internalAward}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process Section */}
      <section className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-grass">Getting In</span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              The Admission Process, Step by Step
            </h2>
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
              Here's exactly what happens, from the entrance exam to your first day of class.
            </p>
          </div>

          <div className="space-y-5">
            {admissionProcessData.map((step) => (
              <FadeIn key={step.step} direction="up" delay={0.05 * step.step} className="flex gap-5 items-start bg-purple-card p-6 rounded-3xl border border-charcoal/10 shadow-sm">
                <div className="h-10 w-10 shrink-0 rounded-full bg-charcoal text-accent-yellow flex items-center justify-center font-serif font-bold">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-charcoal text-base mb-1">{step.title}</h4>
                  <p className="text-sm text-charcoal/80 leading-relaxed">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives & Scope Section */}
      <section className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeIn direction="right">
            <span className="text-xs font-bold uppercase tracking-widest text-grass">Program Goals</span>
            <h2 className="font-serif font-bold text-3xl text-charcoal tracking-tight mt-3 mb-6">Objectives & Scope</h2>
            <ul className="space-y-3 mb-8">
              {programObjectivesData.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-charcoal/80">
                  <CheckCircle className="h-4 w-4 text-grass shrink-0 mt-0.5" /> {obj}
                </li>
              ))}
            </ul>
            <h3 className="font-serif font-bold text-charcoal text-xl mb-3">Scope</h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">{programObjectivesData.scope}</p>
          </FadeIn>

          <FadeIn direction="left" delay={0.1} className="bg-purple-card p-8 rounded-[2.5rem] border border-charcoal/10">
            <h3 className="font-serif font-bold text-charcoal text-xl mb-5">What You'll Be Able to Do</h3>
            <ul className="space-y-3">
              {programObjectivesData.learningOutcomes.map((out, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-charcoal/85">
                  <ChevronRight className="h-4 w-4 text-charcoal shrink-0 mt-0.5" /> {out}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-cream border-b border-charcoal/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-grass">Direct Validation</span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-charcoal tracking-tight">
              What Our Stakeholders Say
            </h2>
            <p className="text-charcoal/80 text-sm sm:text-base leading-relaxed">
              Read authentic feedback from our successful alumni, leading regional employers, and current student leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <FadeIn key={idx} direction="up" delay={0.1 * idx} className="bg-purple-card p-8 rounded-[2.5rem] border border-charcoal/10 shadow-sm relative flex flex-col justify-between">
                <Quote className="absolute top-6 right-8 h-10 w-10 text-charcoal/5" />
                
                <div className="space-y-4">
                  <p className="text-sm text-charcoal/90 italic leading-relaxed font-serif font-medium relative z-10">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-charcoal/10 flex items-center gap-3">
                  <div className={`h-11 w-11 rounded-full text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm bg-charcoal border border-charcoal/10`}>
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-charcoal text-sm">{t.author}</h4>
                    <p className="text-[11px] text-grass leading-snug font-medium">{t.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions & Student Support Desk Section */}
      <section id="admission-hotline" className="py-16 sm:py-24 bg-cream px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-purple-card rounded-[2.5rem] border border-charcoal/10 p-8 sm:p-12 shadow-premium relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent-yellow/20 -mr-10 -mt-10" />
            
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-charcoal/70 bg-accent-yellow px-3 py-1 rounded-full border border-charcoal/10 inline-block">
                Admissions Help Desk
              </span>
              <h3 className="font-serif text-3xl font-bold text-charcoal">Admissions Counseling & Academic Support</h3>
              <p className="text-charcoal text-sm leading-relaxed">
                Connect directly with our regional educational consultants, registrar, and hostel administrators. Real answers on scholarships, tuition, and housing are just a phone call away.
              </p>
            </div>

            {/* Informational Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Card 1: Direct Hotline */}
              <div className="bg-cream/90 p-6 rounded-2xl border border-charcoal/10 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-full bg-accent-yellow flex items-center justify-center border border-charcoal/10">
                    <Phone className="h-5 w-5 text-charcoal" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-charcoal">Direct Phone Support</h4>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    Call the campus directly for questions on fees, seats, and admission timing.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-charcoal/10 space-y-1">
                  {campusContactData.phones.map((phone, i) => (
                    <a 
                      key={i}
                      href={`tel:${phone.replace(/-/g, '')}`}
                      className="flex items-center gap-1.5 text-xs font-bold text-grass hover:underline"
                    >
                      Call: {phone} <ArrowRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Card 2: Scholarship Desk */}
              <div className="bg-cream/90 p-6 rounded-2xl border border-charcoal/10 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-full bg-accent-yellow flex items-center justify-center border border-charcoal/10">
                    <Award className="h-5 w-5 text-charcoal" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-charcoal">Scholarships Desk</h4>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    See the rank-based scholarships and other financial support options offered each semester.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-charcoal/10">
                  <a 
                    href="#scholarships"
                    onClick={scrollToId("scholarships")}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-grass hover:underline"
                  >
                    View Scholarship Details <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Card 3: Non-Credit Courses */}
              <div className="bg-cream/90 p-6 rounded-2xl border border-charcoal/10 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-full bg-accent-yellow flex items-center justify-center border border-charcoal/10">
                    <Laptop className="h-5 w-5 text-charcoal" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-charcoal">Non-Credit Courses</h4>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    Web development, design, content creation, IoT, and more — offered alongside the regular semesters.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-charcoal/10">
                  <span className="text-[10px] font-bold uppercase text-charcoal/60 bg-accent-yellow px-2 py-0.5 rounded">
                    6 Courses Available
                  </span>
                </div>
              </div>

              {/* Card 4: University Affiliation */}
              <div className="bg-cream/90 p-6 rounded-2xl border border-charcoal/10 shadow-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-full bg-accent-yellow flex items-center justify-center border border-charcoal/10">
                    <CheckCircle className="h-5 w-5 text-charcoal" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-charcoal">Tribhuvan University Affiliated</h4>
                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    BICTE is an official Tribhuvan University degree, taught under the Faculty of Education.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-charcoal/10">
                  <a
                    href={campusContactData.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-grass hover:underline"
                  >
                    Visit Official Website <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* CTA action strip */}
            <div className="text-center pt-2">
              <a
                href={`tel:${campusContactData.phones[0].replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-grass hover:bg-grass/90 text-white font-sans text-sm font-semibold px-8 py-4 rounded-xl shadow-md border border-charcoal/10 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <Phone className="h-4 w-4 text-accent-yellow" />
                Call Admissions Hotline Immediately
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Contact Info Map Strip */}
      <section className="py-12 bg-cream px-4 sm:px-6 lg:px-8 border-t border-charcoal/10 text-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center gap-2">
            <MapPin className="h-6 w-6 text-grass" />
            <h5 className="font-bold text-sm text-charcoal">Campus Address</h5>
            <p className="text-xs text-charcoal/80">{campusContactData.address}</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Phone className="h-6 w-6 text-grass" />
            <h5 className="font-bold text-sm text-charcoal">Contact Inquiries</h5>
            <p className="text-xs text-charcoal/80">{campusContactData.phones.join(", ")}</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Mail className="h-6 w-6 text-grass" />
            <h5 className="font-bold text-sm text-charcoal">Official Registry Email</h5>
            <p className="text-xs text-charcoal/80 font-serif">{campusContactData.email}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream border-t border-charcoal/10 py-8 px-4 text-center text-xs text-charcoal/80">
        <div className="max-w-7xl mx-auto space-y-2">
          <p>© {new Date().getFullYear()} Aadikavi Bhanubhakta Campus. All Rights Reserved.</p>
          <p>Affiliated with Tribhuvan University Faculty of Education. Fully Accredited with QAA certificate.</p>
          <button 
            onClick={handleBackToHome}
            className="mt-2 text-grass hover:text-charcoal font-semibold cursor-pointer underline decoration-dotted"
          >
            ← Return to Tribhuvan University BICTE Portal Home
          </button>
        </div>
      </footer>
    </main>
  );
}