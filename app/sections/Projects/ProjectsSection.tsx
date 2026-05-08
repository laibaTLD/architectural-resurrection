"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  {
    id: "01",
    title: "Onyx Pavilion",
    location: "New York, USA",
    scale: "4,500 SQFT",
    year: "2024",
    category: "Minimalist Reconstruction",
    description: "A subterranean sanctuary blending raw obsidian textures with parametric light filtration.",
    status: "COMPLETE",
    image: "/images/1.png",
    concept: "The project explores the duality between absolute darkness and controlled luminosity. By carving into the Manhattan bedrock, we created a sanctuary that feels both ancient and futuristic.",
    materials: ["Hammered Obsidian", "Smoked Glass", "Brushed Bronze", "Poured Concrete"],
    features: ["Parametric Skylight", "Acoustic Dampening Walls", "Geothermal Climate Control"]
  },
  {
    id: "02",
    title: "Bronze Monolith",
    location: "London, UK",
    scale: "8,200 SQFT",
    year: "2023",
    category: "Industrial Adaptive Reuse",
    description: "Transformation of a Victorian-era foundry into a vertically integrated residence.",
    status: "COMPLETE",
    image: "/images/2.png",
    concept: "Preserving the industrial skeleton while injecting a warm, domestic soul. The central atrium serves as a light-well that connects all four levels of the residence.",
    materials: ["Corten Steel", "Reclaimed Oak", "Exposed Brick", "Polished Brass"],
    features: ["Internal Vertical Garden", "Automated Louver System", "Rooftop Observatory"]
  },
  {
    id: "03",
    title: "Vellum Residencies",
    location: "Kyoto, Japan",
    scale: "3,100 SQFT",
    year: "2024",
    category: "Heritage Restoration",
    description: "Reinterpreting traditional Machiya architecture through the lens of modern structural glass.",
    status: "PHASE_II",
    image: "/images/3.png",
    concept: "Transparency as a bridge between eras. We replaced non-structural walls with vellum-inspired frosted glass to maintain privacy while maximizing diffuse natural light.",
    materials: ["Washi Glass", "Hinoki Wood", "Tatami Silk", "Tatara Iron"],
    features: ["Zen Courtyard Integration", "Floating Tea Room", "Smart Paper Screen Automation"]
  },
  {
    id: "04",
    title: "Parchment Terrace",
    location: "Paris, France",
    scale: "5,800 SQFT",
    year: "2022",
    category: "Vertical Garden Villa",
    description: "An urban ecosystem integrated into a 17th-century limestone facade.",
    status: "COMPLETE",
    image: "/images/4.png",
    concept: "A vertical dialogue between stone and flora. The facade acts as a living skin, breathing with the seasons and providing natural insulation for the interior spaces.",
    materials: ["Parisian Limestone", "Living Moss Walls", "Zinc Roofing", "White Oak"],
    features: ["Hydroponic Balcony System", "Rainwater Filtration", "Solar Glass Shingles"]
  }
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const ctx = gsap.context(() => {
      // Entrance for the section header
      gsap.fromTo(".projects-header",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
      );

      // Staggered reveal for project cards
      gsap.fromTo(".project-card",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power4.out", scrollTrigger: { trigger: sectionRef.current, start: "top 60%" } }
      );
    });

    return () => ctx.revert();
  }, []);

  // Modal Animation Logic
  useEffect(() => {
    if (selectedProject && modalRef.current) {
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
  }, [selectedProject]);

  const closeModal = () => {
    if (!modalRef.current) return;
    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => setSelectedProject(null)
    });
  };

  const modalJSX = selectedProject && (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-8 md:p-20 overflow-hidden"
    >
      {/* Modal Backdrop */}
      <div className="absolute inset-0 bg-[#0A0A0A]/90" onClick={closeModal} />

      <div className="modal-content relative w-full h-full max-w-7xl bg-[#111] border border-[#A67C52]/30 shadow-2xl flex flex-col md:flex-row overflow-hidden opacity-0">
        {/* Image Section */}
        <div className="relative w-full md:w-3/5 h-1/2 md:h-full overflow-hidden border-b md:border-b-0 md:border-r border-[#A67C52]/20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${selectedProject.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

          <div className="absolute bottom-8 left-8">
            <span className="modal-text opacity-0 mono text-[10px] text-[#A67C52] tracking-[0.4em] uppercase mb-2 block">Case Study // {selectedProject.id}</span>
            <h2 className="modal-text opacity-0 font-fulco serif italic text-[4vw] text-[#F4F1EA] leading-tight">
              {selectedProject.title}
            </h2>
          </div>

        </div>

        {/* Info Section */}
        <div
          className="flex-1 p-8 md:p-12 flex flex-col bg-[#0F0F0F] overflow-y-auto custom-scrollbar"
          data-lenis-prevent
        >
          <div className="flex justify-between items-start mb-12">
            <div className="modal-text opacity-0">
              <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em]">Typology</span>
              <p className="mono text-xs text-[#F4F1EA]/80 mt-1">{selectedProject.category}</p>
            </div>
            <button
              onClick={closeModal}
              className="group relative w-10 h-10 border border-[#A67C52]/30 flex items-center justify-center hover:bg-[#A67C52]/10 transition-colors duration-300"
            >
              <div className="w-4 h-[1px] bg-[#F4F1EA] rotate-45 absolute" />
              <div className="w-4 h-[1px] bg-[#F4F1EA] -rotate-45 absolute" />
            </button>
          </div>

          <div className="space-y-12 flex-1">
            {/* Abstract / Description */}
            <div className="modal-text opacity-0">
              <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block mb-4 italic">Architectural Concept</span>
              <p className="text-sm md:text-base text-[#F4F1EA]/80 leading-relaxed font-light font-sans max-w-2xl">
                {selectedProject.concept}
              </p>
            </div>

            {/* Technical Grid */}
            <div className="modal-text opacity-0 grid grid-cols-2 gap-8 border-y border-[#A67C52]/10 py-8">
              <div>
                <span className="mono text-[8px] text-[#A67C52]/60 uppercase">Latitude / Longitude</span>
                <p className="mono text-[10px] text-[#F4F1EA]/80 mt-1">{selectedProject.location}</p>
              </div>
              <div>
                <span className="mono text-[8px] text-[#A67C52]/60 uppercase">Surface Area</span>
                <p className="mono text-[10px] text-[#F4F1EA]/80 mt-1">{selectedProject.scale}</p>
              </div>
              <div>
                <span className="mono text-[8px] text-[#A67C52]/60 uppercase">Completion</span>
                <p className="mono text-[10px] text-[#F4F1EA]/80 mt-1">{selectedProject.year}</p>
              </div>
              <div>
                <span className="mono text-[8px] text-[#A67C52]/60 uppercase">Status Code</span>
                <p className="mono text-[10px] text-[#F4F1EA]/80 mt-1">{selectedProject.status}</p>
              </div>
            </div>

            {/* Materials & Features */}
            <div className="grid grid-cols-2 gap-12">
              <div className="modal-text opacity-0">
                <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block mb-4">Material Palette</span>
                <ul className="space-y-2">
                  {selectedProject.materials?.map((mat, i) => (
                    <li key={i} className="mono text-[10px] text-[#F4F1EA]/60 flex items-center gap-3">
                      <span className="w-1 h-1 bg-[#A67C52]/40 rounded-full" />
                      {mat}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="modal-text opacity-0">
                <span className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.2em] block mb-4">Key Features</span>
                <ul className="space-y-2">
                  {selectedProject.features?.map((feat, i) => (
                    <li key={i} className="mono text-[10px] text-[#F4F1EA]/60 flex items-center gap-3">
                      <span className="w-1 h-px bg-[#A67C52]/40" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="modal-text opacity-0 mt-12 pt-8 border-t border-[#A67C52]/10 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-1 h-1 bg-[#A67C52]" />
              <div className="w-1 h-1 bg-[#A67C52]/40" />
              <div className="w-1 h-1 bg-[#A67C52]/20" />
            </div>
            <button className="mono text-[10px] text-[#A67C52] uppercase tracking-[0.4em] hover:text-[#F4F1EA] transition-colors">
              Request Full Dossier →
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] font-sans">

      {/* 1. SECTION BACKGROUND & ATMOSPHERE */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: `linear-gradient(#A67C52 1px, transparent 1px), linear-gradient(90deg, #A67C52 1px, transparent 1px)`, backgroundSize: '80px 80px' }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-[#0A0A0A] via-transparent to-[#A67C52]/5" />


      {/* 2. CONTENT CONTAINER */}
      <div className="relative z-10 h-full flex flex-col">
      {/* 2. HEADER */}
      <div className="relative z-30 px-8 md:px-16 pt-8 md:pt-12 pb-4 md:pb-6 service-header">
        <div className="flex items-center gap-4 mb-2 md:mb-4">
          <span className="mono text-[8px] md:text-[10px] text-[#A67C52] tracking-[0.6em] uppercase">Archive / Vol. 04</span>
          <div className="h-px w-8 md:w-12 bg-[#A67C52]/40" />
        </div>
        <h2 className="font-fulco serif italic text-[12vw] md:text-[5vw] text-[#F4F1EA] leading-none mb-2">Chronicles</h2>
      </div>

      {/* 3. PROJECT GRID */}
      <div className="relative z-10 w-full flex-1 flex items-start justify-center px-8 md:px-16 overflow-y-auto md:overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-7xl py-12 md:py-0">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="project-card group relative h-[50vh] md:h-[65vh] border border-[#A67C52]/15 bg-[#0F0F0F] flex flex-col transition-all duration-700 hover:border-[#A67C52]/50 overflow-hidden cursor-pointer"
              onMouseEnter={() => setActiveProject(idx)}
              onClick={() => setSelectedProject(project)}
            >
              {/* TOP: IMAGE SECTION */}
              <div className="relative w-full h-[55%] md:h-[65%] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80" />

                {/* HUD Overlay */}
                <div className="absolute top-4 left-4 flex flex-col">
                  <span className="mono text-[8px] text-[#A67C52] tracking-[0.4em] uppercase mb-1">Index_0{idx + 1}</span>
                  <div className="h-[1px] w-4 bg-[#A67C52]/40" />
                </div>

                <div className="absolute bottom-4 right-4 bg-[#0A0A0A]/60 backdrop-blur-md border border-[#A67C52]/20 px-3 py-1">
                  <span className="mono text-[7px] text-[#A67C52] uppercase tracking-widest">{project.status}</span>
                </div>
              </div>

              {/* BOTTOM: INFO SECTION */}
              <div className="relative flex-1 p-4 md:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-[1px] w-3 bg-[#A67C52]/60" />
                    <p className="mono text-[8px] text-[#A67C52] uppercase tracking-[0.3em]">{project.category}</p>
                  </div>
                  <h3 className="font-fulco serif text-2xl md:text-[1.8rem] leading-tight text-[#F4F1EA] mb-4 transition-colors duration-500 group-hover:text-[#A67C52]">
                    {project.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end border-t border-[#A67C52]/10 pt-4">
                    <div className="flex flex-col">
                      <span className="mono text-[7px] text-[#A67C52]/40 uppercase mb-1">Location</span>
                      <span className="mono text-[9px] text-[#F4F1EA]/60 uppercase tracking-tighter">{project.location}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="mono text-[7px] text-[#A67C52]/40 uppercase mb-1">Scale</span>
                      <span className="mono text-[9px] text-[#F4F1EA]/60">{project.scale}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Decorative Accents */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#A67C52]/0 group-hover:border-[#A67C52]/30 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#A67C52]/0 group-hover:border-[#A67C52]/30 transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* 5. SIDE DECORATION */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 rotate-90 z-20">
        <div className="flex items-center gap-6">
          <div className="h-px w-24 bg-gradient-to-r from-[#A67C52]/20 to-transparent" />
        </div>
      </div>

      {/* 6. PROJECT DETAIL MODAL (PORTALED) */}
      {isMounted && selectedProject && createPortal(modalJSX, document.body)}

    </section>
  );
}
