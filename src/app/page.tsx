'use client'

import { SplineScene } from "@/components/ui/splite";
import { Logos3Demo } from "@/components/ui/logos3-demo";
import { useEffect } from "react";

export default function Home() {

  // Keyboard shortcut listener exactly as requested in original logic
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (activeEl?.tagName === 'INPUT' || activeEl?.tagName === 'TEXTAREA') return;

      if (e.key.toLowerCase() === 'a') {
        const kbd = document.getElementById('shortcut-key');
        if (kbd) {
          kbd.style.backgroundColor = '#333';
          kbd.style.boxShadow = '0 0px 0 #111';
          kbd.style.transform = 'translateY(2px)';
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'a') {
        const kbd = document.getElementById('shortcut-key');
        if (kbd) {
          kbd.style.backgroundColor = '#1a1a1a';
          kbd.style.boxShadow = '0 2px 0 #111';
          kbd.style.transform = 'none';
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col">
      {/* Navigation */}
      <nav className="flex w-full justify-between items-center px-8 md:px-16 py-6 z-20">
        <div className="text-xl font-bold tracking-tight text-white/90 drop-shadow-md">Vansh Automates</div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-sm font-semibold bg-white text-black px-4 py-2 rounded-md hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
            Contact us
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-between px-8 md:px-16 w-full max-w-[1400px] mx-auto z-10 gap-x-12">

        {/* Left Column (Text) */}
        <div className="flex-1 max-w-[650px] pt-10 pb-20 md:py-0 w-full mb-10 md:mb-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 w-fit mb-6">
            <span className="text-xs font-semibold text-orange-500 tracking-wide">Currently in private beta</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-neutral-50 tracking-tight leading-[1.05] mb-6">
            The new AI<br />automation agency<br />for modern brands
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 max-w-[85%] mb-10 leading-relaxed font-normal">
            Build, test, and deploy AI-driven solutions at scale. Vansh Automates provides the best developer experience helping you automate workflows instead of manual tasks.
          </p>

          <div className="flex items-center gap-3 text-neutral-400 text-sm font-medium w-fit">
            <span>Press</span>
            <kbd id="shortcut-key" className="bg-[#1a1a1a] border border-[#333] rounded px-2 py-0.5 text-white font-sans text-xs shadow-[0_2px_0_#111] transition-all duration-100">A</kbd>
            <span>to request access</span>
          </div>
        </div>

        {/* Right Column (Spline 3D Scene) */}
        <div className="flex-1 w-full relative h-[450px] md:h-[600px] flex items-center justify-center pointer-events-auto">
          {/* Faint background glow for depth behind the robot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] -z-10" />

          {/* Spline Container */}
          <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
            <SplineScene
              scene="https://prod.spline.design/gi0VPyrxq46eRCSg/scene.splinecode"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Auto-Scroll Logos Carousel */}
      <div className="w-full relative z-10 pointer-events-auto">
        <Logos3Demo />
      </div>

      {/* Footer */}
      <footer className="px-8 md:px-16 py-8 flex w-full flex-col md:flex-row justify-between items-end md:items-center gap-6 mt-auto z-20">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path></svg>
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 14.002-7.496 14.002-13.986 0-.209 0-.42-.015-.63.962-.689 1.8-1.56 2.46-2.548z"></path></svg>
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
            </a>
          </div>
          <div className="text-xs text-neutral-500 font-medium tracking-wide">
            Dubai, UAE
          </div>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-neutral-400 hover:text-white font-medium transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-neutral-400 hover:text-white font-medium transition-colors">Terms of Use</a>
        </div>
      </footer>
    </main>
  )
}
