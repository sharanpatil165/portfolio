"use client";

import React, { useState } from "react";

interface RollingTextProps {
  children: string;
  className?: string;
  as?: "span" | "a" | "button";
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

export function RollingText({
  children,
  className = "",
  as = "span",
  href,
  external = false,
  onClick,
}: RollingTextProps) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <span
      className="relative block overflow-hidden"
      style={{ lineHeight: "1.15" }}
    >
      <span
        className="block transition-transform duration-[350ms]"
        style={{
          transform: hovered ? "translateY(-100%)" : "translateY(0%)",
          transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full block transition-transform duration-[350ms]"
        style={{
          transform: hovered ? "translateY(-100%)" : "translateY(0%)",
          transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        {children}
      </span>
    </span>
  );

  const sharedProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    className: `inline-flex ${className}`,
  };

  if (as === "a" && href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        {...sharedProps}
      >
        {inner}
      </a>
    );
  }

  if (as === "button") {
    return (
      <button type="button" onClick={onClick} {...sharedProps}>
        {inner}
      </button>
    );
  }

  return <span {...sharedProps}>{inner}</span>;
}
