import React, { useEffect, useState } from "react";
import { ScrollTiltedGrid } from "./ScrollTiltedGrid";

export default function App() {
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (!autoScroll) return;
    
    let animationFrameId;
    
    const scrollLoop = () => {
      // Auto scroll the window down by 1.5px per frame for a smooth cinematic effect
      window.scrollBy({ top: 1.5, left: 0, behavior: "auto" });
      animationFrameId = requestAnimationFrame(scrollLoop);
    };
    
    animationFrameId = requestAnimationFrame(scrollLoop);
    
    // Stop scrolling if user interacts manually
    const handleWheel = () => setAutoScroll(false);
    const handleTouch = () => setAutoScroll(false);
    
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouch);
    };
  }, [autoScroll]);

  return (
    <div className="min-h-screen bg-brand-dark-red text-brand-white py-12 px-4 font-sans selection:bg-brand-primary selection:text-brand-dark-red overflow-x-hidden">
      <div className="max-w-5xl mx-auto space-y-12">

        <div className="relative">
          
          {/* Header row with the title */}
          <div className="flex items-center justify-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-brand-primary tracking-wider">የብዙሃን ጋብቻ</h1>
          </div>
          
          <div className="flex justify-center h-12 mb-4">
            {!autoScroll && (
              <button 
                onClick={() => setAutoScroll(true)}
                className="bg-brand-primary/20 hover:bg-brand-primary/40 text-brand-white px-6 py-2 rounded-full backdrop-blur-md border border-brand-primary/30 transition-all cursor-pointer text-sm tracking-wider"
              >
                ▶ Resume Auto Scroll
              </button>
            )}
          </div>
          
          {/* The ScrollTiltedGrid is set to loop infinitely. The auto-scroll will trigger its 3D animations automatically! */}
          <ScrollTiltedGrid loop={true} />
        </div>

      </div>
    </div>
  );
}
