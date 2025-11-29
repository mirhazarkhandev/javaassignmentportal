import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { assignmentsData } from '../constants';
import { Assignment } from '../types';

interface GalleryProps {
  onBack: () => void;
  onSelect: (e: React.MouseEvent, assignment: Assignment) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onBack, onSelect }) => {
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-transparent">
      <div className="min-h-screen w-full px-6 md:px-16 lg:px-24 py-12 md:py-20 relative flex flex-col z-10">
        <button 
          onClick={onBack} 
          className="absolute top-6 left-6 md:top-10 md:left-10 p-3 bg-black/10 hover:bg-black hover:text-[#FFD600] rounded-full text-black transition-all duration-300 z-50 stagger-item backdrop-blur-sm"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="max-w-7xl w-full mx-auto mt-12 md:mt-16">
          <h1 className="perspective-right text-[12vw] md:text-[10rem] leading-[0.85] font-black tracking-tighter text-[#1a1a1a] uppercase mb-4 stagger-item delay-100 mix-blend-multiply relative select-none">
            ASSIGNMENTS
          </h1>
          <p className="text-[#333] text-lg md:text-xl font-light mb-12 stagger-item delay-200 max-w-2xl ml-1 relative">
            Select a module below. Hover to expand the details.
          </p>

          {/* FLEX GALLERY LAYOUT */}
          <div className="gallery-container stagger-item delay-300">
            {assignmentsData.map((assignment, index) => (
              <div 
                key={assignment.id}
                onMouseEnter={() => setHoveredCardIndex(index)}
                onMouseLeave={() => setHoveredCardIndex(null)}
                onClick={(e) => onSelect(e, assignment)}
                className={`gallery-card ${hoveredCardIndex === null || hoveredCardIndex === index ? 'is-active' : ''} ${hoveredCardIndex === index ? 'is-expanded' : ''}`}
              >
                <div className="gallery-card-inner bg-zinc-900/90 border border-zinc-800">
                  <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center relative z-10">
                    <div className="mb-4 transform transition-transform duration-500 hover:scale-110 text-[#FFD600]">
                      {assignment.icon}
                    </div>
                    
                    {/* Rotated text when collapsed, normal when expanded */}
                    <h3 className={`text-xl font-bold text-white transition-all duration-300 ${
                      hoveredCardIndex === index 
                        ? 'opacity-100' 
                        : 'opacity-0 md:opacity-100 md:rotate-90 md:whitespace-nowrap md:origin-center md:absolute md:bottom-20'
                    }`}>
                      {assignment.title}
                    </h3>
                    
                    {/* Revealed content on hover */}
                    <div className={`transition-all duration-500 ${
                      hoveredCardIndex === index 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-10 absolute'
                    }`}>
                      <p className="text-gray-400 text-sm mt-4 font-mono">{assignment.subtitle}</p>
                      <span className="inline-block mt-6 text-[#FFD600] text-xs font-bold tracking-widest border-b border-[#FFD600] uppercase">Start Lab</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FFD600]/5 pointer-events-none"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;