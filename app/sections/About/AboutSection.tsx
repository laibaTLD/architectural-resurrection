"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance for text blocks
      gsap.fromTo(".about-text",
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.2, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );

      // Visual element entrance
      gsap.fromTo(".about-visual",
        { scale: 1.1, opacity: 0 },
        { 
          scale: 1, 
          opacity: 0.4, 
          duration: 2, 
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] font-sans">
      
      {/* 1. BACKGROUND ATMOSPHERE */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: `linear-gradient(#A67C52 1px, transparent 1px), linear-gradient(90deg, #A67C52 1px, transparent 1px)`, backgroundSize: '60px 60px' }}
      />
      
      {/* 2. MAIN CONTENT GRID */}
      <div className="relative z-10 w-full h-full grid grid-cols-1 md:grid-cols-12 items-center px-4 md:px-16 gap-12 py-20 md:py-0 overflow-y-auto md:overflow-hidden">
        
        {/* LEFT: EDITORIAL COPY */}
        <div className="md:col-span-6 space-y-2 md:space-y-12">
          <div className="about-text">
            <div className="flex items-center gap-4 mb-4">
              <span className="mono text-[8px] md:text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Manifesto / 01</span>
              <div className="h-px w-12 bg-[#A67C52]/40" />
            </div>
            <h2 className="font-fulco serif italic text-[12vw] md:text-[5vw] text-[#F4F1EA] leading-[0.9] mb-4">
              The Art of <br /> Resurrection
            </h2>
          </div>

          <div className="about-text space-y-2 max-w-lg">
            <p className="text-base md:text-lg text-[#F4F1EA]/80 font-light leading-relaxed">
              We believe that architecture is not merely about building the new, but about <span className="text-[#A67C52]">healing the old</span>. Our practice is dedicated to the forensic reconstruction of heritage structures, blending ancestral craftsmanship with future-facing parametric technologies.
            </p>
            <p className="text-xs md:text-sm text-[#F4F1EA]/50 font-light leading-relaxed">
              Founded on the principles of material integrity and structural storytelling, we treat every site as a living archive. Our mission is to ensure that the souls of historic environments continue to breathe in a modern context.
            </p>
          </div>

          <div className="about-text grid grid-cols-3 gap-4 md:gap-8 border-t border-[#A67C52]/10">
            <div>
              <span className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase block mb-1">Projects</span>
              <span className="mono text-xl md:text-2xl text-[#F4F1EA]">120+</span>
            </div>
            <div>
              <span className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase block mb-1">Awards</span>
              <span className="mono text-xl md:text-2xl text-[#F4F1EA]">14</span>
            </div>
            <div>
              <span className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase block mb-1">Cities</span>
              <span className="mono text-xl md:text-2xl text-[#F4F1EA]">22</span>
            </div>
          </div>
        </div>

        {/* RIGHT: TECHNICAL VISUAL */}
        <div className="md:col-span-6 h-[50vh] md:h-[70vh] relative flex items-center justify-center">
          <div className="about-visual absolute inset-0 bg-cover bg-center grayscale opacity-40 border border-[#A67C52]/20"
            style={{ backgroundImage: `url('/images/2.png')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A] via-transparent to-transparent" />
          
          {/* Floating Technical Overlay */}
          <div className="relative z-20 p-6 md:p-12 border border-[#A67C52]/20 backdrop-blur-md bg-[#0A0A0A]/20 space-y-6 md:space-y-8 max-w-[90%] md:max-w-sm about-text">
            <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.4em] italic">Founder's Note //</span>
            <p className="font-fulco serif italic text-xl md:text-2xl text-[#F4F1EA] leading-tight">
              "We don't build over history. We build through it."
            </p>
            <div className="flex flex-col gap-1">
               <span className="mono text-[10px] text-[#F4F1EA]">Elias Thorne</span>
               <span className="mono text-[8px] text-[#A67C52] uppercase">Principal Architect</span>
            </div>
          </div>

          {/* Corner HUD Elements */}
          <div className="absolute top-0 right-0 p-4 md:p-8 flex flex-col items-end gap-2 about-text">
             <span className="mono text-[7px] text-[#A67C52]/40 uppercase tracking-[0.8em]">Archive_01</span>
             <div className="w-12 h-px bg-[#A67C52]/20" />
          </div>
        </div>

      </div>

      {/* 3. SIDE DECORATION */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2 rotate-90 z-20">
        <div className="flex items-center gap-6">
          <div className="h-px w-32 bg-gradient-to-r from-[#A67C52]/40 to-transparent" />
          <span className="mono text-[8px] text-[#A67C52]/40 uppercase tracking-[0.6em]">Establish_1994</span>
        </div>
      </div>

    </section>
  );
}
