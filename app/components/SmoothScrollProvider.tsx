'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const isMobile = window.innerWidth < 1024; // lg breakpoint
    
    lenisRef.current = new Lenis({
      duration: isMobile ? 0.8 : 1.2, 
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: isMobile ? 0.8 : 1, 
      touchMultiplier: isMobile ? 1.5 : 2, 
    })

    // Sync Lenis with ScrollTrigger
    lenisRef.current.on('scroll', () => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        ScrollTrigger.update();
      });
    });

    const updateGSAP = (time: number) => {
      lenisRef.current?.raf(time * 1000);
    };

    import('gsap').then(({ gsap }) => {
      gsap.ticker.add(updateGSAP);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      import('gsap').then(({ gsap }) => {
        gsap.ticker.remove(updateGSAP);
      });
      lenisRef.current?.destroy();
    }
  }, [])

  return <>{children}</>
}
