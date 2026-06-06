'use client';

import React from 'react';
import { sections } from '@/data/sections';
import { useScrollControl } from '@/hooks/useScrollControl';
import { useBleedTransition } from '@/hooks/useBleedTransition';
import DiamondNav from '@/components/DiamondNav';
import ContentLayer from '@/components/ContentLayer';
import ScrollHint from '@/components/ScrollHint';

export default function BleedExperience() {
  const { activeIndex, navigateTo, hasScrolled } = useScrollControl(sections.length);
  const { mountRef, loadingProgress } = useBleedTransition(activeIndex);

  const isLoading = loadingProgress < 100;

  return (
    <div className="relative w-full h-[100dvh] bg-[#060504] overflow-hidden">
      
      {/* Preloader */}
      <div 
        className={`fixed inset-0 z-50 bg-[#060504] flex flex-col items-center justify-center transition-opacity duration-1000 pointer-events-none ${isLoading ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="w-[1px] h-[100px] bg-white/20 relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 w-full bg-white transition-all duration-300" 
            style={{ height: `${loadingProgress}%` }}
          />
        </div>
        <div className="mt-4 font-mulish text-[10px] tracking-[0.2em] text-[#efeeed]/50 uppercase">
          Loading {Math.round(loadingProgress)}%
        </div>
      </div>

      {/* WebGL Canvas */}
      <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" />

      {/* HTML Content Overlay */}
      <ContentLayer activeIndex={activeIndex} />

      {/* Navigation & Hints */}
      <DiamondNav 
        sections={sections} 
        activeIndex={activeIndex} 
        onNavigate={navigateTo} 
      />
      <ScrollHint 
        activeIndex={activeIndex} 
        total={sections.length} 
        hasScrolled={hasScrolled} 
      />
    </div>
  );
}
