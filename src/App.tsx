/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect } from "react";
import RootLayout from "./app/layout";
import Home from "./app/page";
import AadikaviPage from "./app/aadikavi/page";
import BenefitsPage from "./app/benefits/page";
import EligibilityPage from "./app/eligibility/page";
import CurriculumPage from "./app/curriculum/page";
import InstitutionsPage from "./app/institutions/page";
import CareersPage from "./app/careers/page";
import FaqsPage from "./app/faqs/page";

// Every nav link in Navbar.tsx points at one of these hashes. Each one now
// renders its own standalone page instead of just scrolling to a section on
// Home -- that's the whole fix. "#about" and "" (no hash) both go to Home
// since there's no separate About content beyond the Hero.
const ROUTES: Record<string, React.ComponentType> = {
  "#about": Home,
  "#benefits": BenefitsPage,
  "#eligibility": EligibilityPage,
  "#curriculum": CurriculumPage,
  "#institutions": InstitutionsPage,
  "#careers": CareersPage,
  "#faqs": FaqsPage,
};

// AadikaviPage manages its own header/back-link and deliberately does NOT
// use RootLayout (no shared Navbar/Footer) -- keep that as-is.
const STANDALONE_ROUTES: Record<string, React.ComponentType> = {
  "#aadikavi": AadikaviPage,
};

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      // Every route change scrolls to top, since these are now real
      // separate pages, not anchors within one long scrolling page.
      window.scrollTo({ top: 0, behavior: "instant" as any });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const StandalonePage = STANDALONE_ROUTES[currentHash];
  if (StandalonePage) {
    return <StandalonePage />;
  }

  const PageComponent = ROUTES[currentHash] || Home;

  return (
    <RootLayout>
      <PageComponent />
    </RootLayout>
  );
}