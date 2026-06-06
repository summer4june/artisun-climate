'use client';

import React from 'react';
import { SectionData } from '@/data/sections';

interface DiamondNavProps {
  sections: SectionData[];
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export default function DiamondNav({ sections, activeIndex, onNavigate }: DiamondNavProps) {
  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center pointer-events-none">
      {sections.map((section, idx) => {
        const isActive = idx === activeIndex;
        return (
          <React.Fragment key={section.id}>
            <div 
              className="relative flex items-center justify-center cursor-pointer pointer-events-auto group"
              onClick={() => onNavigate(idx)}
            >
              <div 
                className={`w-[10px] h-[10px] border rotate-45 transition-all duration-300 ${
                  isActive 
                    ? 'bg-white border-white shadow-[0_0_10px_rgba(255,255,255,0.8)]' 
                    : 'bg-transparent border-white/50 group-hover:border-white/80'
                }`}
              />
              <div 
                className={`absolute left-6 font-mulish font-light text-[0.65rem] tracking-[0.2em] whitespace-nowrap transition-all duration-300 uppercase ${
                  isActive ? 'opacity-100 translate-x-0 text-[#b8a88a]' : 'opacity-0 -translate-x-2'
                }`}
              >
                {section.badge}
              </div>
            </div>
            
            {idx < sections.length - 1 && (
              <div className="w-[1px] h-[2rem] bg-white/20 my-2" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
