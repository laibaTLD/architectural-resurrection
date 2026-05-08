"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

import HomeSection from "./sections/Home/HomeSection";
import AboutSection from "./sections/About/AboutSection";
import ProjectsSection from "./sections/Projects/ProjectsSection";
import ServiceSection from "./sections/Service/ServiceSection";
import CtaSection from "./sections/cta/cta";
import ContactSection from "./sections/Contact/ContactSection";
import FloatingNav from "./components/FloatingNav";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsWrapperRef = useRef<HTMLDivElement>(null);
  // Track scroll progress for 3D animations
  const [progress, setProgress] = useState(0);
  // Track if we're on mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !sectionsWrapperRef.current) return;

    const sections = Array.from(sectionsWrapperRef.current.children);
    const totalSections = sections.length;

    // Use a small delay to ensure dimensions are calculated correctly
    const ctx = gsap.context(() => {
      let scrollTrigger: ScrollTrigger;
      
      if (isMobile) {
        // Mobile: Vertical scroll with progress tracking
        scrollTrigger = ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onUpdate: (self) => {
            // Calculate progress based on which section is in view
            const sectionHeight = window.innerHeight;
            const scrollValue = Number(self.scroll);
            const currentSection = Math.floor(scrollValue / sectionHeight);
            const sectionProgress = (scrollValue % sectionHeight) / sectionHeight;
            const totalProgress = (currentSection + sectionProgress) / totalSections;
            setProgress(Math.min(totalProgress, 1));
          },
        });
      } else {
        // Desktop: Horizontal scroll
        const scrollTween = gsap.to(sectionsWrapperRef.current, {
          x: () => -(sectionsWrapperRef.current!.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${sectionsWrapperRef.current!.scrollWidth - window.innerWidth}`,
            onUpdate: (self) => {
              setProgress(self.progress);
            },
          }
        });
        scrollTrigger = scrollTween.scrollTrigger!;
      }
    });

    // Refresh ScrollTrigger after a short delay to account for dynamic content
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert();
      clearTimeout(refreshTimer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isMobile]);

  return (
    <div className="relative bg-[#0A0A0A] overflow-hidden">
      {/* Visual Frame Border */}
      <div className="fixed inset-0 border-[1px] border-white/10 rounded-[0.5rem] md:rounded-[1rem] pointer-events-none z-40 m-2 md:m-4" />

      <div ref={containerRef} className={`relative ${isMobile ? 'min-h-screen' : 'w-screen h-screen'} ${isMobile ? '' : 'overflow-hidden'}`}>
        <div
          ref={sectionsWrapperRef}
          className={`${isMobile ? 'flex flex-col' : 'flex h-full w-max'} items-stretch`}
          data-horizontal-wrapper={!isMobile}
        >
          {/* HomeSection now receives scroll progress for the 3D model */}
          <div data-nav-section="home" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <HomeSection scrollProgress={progress} />
          </div>
          <div data-nav-section="about" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <AboutSection />
          </div>
          <div data-nav-section="service" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <ServiceSection />
          </div>
          <div data-nav-section="projects" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <ProjectsSection />
          </div>

          <div data-nav-section="cta" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <CtaSection />
          </div>
          <div data-nav-section="contact" className={`${isMobile ? 'min-h-screen' : 'w-screen h-screen'} flex-shrink-0 relative overflow-hidden`}>
            <ContactSection />
          </div>
        </div>
      </div>

      <FloatingNav />
    </div>
  );
}