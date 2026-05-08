"use client";

import { servicesData } from "@/app/data/servicesData";
import { notFound } from "next/navigation";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ServiceAreaLandingPage({ params }: { params: Promise<{ service: string }> }) {
  const { service: serviceIdRaw } = React.use(params);
  const serviceId = serviceIdRaw.toLowerCase();
  const service = servicesData.find(s => s.id === serviceId);
  
  if (!service) {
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
      
      {/* 2. NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center">
         <Link href="/" className="mono text-[10px] text-[#A67C52] tracking-[0.4em] uppercase hover:text-white transition-colors">
            ← Main Interface
         </Link>
         <span className="mono text-[10px] text-[#A67C52]/40 tracking-widest uppercase italic">Service_Expansion_Directory</span>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative pt-48 pb-24 px-8 md:px-20 z-10">
         <div className="max-w-7xl mx-auto">
            <div className="reveal mb-8 flex items-center gap-4">
              <span className="mono text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Global Radius / Pillars</span>
              <div className="h-px w-12 bg-[#A67C52]/40" />
            </div>
            
            <h1 className="reveal font-fulco serif italic text-[9vw] md:text-[6vw] leading-[0.85] mb-12">
               Serving Areas for <br /> 
               <span className="text-[#A67C52]">{service.title}</span>
            </h1>
            
            <p className="reveal text-lg md:text-xl font-light leading-relaxed text-[#F4F1EA]/60 max-w-2xl">
               Our forensic restoration and reconstruction expertise is deployed globally across high-fidelity architectural nodes. Select a region below to view local technical parameters and compliance details.
            </p>
         </div>
      </section>

      {/* 4. LOCATION GRID */}
      <section className="relative py-24 px-8 md:px-20 z-10">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#A67C52]/10 border border-[#A67C52]/10">
               {service.servingAreas.map((area, i) => (
                  <Link 
                    key={i} 
                    href={`/serving-areas/${service.id}/${area.toLowerCase()}`}
                    className="reveal group relative p-16 bg-[#0A0A0A] hover:bg-[#0F0F0F] transition-all duration-700 overflow-hidden"
                  >
                     {/* Decorative Background ID */}
                     <span className="absolute top-8 right-8 mono text-[8px] text-[#A67C52]/20 group-hover:text-[#A67C52]/60 transition-colors uppercase">Node_0{i+1}</span>
                     
                     <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-4">
                           <div className="w-2 h-px bg-[#A67C52]/40 group-hover:w-8 transition-all duration-700" />
                           <h2 className="font-fulco serif text-4xl text-[#F4F1EA] group-hover:text-[#A67C52] transition-colors">{area}</h2>
                        </div>
                        <p className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">View Regional Dossier →</p>
                     </div>

                     {/* Corner Accents */}
                     <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#A67C52]/0 group-hover:border-[#A67C52]/20 transition-all duration-700" />
                  </Link>
               ))}
            </div>
         </div>
      </section>

      {/* 5. FOOTER STATUS */}
      <div className="fixed bottom-12 left-16 z-30 flex items-center gap-12 reveal">
        <div className="flex flex-col">
          <span className="mono text-[8px] text-[#A67C52] uppercase mb-1">Total Nodes</span>
          <span className="mono text-[10px] text-[#F4F1EA]/40 tracking-widest uppercase">0{service.servingAreas.length}_Operational</span>
        </div>
        <div className="h-8 w-px bg-[#A67C52]/20" />
        <div className="flex flex-col">
          <span className="mono text-[8px] text-[#A67C52] uppercase mb-1">Global Sync</span>
          <span className="mono text-[10px] text-[#F4F1EA]/40 tracking-widest uppercase">Stable_Alpha_V4</span>
        </div>
      </div>

    </main>
  );
}
