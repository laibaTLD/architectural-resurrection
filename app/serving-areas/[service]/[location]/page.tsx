"use client";

import { servicesData } from "@/app/data/servicesData";
import { notFound } from "next/navigation";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LocationPage({ params }: { params: Promise<{ service: string, location: string }> }) {
  const { service: serviceIdRaw, location: locationRaw } = React.use(params);
  const serviceId = serviceIdRaw.toLowerCase();
  const locationName = decodeURIComponent(locationRaw);
  
  const service = servicesData.find(s => s.id === serviceId);
  
  if (!service || !service.servingAreas.some(area => area.toLowerCase() === locationName.toLowerCase())) {
    notFound();
  }

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".reveal", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="min-h-screen bg-[#0A0A0A] text-[#F4F1EA] font-sans selection:bg-[#A67C52] selection:text-[#0A0A0A]">
      
      {/* 1. ATMOSPHERE */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{ backgroundImage: `linear-gradient(#A67C52 1px, transparent 1px), linear-gradient(90deg, #A67C52 1px, transparent 1px)`, backgroundSize: '100px 100px' }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/80 to-[#0A0A0A] z-0" />

      {/* 2. NAVIGATION OVERLAY */}
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center">
         <Link href="/" className="mono text-[10px] text-[#A67C52] tracking-[0.4em] uppercase hover:text-white transition-colors">
            ← Return to Interface
         </Link>
         <div className="flex gap-4">
            <span className="mono text-[10px] text-[#A67C52]/40 tracking-widest uppercase">Operational_Node // {locationName}</span>
         </div>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative pt-40 pb-20 px-8 md:px-20 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-6 flex items-center gap-4">
            <span className="mono text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">{service.subtitle}</span>
            <div className="h-px w-12 bg-[#A67C52]/40" />
          </div>
          
          <h1 className="reveal font-fulco serif italic text-[10vw] md:text-[7vw] leading-[0.85] mb-12">
            {service.title} in <br /> 
            <span className="text-[#A67C52]">{locationName}</span>
          </h1>

          <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
            <p className="text-xl md:text-2xl font-light leading-relaxed text-[#F4F1EA]/80 max-w-2xl">
              Delivering high-fidelity architectural resurrection to the <span className="italic">{locationName}</span> region. Our specialized {service.title.toLowerCase()} team utilizes forensic analysis and parametric design to restore the soul of historical environments.
            </p>
            
            <div className="flex flex-col gap-8 pb-4">
               <div className="space-y-1">
                  <span className="mono text-[8px] text-[#A67C52] uppercase">Regional Impact</span>
                  <p className="mono text-lg text-[#F4F1EA] tracking-tighter">{service.impact}</p>
               </div>
               <div className="h-px w-full bg-gradient-to-r from-[#A67C52]/40 to-transparent" />
               <div className="space-y-1">
                  <span className="mono text-[8px] text-[#A67C52] uppercase">Compliance Status</span>
                  <p className="mono text-sm text-[#F4F1EA]/60 uppercase tracking-widest italic">{locationName}_Building_Code_Alpha</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL PARAMETERS SECTION */}
      <section className="relative py-20 px-8 md:px-20 z-10 border-y border-[#A67C52]/10 bg-[#0F0F0F]/30 backdrop-blur-sm">
         <div className="max-w-7xl mx-auto">
            <div className="reveal flex justify-between items-end mb-16">
               <div>
                  <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block mb-2 italic">Regional Methodology //</span>
                  <h2 className="font-fulco serif text-4xl text-[#F4F1EA]">Technical Parameters</h2>
               </div>
               <div className="flex gap-2">
                  <div className="w-1.5 h-1.5 bg-[#A67C52] rotate-45" />
                  <div className="w-1.5 h-1.5 bg-[#A67C52]/40 rotate-45" />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {service.details.map((detail, i) => (
                  <div key={i} className="reveal p-8 border border-[#A67C52]/10 bg-[#0A0A0A] hover:border-[#A67C52]/40 transition-colors group">
                     <span className="mono text-[8px] text-[#A67C52]/40 block mb-4">Parameter_0{i+1}</span>
                     <h3 className="mono text-xs text-[#F4F1EA] uppercase tracking-widest mb-4 group-hover:text-[#A67C52] transition-colors">{detail}</h3>
                     <div className="h-px w-8 bg-[#A67C52]/20" />
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* 5. LOCAL CASE STUDIES / FOOTER CTA */}
      <section className="relative py-40 px-8 md:px-20 z-10 text-center">
         <div className="max-w-4xl mx-auto space-y-12">
            <div className="reveal">
               <span className="mono text-[10px] text-[#A67C52] tracking-[0.6em] uppercase mb-4 block italic">Initiate Local Inquiry</span>
               <h2 className="font-fulco serif italic text-5xl text-[#F4F1EA]">
                  Transforming the <br /> <span className="text-[#A67C52]">{locationName}</span> Skyline.
               </h2>
            </div>
            
            <div className="reveal pt-12">
               <Link href="/#contact" className="group relative px-16 py-6 border border-[#A67C52] overflow-hidden inline-block">
                  <div className="absolute inset-0 bg-[#A67C52] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
                  <span className="relative z-10 mono text-[10px] text-[#A67C52] group-hover:text-[#0A0A0A] uppercase tracking-[0.8em] transition-colors">Start Consultation</span>
               </Link>
            </div>
         </div>
      </section>

      {/* 6. CORNER DECORATIONS */}
      <div className="fixed top-12 right-12 z-20 pointer-events-none reveal">
         <div className="flex flex-col items-end gap-2">
            <div className="w-24 h-px bg-gradient-to-l from-[#A67C52]/40 to-transparent" />
            <span className="mono text-[7px] text-[#A67C52]/40 uppercase tracking-[0.8em]">Operational_Node_V3</span>
         </div>
      </div>

    </main>
  );
}
