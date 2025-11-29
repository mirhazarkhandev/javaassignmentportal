import React, { useRef, useState, useEffect, useCallback } from 'react';

const JelloTitle = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [gsapReady, setGsapReady] = useState(false);
  const state = useRef({ 
    isMouseDown: false, 
    mouseInitialY: 0, 
    mouseFinalY: 0, 
    charIndexSelected: 0, 
    charH: 0 
  });

  useEffect(() => {
    if (window.gsap) { 
      setGsapReady(true); 
      return; 
    }
    // Fallback if GSAP isn't loaded in index.html for some reason
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    script.async = true;
    script.onload = () => setGsapReady(true);
    document.body.appendChild(script);
  }, []);

  const snapBack = useCallback(() => {
    if (!window.gsap) return;
    charsRef.current.forEach((char) => {
      if (!char) return;
      window.gsap.to(char, { 
        y: 0, 
        fontWeight: 600, 
        fontStretch: '150%', 
        scaleY: 1, 
        ease: "elastic.out(0.35, 0.1)", 
        duration: 1, 
        overwrite: true 
      });
    });
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent, index: number) => {
    state.current.isMouseDown = true;
    state.current.mouseInitialY = e.clientY;
    state.current.charIndexSelected = index;
    document.body.style.cursor = 'grabbing';
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!state.current.isMouseDown || !window.gsap) return;
    state.current.mouseFinalY = e.clientY;
    const distY = state.current.mouseInitialY - state.current.mouseFinalY;
    const charH = state.current.charH || 200; 
    const maxDragDist = charH * 1.5;
    let dragYScale = distY / maxDragDist;
    if (dragYScale > 1.5) dragYScale = 1.5; 
    else if (dragYScale < -0.5) dragYScale = -0.5;
    
    charsRef.current.forEach((char, index) => {
      if (!char) return;
      const dispersion = 1 - (Math.abs(index - state.current.charIndexSelected) / 3.2);
      if (dispersion > 0) {
         window.gsap.to(char, { 
           y: dispersion * dragYScale * -100, 
           fontWeight: 600 - (dispersion * dragYScale * 200), 
           fontStretch: (150 - (dispersion * dragYScale * 70)) + '%', 
           scaleY: Math.max(0.5, 1 + dispersion * dragYScale), 
           ease: "power4.out", 
           duration: 0.6, 
           overwrite: 'auto' 
         });
      }
    });
  }, []);

  const handleMouseUp = useCallback(() => {
    if (!state.current.isMouseDown) return;
    state.current.isMouseDown = false;
    document.body.style.cursor = 'default';
    snapBack();
  }, [snapBack]);

  useEffect(() => {
    if (!gsapReady) return;
    const gsap = window.gsap;
    const ctx = gsap.context(() => {
      if (charsRef.current[0]) state.current.charH = charsRef.current[0].offsetHeight;
      gsap.from(charsRef.current, { 
        y: () => (state.current.charH || 200) + 500, 
        fontWeight: 400, 
        fontStretch: '80%', 
        scaleY: 2, 
        opacity: 0, 
        ease: "elastic.out(0.2, 0.1)", 
        duration: 1.5, 
        delay: 0.5, 
        stagger: { each: 0.1, from: 'random' } 
      });
    }, containerRef);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseleave', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseleave', handleMouseUp);
      ctx.revert();
    };
  }, [gsapReady, handleMouseMove, handleMouseUp]);

  return (
    <div ref={containerRef} className="flex select-none cursor-grab active:cursor-grabbing">
      {['J', 'A', 'V', 'A'].map((char, i) => (
        <span 
          key={i} 
          ref={el => { charsRef.current[i] = el; }} 
          onMouseDown={(e) => handleMouseDown(e, i)} 
          className="inline-block text-[#FFD600] will-change-transform" 
          style={{ 
            fontFamily: "'GT-Flexa', sans-serif", 
            fontSize: 'min(160px, 14vw)', 
            lineHeight: 0.8, 
            fontWeight: 600, 
            fontStretch: '150%', 
            transformOrigin: 'center bottom', 
            padding: '0 2px' 
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
};

export default JelloTitle;