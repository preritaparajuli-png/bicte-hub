/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowLeft } from "lucide-react";

// Used by every standalone section page (Benefits, Eligibility, Curriculum,
// Institutions, Careers, FAQs) so each one gets the same back-to-home
// affordance and spacing, without repeating this markup in every file.
export default function SectionPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const handleBackToHome = () => {
    window.location.hash = "";
  };

  return (
    <main className="min-h-screen bg-cream pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={handleBackToHome}
          className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/70 hover:text-charcoal transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portal Home
        </button>
      </div>
      {children}
    </main>
  );
}