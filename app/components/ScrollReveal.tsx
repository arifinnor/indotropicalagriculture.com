"use client";

import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ScrollReveal({
  id,
  className,
  threshold = 0.1,
  children,
}: {
  id?: string;
  className?: string;
  threshold?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, threshold);

  return (
    <section id={id} ref={ref} className={className}>
      {children}
    </section>
  );
}
