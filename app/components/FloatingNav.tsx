"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'service', label: 'Service' },
  { id: 'projects', label: 'Projects' },
  { id: 'cta', label: 'CTA' },
  { id: 'contact', label: 'Contact' }
];

export default function FloatingNav() {
  const navRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (!blobRef.current || !navRef.current) return;

    // Animate blob to active section
    const updateBlobPosition = (sectionId: string) => {
      const activeLink = navRef.current?.querySelector(`[data-section="${sectionId}"]`) as HTMLElement;
      if (activeLink && blobRef.current && navRef.current) {
        const rect = activeLink.getBoundingClientRect();
        const navRect = navRef.current.getBoundingClientRect();

        gsap.to(blobRef.current, {
          x: rect.left - navRect.left,
          width: rect.width,
          duration: 0.6,
          ease: "power4.out"
        });
      }
    };

    updateBlobPosition(activeSection);

    // Handle scroll-based active section detection for horizontal scroll
    const handleScroll = () => {
      const sectionsWrapper = document.querySelector('[data-horizontal-wrapper]');
      if (!sectionsWrapper) return;

      const sections = document.querySelectorAll('[data-nav-section]');
      const maxScroll = document.body.scrollHeight - window.innerHeight;

      if (maxScroll <= 0) return;

      const scrollProgress = window.scrollY / maxScroll;

      // Calculate which section is visible based on scroll progress
      // We add a small offset to make it feel more responsive when crossing thresholds
      const sectionIndex = Math.round(scrollProgress * (sections.length - 1));
      const currentSection = sections[sectionIndex];

      if (currentSection) {
        const sectionId = currentSection.getAttribute('data-nav-section');
        if (sectionId && sectionId !== activeSection) {
          const item = navItems.find(n => n.id === sectionId);
          if (item) {
            setActiveSection(sectionId);
            updateBlobPosition(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeSection]);

  const handleNavClick = (sectionId: string) => {
    const sections = document.querySelectorAll('[data-nav-section]');
    const sectionIndex = Array.from(sections).findIndex(section =>
      section.getAttribute('data-nav-section') === sectionId
    );

    if (sectionIndex !== -1) {
      const totalSections = sections.length;
      const targetProgress = sectionIndex / (totalSections - 1);
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const targetScroll = targetProgress * maxScroll;

      // Use GSAP ScrollTo for perfect synchronization with ScrollTrigger
      gsap.to(window, {
        scrollTo: targetScroll,
        duration: 1.5,
        ease: "power4.inOut",
        overwrite: true
      });
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="relative">
        {/* Capsule Container */}
        <div
          ref={navRef}
          className="bg-[#0A0A0A]/40 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center space-x-8 relative shadow-2xl"
        >
          {/* Sliding Blob */}
          <div
            ref={blobRef}
            className="absolute top-1.5 bottom-1.5 bg-[#A67C52] rounded-full shadow-[0_0_20px_rgba(166,124,82,0.3)]"
            style={{
              left: 0,
              width: '60px',
              transition: 'none'
            }}
          />

          {/* Navigation Links */}
          {navItems.map((item) => (
            <button
              key={item.id}
              data-section={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative z-10 text-[10px] mono uppercase tracking-[0.2em] transition-colors duration-500 px-2 py-1 ${activeSection === item.id
                ? 'text-white font-bold'
                : 'text-white/40 hover:text-white/80'
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
