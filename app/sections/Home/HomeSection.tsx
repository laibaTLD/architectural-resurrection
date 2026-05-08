"use client";

import { useEffect, useRef, Suspense, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF, Stage, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

// --- 3D APARTMENT MODEL COMPONENT ---
function ArchitecturalStructure({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const targetY = useRef(0);
  const lastProgress = useRef(0);
  // Using a fallback if the model is missing or loading
  const { scene } = useGLTF("/models/scene.gltf");

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle rotation based on time
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;

      // Reset position when returning to home section (scrollProgress near 0)
      if (scrollProgress < 0.01 && lastProgress.current > 0.1) {
        groupRef.current.position.y = 0;
        targetY.current = 0;
      }

      // Only apply parallax when actively scrolling away from home
      if (scrollProgress > 0.01) {
        targetY.current = -scrollProgress * 15;
      } else {
        targetY.current = 0;
      }

      // Smooth interpolation for the scroll movement
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY.current,
        0.05
      );

      lastProgress.current = scrollProgress;
    }
  });

  return (
    <Stage environment="city" intensity={0.5} adjustCamera={false} shadows={false}>
      <PresentationControls
        global={false} // Only interact when hovering the canvas to prevent scroll interference
        snap={false}
        rotation={[0, 0.5, 0]}
        polar={[-Math.PI / 6, Math.PI / 6]}
        azimuth={[-Math.PI / 6, Math.PI / 6]}
      >
        <primitive 
          ref={groupRef} 
          object={scene} 
          scale={1.1} 
          position={[0, 0, 0]} 
          visible={true}
        />
      </PresentationControls>
    </Stage>
  );
}

// --- FALLBACK WIREFRAME ---
function FallbackWireframe() {
  const meshRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });
  return (
    <group ref={meshRef}>
      <mesh>
        <boxGeometry args={[6, 4, 6]} />
        <meshBasicMaterial color="#A67C52" wireframe transparent opacity={0.1} />
      </mesh>
      <mesh scale={0.9}>
        <boxGeometry args={[6, 4, 6]} />
        <meshBasicMaterial color="#F4F1EA" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  );
}

// --- HUD ELEMENT ---
const HUDLine = ({ label, value, index }: { label: string; value: string; index: number }) => (
  <div className={`hud-item opacity-0 flex flex-col items-start gap-1 mb-6 border-l border-[#A67C52]/20 pl-4`} style={{ transitionDelay: `${index * 100}ms` }}>
    <span className="mono text-[8px] uppercase tracking-[0.3em] text-[#A67C52]/60">{label}</span>
    <span className="mono text-[10px] text-[#F4F1EA]/80 font-light tracking-widest uppercase">{value}</span>
  </div>
);

export default function HomeSection({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const mainRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const ctx = gsap.context(() => {
      // Intro animations
      gsap.fromTo(".reveal-item",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, stagger: 0.1, ease: "power4.out", delay: 0.5 }
      );

      gsap.fromTo(".hud-item",
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 1.2 }
      );

      gsap.fromTo(".cta-container",
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1.2, ease: "expo.out", delay: 1.8 }
      );

      // Floating animation for the background glow
      gsap.to(".bg-glow", {
        x: "random(-40, 40)",
        y: "random(-40, 40)",
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={mainRef} className="relative w-full h-screen overflow-hidden bg-[#0A0A0A] selection:bg-[#A67C52] selection:text-white">

      {/* 1. CINEMATIC BACKGROUND */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 opacity-[0.04] z-[1]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />

        {/* Dynamic Atmospheric Glows */}
        <div className="bg-glow absolute top-1/4 -left-1/4 w-[90%] h-[90%] bg-[#A67C52]/10 rounded-full blur-[180px]" />
        <div className="bg-glow absolute -bottom-1/4 -right-1/4 w-[90%] h-[90%] bg-[#F4F1EA]/5 rounded-full blur-[180px]" />

        {/* Architectural Grid with Mouse & Scroll Parallax */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(#A67C52 1px, transparent 1px), linear-gradient(90deg, #A67C52 1px, transparent 1px)`,
            backgroundSize: '120px 120px',
            transform: `translate(${mousePos.x * 0.15 - scrollProgress * 300}px, ${mousePos.y * 0.15}px)`
          }}
        />

        {/* Scanline Effect */}
        <div className="absolute inset-0 z-[2] pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%]" />
      </div>

      {/* 2. MAIN INTERFACE */}
      <div className="relative z-10 w-full h-full flex flex-col lg:flex-row items-center">

        {/* LEFT: CONTENT STRATUM */}
        <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 py-12 lg:py-0">
          <div ref={headlineRef}>
            <div className="reveal-item flex items-center gap-4 mb-8">
              <span className="mono text-[9px] text-[#A67C52] tracking-[0.6em] uppercase">Project / Ref: 01-A</span>
              <div className="h-[1px] w-16 bg-gradient-to-r from-[#A67C52] to-transparent" />
            </div>

            <h1 className="flex flex-col text-[6vw] sm:text-[7vw] lg:text-[8vw] leading-[0.8] mb-8 sm:mb-12">
              <span className="reveal-item font-fulco serif italic font-light text-[#F4F1EA]">Architectural</span>
              <span className="reveal-item font-helvetica metallic-text font-bold uppercase tracking-tighter pl-[2vw] sm:pl-[3vw] drop-shadow-2xl">Resurrection</span>
            </h1>

            <div className="reveal-item max-w-md mb-8 sm:mb-12 relative">
              <div className="absolute -left-4 sm:-left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#A67C52]/60 via-[#A67C52]/20 to-transparent" />
              <p className="text-[#F4F1EA]/60 font-light text-[13px] sm:text-[15px] leading-relaxed">
                Breathing new life into forgotten structures. We synthesize historical heritage with avant-garde engineering to redefine modern luxury living.
              </p>
            </div>

            <div className="reveal-item flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
              <div className="cta-container overflow-hidden">
                <button className="group relative px-8 sm:px-10 py-4 sm:py-5 bg-transparent border border-[#A67C52]/40 hover:border-[#A67C52] transition-all duration-500 overflow-hidden">
                  <div className="absolute inset-0 bg-[#A67C52] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <span className="relative mono text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#F4F1EA] group-hover:text-[#0A0A0A] font-medium">Initialize Exploration</span>
                </button>
              </div>

              <div className="flex flex-col border-r border-[#A67C52]/20 pr-4 sm:pr-8">
                <span className="mono text-[7px] sm:text-[8px] text-[#A67C52] uppercase mb-1 tracking-widest">Global Status</span>
                <span className="mono text-[10px] sm:text-[11px] text-[#F4F1EA]/50">ACTIVE_RECON</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: VIRTUAL SPATIAL RECONSTRUCTION */}
        <div className="w-full lg:w-1/2 h-full relative group min-h-[400px] sm:min-h-[500px]">
          {/* HUD & Metadata Overlays */}
          <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 sm:p-8 lg:p-12">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="flex flex-col">
                <HUDLine label="Coordinates" value="40.7128° N" index={1} />
              </div>
              <div className="flex flex-col items-end">
                <div className="hud-item opacity-0 w-20 h-20 sm:w-28 sm:h-28 border border-[#A67C52]/20 backdrop-blur-sm bg-white/5 relative flex items-center justify-center mb-4 sm:mb-6">
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-l border-t border-[#A67C52]" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-r border-b border-[#A67C52]" />
                  <div className="flex flex-col items-center">
                    <span className="mono text-[8px] sm:text-[10px] text-[#A67C52] font-bold">LIVE</span>
                    <span className="mono text-[6px] sm:text-[8px] text-[#F4F1EA]/40 mt-1 tracking-widest">FEED.01</span>
                  </div>
                </div>
                <HUDLine label="Render Engine" value="Voxel_Core v4" index={3} />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
              <div className="hud-item opacity-0 flex items-center gap-3 sm:gap-5">
                <div className="flex flex-col">
                </div>
              </div>
              <div className="hud-item opacity-0 flex flex-col items-end">
                <span className="mono text-[7px] sm:text-[8px] text-[#A67C52]/50 mb-1 tracking-widest uppercase">System Fidelity</span>
                <span className="mono text-[12px] sm:text-[14px] text-[#F4F1EA] font-light">99.98%</span>
              </div>
            </div>
          </div>

          {/* 3D CANVAS WITH MOUSE INTERACTION */}
          <div className="w-full h-full cursor-crosshair transition-transform duration-1000 ease-out"
            style={{ transform: `translate(${mousePos.x * -0.2}px, ${mousePos.y * -0.2}px)` }}>
            <Canvas 
              key="home-canvas"
              camera={{ position: [0, 0, 20], fov: 45 }} 
              gl={{ antialias: true, preserveDrawingBuffer: true }}
            >
              <ambientLight intensity={0.2} />
              <pointLight position={[10, 15, 10]} intensity={0.8} color="#F4F1EA" />
              <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={0.5} />
              <Suspense fallback={<FallbackWireframe />}>
                <ArchitecturalStructure scrollProgress={scrollProgress} />
              </Suspense>
              <Environment preset="night" />
            </Canvas>
          </div>

          {/* Aesthetic Frame Brackets */}
          <div className="absolute top-6 left-6 sm:top-10 sm:left-10 w-8 h-8 sm:w-12 sm:h-12 border-l border-t border-[#A67C52]/30 z-10" />
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 w-8 h-8 sm:w-12 sm:h-12 border-r border-b border-[#A67C52]/30 z-10" />
        </div>
      </div>

      {/* 3. SIDEBAR NAVIGATION HINT */}
      <div className="absolute top-0 right-6 sm:right-10 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#A67C52]/10 to-transparent z-10 hidden lg:block" />
      <div className="absolute top-1/2 right-2 sm:right-4 -translate-y-1/2 rotate-90 z-20 hidden lg:block">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-[#A67C52]/30 to-transparent" />
        </div>
      </div>

    </section>
  );
}

useGLTF.preload("/models/scene.gltf");