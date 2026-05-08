"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  {
    id: "restoration",
    displayId: "01",
    title: "Restoration",
    subtitle: "Heritage Preservation",
    description: "Specialized techniques for the stabilization and conservation of historical masonry and structural timber.",
    fullDescription: "Our restoration methodology goes beyond surface aesthetics. we engage in deep structural healing, utilizing forensic analysis to understand the original material composition. By combining ancient masonry secrets with modern chemical stabilization, we ensure that historic skeletons regain their load-bearing integrity for the next century.",
    details: ["Chemical Stone Analysis", "Traditional Joinery", "Thermal Efficiency Integration", "Seismic Reinforcement"],
    process: [
      { step: "Forensic Audit", desc: "Detailed mapping of structural decay using LIDAR scanning." },
      { step: "Material Matching", desc: "Sourcing original quarry stone and hand-mixed lime mortars." },
      { step: "Structural Healing", desc: "Injection of stabilization polymers into historical masonry." }
    ],
    impact: "94% Original Fabric Retention",
    servingAreas: ["New York", "London", "Paris", "Berlin", "Tokyo", "Vienna"],
    icon: "▣"
  },
  {
    id: "reconstruction",
    displayId: "02",
    title: "Reconstruction",
    subtitle: "Adaptive Reuse",
    description: "Transforming industrial and heritage skeletons into high-performance modern environments.",
    fullDescription: "Adaptive reuse is the ultimate form of architectural resurrection. We specialize in the vertical expansion and interior reconfiguration of Victorian foundries and mid-century industrial blocks. Our approach preserves the 'patina of time' while injecting state-of-the-art acoustic shielding and climate control systems into the historic volume.",
    details: ["Steel Skeleton Integration", "Acoustic Shielding", "Vertical Volume Expansion", "Cladding Optimization"],
    process: [
      { step: "Volume Analysis", desc: "Optimizing interior spatial flow within fixed structural constraints." },
      { step: "Core Insertion", desc: "Installing modern elevator cores and HVAC into old skeletons." },
      { step: "Facade Dialogue", desc: "Balancing heritage aesthetics with modern thermal envelopes." }
    ],
    impact: "60% Carbon Footprint Reduction",
    servingAreas: ["Chicago", "London", "Manchester", "Detroit", "Hong Kong", "Milan"],
    icon: "◈"
  },
  {
    id: "innovation",
    displayId: "03",
    title: "Innovation",
    subtitle: "Parametric Future",
    description: "Utilizing advanced algorithms to design new interventions that dialogue with history.",
    fullDescription: "The future of heritage is parametric. We use generative design algorithms to create complex interventions that respect the proportions of historical context while pushing the boundaries of geometry. From 3D-printed stone facades to robotic timber fabrication, we define the next era of architectural dialogue.",
    details: ["BIM Data Management", "Robotic Fabrication", "Smart Glass Systems", "Passive Energy Design"],
    process: [
      { step: "Algorithmic Design", desc: "Generating form based on solar azimuth and wind flow." },
      { step: "Digital Fabrication", desc: "Precision manufacturing of components using 7-axis robotics." },
      { step: "Smart Integration", desc: "Embedding IoT sensors into structural components." }
    ],
    impact: "Zero-Energy Operational Capability",
    servingAreas: ["Dubai", "Singapore", "San Francisco", "Seoul", "Zurich", "Oslo"],
    icon: "◇"
  }
];

export default function ServiceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(".service-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );

      // Card Stagger
      gsap.fromTo(".service-card",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          }
        }
      );

      // Line animation
      gsap.fromTo(".divider-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Modal Animation Logic
  useEffect(() => {
    if (selectedService && modalRef.current) {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline();
        tl.fromTo(modalRef.current,
          { opacity: 0, backdropFilter: "blur(0px)" },
          { opacity: 1, backdropFilter: "blur(20px)", duration: 0.6, ease: "power2.out" }
        );
        tl.fromTo(".modal-content",
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power4.out" },
          "-=0.4"
        );
        tl.fromTo(".modal-text",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power3.out" },
          "-=0.5"
        );
      });
      return () => ctx.revert();
    }
  }, [selectedService]);

  const closeModal = () => {
    if (!modalRef.current) return;
    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => setSelectedService(null)
    });
  };

  const modalJSX = selectedService && (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-8 md:p-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0A0A0A]/90" onClick={closeModal} />

      <div className="modal-content relative w-full h-full max-w-5xl bg-[#111] border border-[#A67C52]/30 shadow-2xl flex flex-col overflow-hidden opacity-0">
        {/* Header */}
        <div className="p-8 md:p-12 border-b border-[#A67C52]/20 flex justify-between items-center bg-[#0F0F0F]">
          <div>
            <span className="modal-text opacity-0 mono text-[10px] text-[#A67C52] tracking-[0.4em] uppercase mb-2 block">System Pillar // {selectedService.displayId}</span>
            <h2 className="modal-text opacity-0 font-fulco serif italic text-5xl text-[#F4F1EA] leading-tight">
              {selectedService.title}
            </h2>
          </div>
          <button
            onClick={closeModal}
            className="group relative w-12 h-12 border border-[#A67C52]/30 flex items-center justify-center hover:bg-[#A67C52]/10 transition-colors duration-300"
          >
            <div className="w-5 h-[1px] bg-[#F4F1EA] rotate-45 absolute" />
            <div className="w-5 h-[1px] bg-[#F4F1EA] -rotate-45 absolute" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar space-y-16 bg-[#0A0A0A]"
          data-lenis-prevent
        >
          {/* Detailed Narrative */}
          <div className="modal-text opacity-0">
            <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block mb-4 italic">Operational Philosophy</span>
            <p className="text-lg text-[#F4F1EA]/80 font-light leading-relaxed max-w-3xl">
              {selectedService.fullDescription}
            </p>
          </div>

          {/* Technical Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="modal-text opacity-0 space-y-8">
              <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block italic">System Parameters</span>
              <div className="grid grid-cols-2 gap-6">
                {selectedService.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-[#A67C52]/60 rotate-45" />
                    <span className="mono text-[10px] text-[#F4F1EA]/60 uppercase tracking-tighter">{detail}</span>
                  </div>
                ))}
              </div>
              <div className="pt-8 border-t border-[#A67C52]/10">
                <span className="mono text-[8px] text-[#A67C52]/40 uppercase mb-2 block">Strategic Impact</span>
                <p className="mono text-lg text-[#F4F1EA] tracking-tighter">{selectedService.impact}</p>
              </div>
            </div>

            <div className="modal-text opacity-0 space-y-8">
              <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block italic">Methodology Workflow</span>
              <div className="space-y-6">
                {selectedService.process.map((p, i) => (
                  <div key={i} className="group flex gap-6">
                    <span className="mono text-xs text-[#A67C52]/40">0{i + 1}</span>
                    <div className="space-y-1">
                      <h4 className="mono text-[10px] text-[#F4F1EA] uppercase tracking-widest">{p.step}</h4>
                      <p className="text-[10px] text-[#F4F1EA]/40 leading-relaxed font-light">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Serving Areas */}
          <div className="modal-text opacity-0 pt-16 border-t border-[#A67C52]/10">
             <div className="flex justify-between items-end mb-8">
                <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block italic">Operational Radius // Serving Areas</span>
                <Link 
                   href={`/serving-areas/${selectedService.id}`}
                   className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.4em] hover:text-[#F4F1EA] transition-colors"
                >
                   View All Areas ↗
                </Link>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                {selectedService.servingAreas.map((area, i) => (
                   <Link 
                      key={i} 
                      href={`/serving-areas/${selectedService.id}/${area.toLowerCase()}`}
                      className="group flex flex-col gap-2 cursor-pointer"
                   >
                      <div className="flex items-center gap-2">
                         <div className="w-1 h-px bg-[#A67C52] group-hover:w-4 transition-all duration-500" />
                         <span className="mono text-[10px] text-[#F4F1EA] tracking-widest group-hover:text-[#A67C52] transition-colors">{area}</span>
                      </div>
                      <span className="mono text-[7px] text-[#A67C52]/30 uppercase tracking-[0.4em] group-hover:text-[#A67C52]/60 transition-colors">View_Dossier_Node</span>
                   </Link>
                ))}
             </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#A67C52]/20 bg-[#0F0F0F] flex justify-between items-center">
          <div className="flex gap-2">
            <div className="w-1 h-1 bg-[#A67C52]" />
            <div className="w-1 h-1 bg-[#A67C52]/40" />
            <div className="w-1 h-1 bg-[#A67C52]/20" />
          </div>
          <span className="mono text-[8px] text-[#A67C52]/40 uppercase tracking-[0.6em]">System.Pillar.Secure</span>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] font-sans">

      {/* 1. ATMOSPHERE & BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large Faded Numbers */}
        {services.map((service, idx) => (
          <span
            key={`bg-${idx}`}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-fulco serif italic text-[35vw] text-[#A67C52]/[0.02] transition-opacity duration-1000 select-none ${hoveredIdx === idx ? 'opacity-100' : 'opacity-0'}`}
          >
            {service.displayId}
          </span>
        ))}
        {/* Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: `radial-gradient(circle at center, #A67C52 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
      </div>

      {/* 2. CONTENT CONTAINER */}
      <div className="relative z-10 h-full flex flex-col">
        {/* 2. HEADER */}
        <div className="relative z-30 px-8 md:px-16 pt-8 md:pt-12 pb-4 md:pb-6 service-header">
          <div className="flex items-center gap-4 mb-2 md:mb-4">
            <span className="mono text-[8px] md:text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Expertise / Pillar</span>
            <div className="h-px w-8 md:h-px md:w-12 bg-[#A67C52]/40" />
          </div>
          <h2 className="font-fulco serif italic text-[12vw] md:text-[5vw] text-[#F4F1EA] leading-none mb-2">Capabilities</h2>
          <div className="divider-line h-px w-[60vw] md:w-[40vw] bg-gradient-to-r from-[#A67C52]/40 to-transparent origin-left" />
        </div>

        {/* 3. SERVICE CARDS */}
        <div className="relative z-10 w-full flex-1 flex items-start justify-center px-8 md:px-16 pt-2 md:pt-2 overflow-y-auto md:overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-7xl py-12 md:py-0">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="service-card group relative p-6 md:p-10 bg-[#0F0F0F] border border-[#A67C52]/10 transition-all duration-700 hover:border-[#A67C52]/40 hover:-translate-y-2 cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setSelectedService(service)}
            >
              {/* Card Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#A67C52]/20 group-hover:border-[#A67C52]/60 transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#A67C52]/20 group-hover:border-[#A67C52]/60 transition-colors" />

              {/* Service Number & Icon */}
              <div className="flex justify-between items-start mb-8 md:mb-12">
                <span className="font-fulco serif italic text-2xl md:text-3xl text-[#A67C52]/30 group-hover:text-[#A67C52] transition-colors duration-500">
                  {service.displayId}
                </span>
                <span className="mono text-xl md:text-2xl text-[#A67C52]/40">{service.icon}</span>
              </div>

              {/* Content */}
              <div className="mb-8 md:mb-10">
                <p className="mono text-[7px] md:text-[8px] text-[#A67C52] tracking-[0.4em] uppercase mb-2">{service.subtitle}</p>
                <h3 className="font-fulco serif text-3xl md:text-4xl text-[#F4F1EA] mb-4 md:mb-6 group-hover:text-[#A67C52] transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-[#F4F1EA]/50 font-light leading-relaxed mb-6 md:mb-8">
                  {service.description}
                </p>
              </div>

              {/* Technical Breakdown (Reveal on Hover) */}
              <div className="space-y-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 hidden md:block">
                <span className="mono text-[7px] text-[#A67C52] uppercase tracking-widest block mb-4 italic">Technical Parameters //</span>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {service.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#A67C52]/40 rotate-45" />
                      <span className="mono text-[9px] text-[#F4F1EA]/40 uppercase tracking-tighter whitespace-nowrap">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Accent */}
              <div className="absolute bottom-6 left-6 md:left-10 overflow-hidden">
                <div className="flex items-center gap-4 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-expo">
                  <div className="h-px w-8 bg-[#A67C52]" />
                  <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.4em]">View Dossier</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* 5. SERVICE DETAIL MODAL (PORTALED) */}
      {isMounted && selectedService && createPortal(modalJSX, document.body)}

    </section>
  );
}
