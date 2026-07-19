/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata = {
  title: "BICTE Portal - Tribhuvan University",
  description: "Official guide and portal for the Bachelor of Information and Communication Technology Education (BICTE) program under Tribhuvan University Faculty of Education, Nepal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="antialiased min-h-screen bg-cream text-charcoal selection:bg-magenta selection:text-accent-yellow">
      <Navbar />
      {children}
    </div>
  );
}
