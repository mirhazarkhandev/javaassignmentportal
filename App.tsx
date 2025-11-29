import React, { useState, useEffect, useRef } from 'react';
import { Pause } from 'lucide-react';
import JelloTitle from './components/JelloTitle';
import Gallery from './components/Gallery';
import DetailView from './components/DetailView';
import Workspace from './components/Workspace';
import BrandLogo from './components/BrandLogo';
import { Assignment } from './types';

const App = () => {
  const [mounted, setMounted] = useState(false);
  const [isExploreClicked, setIsExploreClicked] = useState(false);
  const [showAssignments, setShowAssignments] = useState(false);
  const [assignmentsTransitionComplete, setAssignmentsTransitionComplete] = useState(false);
  const [exploreOrigin, setExploreOrigin] = useState<{x: number, y: number} | null>(null);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [detailTransitionComplete, setDetailTransitionComplete] = useState(false);
  const [detailOrigin, setDetailOrigin] = useState<{x: number, y: number} | null>(null);
  const [showWorkspace, setShowWorkspace] = useState(false);

  const debounceRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleExploreClick = (e: React.MouseEvent) => {
    if (debounceRef.current) return;
    debounceRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    setExploreOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    setIsExploreClicked(true);
    
    setTimeout(() => setShowAssignments(true), 600);
    setTimeout(() => {
      setAssignmentsTransitionComplete(true);
      debounceRef.current = false;
    }, 1400);
  };

  const handleCardClick = (e: React.MouseEvent, assignment: Assignment) => {
    if (debounceRef.current) return;
    debounceRef.current = true;
    
    // We originate the detail transition from center screen for a focused feel
    setDetailOrigin({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    setSelectedAssignment(assignment);
    
    setTimeout(() => setShowDetail(true), 600);
    setTimeout(() => {
      setDetailTransitionComplete(true);
      debounceRef.current = false;
    }, 1400);
  };

  const handleStartAssignment = () => {
    if (debounceRef.current) return;
    debounceRef.current = true;
    setShowWorkspace(true);
    setTimeout(() => {
      debounceRef.current = false;
    }, 500);
  };

  const handleBackToLanding = () => {
    setShowAssignments(false);
    setAssignmentsTransitionComplete(false);
    setIsExploreClicked(false);
    setExploreOrigin(null);
  };

  const handleBackToAssignments = () => {
    setShowDetail(false);
    setDetailTransitionComplete(false);
    setDetailOrigin(null);
    setSelectedAssignment(null);
  };

  const handleCloseWorkspace = () => {
    setShowWorkspace(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFD600] font-sans overflow-hidden relative selection:bg-[#FFD600] selection:text-black">
      <style>{`
        @font-face { font-family: 'GT-Flexa'; src: url('https://assets.codepen.io/61488/GT-Flexa-VF-Trial.woff2'); font-display: block; font-style: normal italic; font-weight: 100 800; font-stretch: 10% 200%; }
        .outline-text { color: transparent; -webkit-text-stroke: 1px #333; font-family: 'Times New Roman', serif; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { opacity: 0; animation: fadeIn 1s ease-out forwards; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .perspective-left { transform: perspective(1200px) rotateY(20deg) skewY(-2deg); transform-origin: left center; display: block; }
        .perspective-right { transform: perspective(1200px) rotateY(-20deg) skewY(2deg); transform-origin: right center; display: block; }
        .ripple-wrapper { position: relative; cursor: pointer; width: 140px; height: 140px; display: flex; align-items: center; justify-content: center; }
        .loader-inner { --loader-background: linear-gradient(0deg, rgba(255, 214, 0, 0.1) 0%, rgba(255, 214, 0, 0.3) 100%); --border-color-base: rgba(255, 214, 0, 0.5); position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
        .loader-logo { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 999; display: flex; align-items: center; justify-content: center; animation: color-change 2s infinite ease-in-out; pointer-events: none; }
        .box { position: absolute; background: var(--loader-background); border-radius: 50%; border-top: 1px solid var(--border-color-base); box-shadow: rgba(0,0,0,0.3) 0 10px 10px 0; backdrop-filter: blur(5px); animation: ripple 2s infinite ease-in-out; }
        .box:nth-child(2) { width: 25%; aspect-ratio: 1/1; z-index: 99; }
        .box:nth-child(3) { inset: 30%; z-index: 98; border-color: rgba(255, 214, 0, 0.8); animation-delay: .2s; }
        .box:nth-child(4) { inset: 20%; z-index: 97; border-color: rgba(255, 214, 0, 0.6); animation-delay: .4s; }
        .box:nth-child(5) { inset: 10%; z-index: 96; border-color: rgba(255, 214, 0, 0.4); animation-delay: .6s; }
        .box:nth-child(6) { inset: 0;   z-index: 95; border-color: rgba(255, 214, 0, 0.2); animation-delay: .8s; }
        @keyframes ripple { 0% { transform: scale(1); box-shadow: rgba(0,0,0,0.3) 0 10px 10px 0; } 50% { transform: scale(1.3); box-shadow: rgba(0,0,0,0.3) 0 30px 20px 0; } 100% { transform: scale(1); box-shadow: rgba(0,0,0,0.3) 0 10px 10px 0; } }
        @keyframes color-change { 0% { opacity: 0.7; } 50% { opacity: 1; } 100% { opacity: 0.7; } }
        .page-transition-overlay { position: fixed; z-index: 40; width: 100px; height: 100px; border-radius: 50%; transform: translate(-50%, -50%) scale(0); pointer-events: none; animation: expandFill 1.2s cubic-bezier(0.645, 0.045, 0.355, 1) forwards; }
        @keyframes expandFill { 0% { transform: translate(-50%, -50%) scale(0); } 100% { transform: translate(-50%, -50%) scale(40); } }
        .stagger-item { opacity: 0; transform: translateY(40px); animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideUpFade { to { opacity: 1; transform: translateY(0); } }
        
        /* --- GALLERY FLEX STYLES --- */
        .gallery-container {
            display: flex;
            flex: 1;
            width: 100%;
            max-width: 1440px;
            height: 600px;
            padding: 0 1rem;
            margin: 0 auto;
            align-items: flex-start;
            justify-content: center;
            gap: 0.5rem;
        }
        .gallery-card {
            flex: 1 1 1%;
            position: relative;
            opacity: 0.2;
            transition: flex 600ms cubic-bezier(0.25, 1, 0.5, 1), opacity 250ms ease;
            cursor: pointer;
            height: 100%;
        }
        .gallery-card.is-active { opacity: 1; }
        .gallery-card.is-expanded { flex-basis: 30%; }
        .gallery-card-inner {
            width: 100%; height: 100%; margin: 0.25rem; border-radius: 16px;
            display: flex; flex-direction: column; justify-content: center; align-items: center; overflow: hidden; position: relative;
        }
        
        /* Stagger Pattern for Gallery Cards */
        .gallery-card:nth-child(2), .gallery-card:nth-child(5), .gallery-card:nth-child(9) { margin-top: 0; }
        .gallery-card:nth-child(2), .gallery-card:nth-child(4), .gallery-card:nth-child(6), .gallery-card:nth-child(8), .gallery-card:nth-child(10) { margin-top: 2.5%; }
        .gallery-card:nth-child(3), .gallery-card:nth-child(7) { margin-top: 5%; }

        /* Detail View Mind Map */
        .mind-map-node { border: 1px solid #FFD600; color: #FFD600; padding: 12px 24px; border-radius: 50px; font-family: monospace; position: relative; background: rgba(255, 214, 0, 0.05); transition: all 0.3s; }
        .mind-map-node:hover { background: rgba(255, 214, 0, 0.15); box-shadow: 0 0 15px rgba(255,214,0,0.3); }
        .mind-map-node.root { border-width: 2px; font-weight: bold; font-size: 1.2rem; background: #FFD600; color: black; }
        .connector-v { width: 1px; height: 40px; background: #FFD600; margin: 0 auto; opacity: 0.5; }
      `}</style>

      {/* LANDING */}
      {!assignmentsTransitionComplete && (
        <>
          <div className="absolute top-0 left-0 bottom-0 w-full md:w-24 flex md:flex-col justify-between items-center p-6 md:py-12 md:px-0 border-r border-white/5 z-10 pointer-events-none md:pointer-events-auto">
            {/* Replaced "20 23" with Spacer on desktop, removed on mobile for logo */}
            <div className="hidden md:block text-xs font-mono tracking-widest text-gray-500 flex-col gap-1"></div>
            
            <div className="hidden md:block h-32 w-[1px] bg-gradient-to-b from-transparent via-gray-800 to-transparent"></div>
            <button className={`p-2 hover:text-white transition-colors duration-300 pointer-events-auto ${mounted ? 'animate-in delay-500' : ''}`}>
              <Pause className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
            </button>
          </div>
          
          <main className="flex-1 min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 relative z-10">
            {/* BRAND LOGO - Animated In */}
            <div className="absolute top-8 left-6 md:left-28 z-30">
                <BrandLogo />
            </div>

            <div className="max-w-7xl w-full mx-auto mt-[-5vh]">
              <div className="perspective-left relative z-20">
                <JelloTitle />
              </div>
              <h1 className={`perspective-right text-[14vw] md:text-[11rem] leading-[0.8] font-black tracking-tighter text-[#FFD600] mix-blend-normal uppercase mt-[-20px] md:mt-[-40px] ml-[-5px] select-none ${mounted ? 'animate-in delay-100' : ''}`}>
                ASSIGNMENT
              </h1>
              <div className={`mt-12 max-w-xl ml-2 ${mounted ? 'animate-in delay-200' : ''}`}>
                <p className="text-gray-500 text-lg md:text-xl font-light leading-relaxed">
                  A compact page to collect and submit your coursework. Use this space to link your labs, attach files, or provide instructions.
                </p>
              </div>
            </div>
            <div className={`mt-16 md:absolute md:bottom-12 md:right-12 flex justify-end ${mounted ? 'animate-in delay-300' : ''}`}>
              <div onClick={handleExploreClick} className={`ripple-wrapper ${isExploreClicked ? 'clicked' : ''}`} title="Explore">
                 <div className="loader-inner">
                   <div className="loader-logo">
                     <span className="font-bold tracking-widest text-black text-xs uppercase bg-[#FFD600] px-2 py-1 rounded">Explore</span>
                   </div>
                   <div className="box"></div><div className="box"></div><div className="box"></div><div className="box"></div><div className="box"></div>
                 </div>
              </div>
            </div>
          </main>
        </>
      )}

      {/* OVERLAY TRANSITION (Yellow) */}
      {exploreOrigin && (
        <div 
          className="page-transition-overlay" 
          style={{ left: exploreOrigin.x, top: exploreOrigin.y, backgroundColor: '#FFD600' }} 
        />
      )}

      {/* ASSIGNMENTS GALLERY */}
      {showAssignments && !detailTransitionComplete && (
        <Gallery onBack={handleBackToLanding} onSelect={handleCardClick} />
      )}

      {/* OVERLAY TRANSITION (Black) */}
      {detailOrigin && (
        <div 
          className="page-transition-overlay" 
          style={{ left: detailOrigin.x, top: detailOrigin.y, backgroundColor: '#050505' }} 
        />
      )}
      
      {/* DETAIL VIEW */}
      {showDetail && selectedAssignment && !showWorkspace && (
        <DetailView 
          assignment={selectedAssignment}
          onBack={handleBackToAssignments}
          onStart={handleStartAssignment}
          isTransitionComplete={detailTransitionComplete}
        />
      )}

      {/* WORKSPACE VIEW */}
      {showWorkspace && selectedAssignment && (
        <Workspace 
          assignment={selectedAssignment}
          onClose={handleCloseWorkspace}
        />
      )}
    </div>
  );
};

export default App;