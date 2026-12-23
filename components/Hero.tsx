"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
export function Hero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { yPercent: 100, duration: 1, ease: "power4.out", stagger: 0.12 });
      gsap.from(".hero-fade", { opacity: 0, y: 12, duration: 0.8, delay: 0.4, stagger: 0.08, ease: "power2.out" });
      gsap.from(".hero-img", { clipPath: "inset(0 0 100% 0 round 20px)", duration: 1.3, ease: "power3.inOut", delay: 0.2 });
      gsap.from(".hero-card", { y: 30, opacity: 0, duration: 0.9, delay: 0.9, ease: "power2.out" });
    }, ref);
    return () => ctx.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
