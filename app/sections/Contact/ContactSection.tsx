"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance for form and info
      gsap.fromTo(".contact-element",
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );

      // Background lines
      gsap.fromTo(".contact-line",
        { scaleX: 0 },
        { 
          scaleX: 1, 
          duration: 2, 
          ease: "expo.inOut",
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
      
      {/* 1. BACKGROUND GRID & LINES */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `radial-gradient(circle at center, #A67C52 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
        <div className="contact-line absolute top-[30%] left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A67C52]/20 to-transparent origin-center" />
        <div className="contact-line absolute bottom-[30%] left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A67C52]/20 to-transparent origin-center" />
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="relative z-10 w-full h-full grid grid-cols-1 md:grid-cols-12 items-center px-8 md:px-16 gap-12 md:gap-20 py-20 md:py-0 overflow-y-auto md:overflow-hidden">
        
        {/* LEFT: INQUIRY FORM */}
        <div className="md:col-span-7">
          <div className="contact-element mb-10 md:mb-16">
            <div className="flex items-center gap-4 mb-2 md:mb-4">
              <span className="mono text-[8px] md:text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Communication / Interface</span>
              <div className="h-px w-8 md:w-12 bg-[#A67C52]/40" />
            </div>
            <h2 className="font-fulco serif italic text-[12vw] md:text-[5vw] text-[#F4F1EA] leading-none">Initiate</h2>
          </div>

          <form className="space-y-10 md:space-y-12" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="contact-element group relative">
                <label className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase tracking-[0.4em] block mb-2 md:mb-4">Identity / Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-[#A67C52]/20 py-3 md:py-4 text-[#F4F1EA] text-sm font-light focus:outline-none focus:border-[#A67C52] transition-colors placeholder-[#F4F1EA]/10"
                  placeholder="Enter Full Name"
                />
              </div>
              <div className="contact-element group relative">
                <label className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase tracking-[0.4em] block mb-2 md:mb-4">Digital / Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-[#A67C52]/20 py-3 md:py-4 text-[#F4F1EA] text-sm font-light focus:outline-none focus:border-[#A67C52] transition-colors placeholder-[#F4F1EA]/10"
                  placeholder="Email Address"
                />
              </div>
            </div>

            <div className="contact-element group relative">
              <label className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase tracking-[0.4em] block mb-2 md:mb-4">Message / Brief</label>
              <textarea 
                rows={1}
                className="w-full bg-transparent border-b border-[#A67C52]/20 py-3 md:py-4 text-[#F4F1EA] text-sm font-light focus:outline-none focus:border-[#A67C52] transition-colors placeholder-[#F4F1EA]/10 resize-none"
                placeholder="Describe your project vision..."
              />
            </div>

            <div className="contact-element pt-4 md:pt-8">
              <button className="group relative w-full md:w-auto px-12 py-4 md:py-5 border border-[#A67C52] overflow-hidden">
                <div className="absolute inset-0 bg-[#A67C52] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
                <span className="relative z-10 mono text-[9px] md:text-[10px] text-[#A67C52] group-hover:text-[#0A0A0A] uppercase tracking-[0.6em] transition-colors">Transmit Inquiry</span>
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT: GLOBAL COORDINATES */}
        <div className="md:col-span-5 space-y-12 md:space-y-16">
          <div className="contact-element">
            <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.4em] block mb-6 md:mb-8 italic">Global Coordinates //</span>
            
            <div className="space-y-8 md:space-y-12">
              <div className="group cursor-pointer">
                <span className="mono text-[8px] md:text-[10px] text-[#F4F1EA]/40 mb-1 md:mb-2 block group-hover:text-[#A67C52] transition-colors">40.7128° N, 74.0060° W</span>
                <h3 className="font-fulco serif text-xl md:text-2xl text-[#F4F1EA]">New York / HQ</h3>
                <p className="text-[10px] md:text-xs text-[#F4F1EA]/40 font-light mt-1">12 Hudson Yards, Manhattan</p>
              </div>

              <div className="group cursor-pointer">
                <span className="mono text-[8px] md:text-[10px] text-[#F4F1EA]/40 mb-1 md:mb-2 block group-hover:text-[#A67C52] transition-colors">51.5074° N, 0.1278° W</span>
                <h3 className="font-fulco serif text-xl md:text-2xl text-[#F4F1EA]">London / Studio</h3>
                <p className="text-[10px] md:text-xs text-[#F4F1EA]/40 font-light mt-1">32 Savile Row, Mayfair</p>
              </div>

              <div className="group cursor-pointer">
                <span className="mono text-[8px] md:text-[10px] text-[#F4F1EA]/40 mb-1 md:mb-2 block group-hover:text-[#A67C52] transition-colors">35.6762° N, 139.6503° E</span>
                <h3 className="font-fulco serif text-xl md:text-2xl text-[#F4F1EA]">Tokyo / Satellite</h3>
                <p className="text-[10px] md:text-xs text-[#F4F1EA]/40 font-light mt-1">Shibuya-ku, 2-11-1</p>
              </div>
            </div>
          </div>

          <div className="contact-element pt-8 md:pt-12 border-t border-[#A67C52]/10">
            <div className="flex flex-col md:flex-row gap-8 md:gap-12">
               <div>
                  <span className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase block mb-1">Direct Voice</span>
                  <span className="mono text-[10px] md:text-xs text-[#F4F1EA]/60">+1 (800) 555-0199</span>
               </div>
               <div>
                  <span className="mono text-[7px] md:text-[8px] text-[#A67C52] uppercase block mb-1">Social Network</span>
                  <div className="flex gap-4">
                     <span className="mono text-[8px] text-[#F4F1EA]/40 hover:text-[#A67C52] cursor-pointer">IG</span>
                     <span className="mono text-[8px] text-[#F4F1EA]/40 hover:text-[#A67C52] cursor-pointer">LI</span>
                     <span className="mono text-[8px] text-[#F4F1EA]/40 hover:text-[#A67C52] cursor-pointer">TW</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. SIDE DECORATION */}
      <div className="absolute bottom-12 right-12 z-20">
        <div className="flex items-center gap-6">
          <span className="mono text-[8px] text-[#A67C52]/40 uppercase tracking-[0.6em]">System.Contact.Online</span>
          <div className="w-2 h-2 rounded-full bg-[#A67C52]/40 animate-pulse" />
        </div>
      </div>

    </section>
  );
}
