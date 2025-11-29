import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Assignment } from '../types';

interface DetailViewProps {
  assignment: Assignment;
  onBack: () => void;
  onStart: () => void;
  isTransitionComplete: boolean;
}

const DetailView: React.FC<DetailViewProps> = ({ assignment, onBack, onStart, isTransitionComplete }) => {
  const bgColor = isTransitionComplete ? '#050505' : 'transparent';

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto transition-colors duration-500" style={{ backgroundColor: bgColor }}>
      <div className="min-h-screen w-full px-6 md:px-16 lg:px-24 py-12 md:py-20 relative flex flex-col">
        <button 
          onClick={onBack} 
          className="absolute top-6 left-6 md:top-10 md:left-10 p-3 bg-white/10 hover:bg-[#FFD600] hover:text-black rounded-full text-[#FFD600] transition-all duration-300 z-50 animate-in"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="max-w-7xl w-full mx-auto mt-12 md:mt-16 text-[#E6DEC7]">
          <h1 className="text-[10vw] md:text-[8rem] leading-[0.9] font-black tracking-tighter text-[#FFD600] uppercase mb-8 animate-in delay-100">
            {assignment.title}
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-400 mb-16 max-w-3xl animate-in delay-200 border-l-4 border-[#FFD600] pl-6">
            {assignment.description}
          </p>
          
          {/* Mind Map Visualization */}
          <div className="flex flex-col items-center w-full animate-in delay-300 mb-20">
            <div className="text-xs font-mono text-gray-500 mb-8 tracking-[0.5em] uppercase">Structure Breakdown</div>
            
            {/* Root Node */}
            <div className="flex flex-col items-center">
              <div className="mind-map-node root">
                {assignment.mindMap.find(n => n.type === 'root')?.label}
              </div>
              <div className="connector-v h-12"></div>
            </div>

            {/* Steps Row */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 relative">
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-[#FFD600] opacity-30"></div>
              
              {assignment.mindMap.filter(n => n.type === 'step').map((node) => (
                <div key={node.id} className="flex flex-col items-center pt-8 relative group">
                  <div className="absolute top-0 h-8 w-[1px] bg-[#FFD600] opacity-30"></div>
                  <div className="mind-map-node bg-[#050505] z-10 group-hover:scale-105">{node.label}</div>
                  
                  {/* Substeps */}
                  {assignment.mindMap.some(child => child.parent === node.id) && (
                    <div className="flex flex-col items-center mt-4">
                      <div className="connector-v h-6"></div>
                      <div className="flex flex-col gap-3">
                        {assignment.mindMap.filter(child => child.parent === node.id).map(sub => (
                          <div key={sub.id} className="text-sm font-mono text-gray-400 border border-gray-800 px-3 py-1 rounded-lg hover:border-[#FFD600]/50 transition-colors">
                            {sub.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-center animate-in delay-500">
            <button 
              onClick={onStart} 
              className="px-8 py-4 bg-[#FFD600] text-black font-bold rounded-full hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(255,214,0,0.4)]"
            >
              Start Assignment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;