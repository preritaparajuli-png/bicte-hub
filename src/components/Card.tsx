/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  id?: string;
  key?: React.Key;
  [key: string]: any;
}

export default function Card({ children, className = "", onClick, id, ...props }: CardProps) {
  const hasBg = className.split(" ").some(c => c.startsWith("bg-"));
  const hasText = className.split(" ").some(c => c.startsWith("text-"));
  const hasBorder = className.split(" ").some(c => c.startsWith("border-"));

  const bgClass = hasBg ? "" : "bg-purple-card";
  const textClass = hasText ? "" : "text-charcoal";
  const borderClass = hasBorder ? "" : "border-charcoal/10 hover:border-charcoal/20";

  return (
    <div
      id={id}
      onClick={onClick}
      {...props}
      className={`${bgClass} ${borderClass} rounded-[2rem] shadow-premium transition-all duration-300 hover:shadow-premium-lg ${textClass} ${
        onClick ? "cursor-pointer transform hover:-translate-y-1" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
