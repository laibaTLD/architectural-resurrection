"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kinetic Text Reveal
      gsap.fromTo(".cta-title",
        { y: 100, opacity: 0, skewY: 10 },
        {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );

      // Background visual scaling
      gsap.fromTo(".cta-bg",
        { scale: 1.2, opacity: 0 },
        {
          scale: 1,
          opacity: 0.3,
          duration: 2.5,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );

      // HUD elements entry
      gsap.fromTo(".cta-hud",
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent) => {
    const btn = document.querySelector(".magnetic-btn") as HTMLElement;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    const btn = document.querySelector(".magnetic-btn") as HTMLElement;
    if (!btn) return;

    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] font-sans">

      {/* 1. KINETIC BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div
          className="cta-bg absolute inset-0 bg-cover bg-center grayscale"
          style={{ backgroundImage: `url('/images/4.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/60 to-[#0A0A0A]" />

        {/* Scanning Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{ backgroundImage: `linear-gradient(#A67C52 1px, transparent 1px)`, backgroundSize: '100% 4px' }}
        />
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-16">

        <div className="cta-hud mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-8 bg-[#A67C52]/40" />
            <span className="mono text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Final Threshold</span>
            <div className="h-px w-8 bg-[#A67C52]/40" />
          </div>
        </div>

        <h2 className="cta-title font-fulco serif italic text-[8vw] md:text-[6vw] text-[#F4F1EA] leading-[0.85] mb-16 max-w-4xl">
          Ready to <br /> <span className="text-[#A67C52]">Resurrect</span> <br /> the Future?
        </h2>

        {/* MAGNETIC CTA BUTTON */}
        <div
          className="relative py-20 px-40"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <button className="magnetic-btn group relative px-20 py-8 border border-[#A67C52]/40 bg-transparent overflow-hidden">
            <div className="absolute inset-0 bg-[#A67C52] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-700 ease-expo" />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <span className="mono text-[10px] text-[#A67C52] group-hover:text-[#0A0A0A] uppercase tracking-[0.8em] transition-colors duration-500">
                Start Consultation
              </span>
              <span className="mono text-[8px] text-[#F4F1EA]/20 group-hover:text-[#0A0A0A]/40 uppercase tracking-[0.4em] transition-colors duration-500">
                Project Audit / Vol. 24
              </span>
            </div>
          </button>
        </div>

        {/* TRUST SIGNALS / HUD */}
        <div className="absolute bottom-20 w-full px-16 flex justify-between items-end">
          <div className="cta-hud flex flex-col gap-4 text-left">
            <div className="space-y-1">
              <span className="mono text-[8px] text-[#A67C52]/40 uppercase">Global Impact</span>
              <p className="mono text-sm text-[#F4F1EA]/60 uppercase tracking-widest">Across_3_Continents</p>
            </div>
            <div className="h-px w-32 bg-gradient-to-r from-[#A67C52]/40 to-transparent" />
            <div className="space-y-1">
              <span className="mono text-[8px] text-[#A67C52]/40 uppercase">Precision Rating</span>
              <p className="mono text-sm text-[#F4F1EA]/60 uppercase tracking-widest">99.8%_Heritage_Sync</p>
            </div>
          </div>

          <div className="cta-hud flex flex-col items-end gap-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1 h-1 bg-[#A67C52]/40 rotate-45" />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 3. CORNER DECORATIONS */}
      <div className="absolute top-12 left-12 w-20 h-20 border-t border-l border-[#A67C52]/10 pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-20 h-20 border-b border-r border-[#A67C52]/10 pointer-events-none" />

    </section>
  );
}
