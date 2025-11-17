import React, { useState, useEffect, useRef } from 'react';

// Configuration for timing (total animation time is 8 seconds)
const BAR_DURATION_MS = 6000; 
const COMPLETE_HOLD_MS = 1000; 
const FADE_DURATION_MS = 1000; 

const BootScreen = ({ onBootComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isFading, setIsFading] = useState(false);
  
  const canvasRef = useRef(null); // Ref for the canvas element

  useEffect(() => {
    // --- TIMING LOGIC ---
    const startProgress = setTimeout(() => {
      setProgress(100);
    }, 100); 

    const fadeOutStartTime = BAR_DURATION_MS + COMPLETE_HOLD_MS;
    
    const fadeOut = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        onBootComplete(); 
      }, FADE_DURATION_MS); 
    }, fadeOutStartTime); 

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    // --- CANVAS DIGITAL RAIN LOGIC ---
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const cols = Math.floor(w / 20) + 1; // 20px font size
    const ypos = Array(cols).fill(0);

    // Dynamic resize handler
    const handleResize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        ypos.fill(0); // Reset positions on resize
    };
    window.addEventListener('resize', handleResize);

    const matrixRender = () => {
      // 1. Draw a highly transparent beige rectangle to create the "trail" effect.
      // High transparency makes the black characters fade quickly, fitting the monochrome look.
      ctx.fillStyle = 'rgba(214, 211, 209, 0.05)'; // stone-300 with high transparency
      ctx.fillRect(0, 0, w, h);

      // 2. Set font properties (Black on Beige theme)
      ctx.font = '20px monospace';
      ctx.fillStyle = '#000000'; // Black text color for the falling characters

      // 3. Draw new characters
      ypos.forEach((y, ind) => {
        // Random binary character (0 or 1)
        const text = Math.random() > 0.5 ? '1' : '0'; 
        const x = ind * 20;

        ctx.fillText(text, x, y);

        // Send character back to the top randomly once it exceeds the height
        if (y > h + Math.random() * 10000) {
          ypos[ind] = 0;
        } else {
          // Move the character down
          ypos[ind] = y + 20;
        }
      });
    };

    let animationFrameId;
    const runAnimation = () => {
        matrixRender();
        animationFrameId = requestAnimationFrame(runAnimation);
    };
    runAnimation();

    // --- CLEANUP ---
    return () => {
      clearTimeout(startProgress);
      clearTimeout(fadeOut);
      clearInterval(cursorInterval);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId); // Cleanup animation frame
    };
  }, [onBootComplete]);


  return (
    <div 
      // Main container with full beige background (stone-200)
      className={`fixed inset-0 z-50 flex flex-col justify-center items-center font-mono text-black transition-opacity duration-1000 ${isFading ? 'opacity-0' : 'opacity-100'}`}
      style={{ 
        transitionDuration: `${FADE_DURATION_MS}ms`,
        boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)'
      }}
    >
        {/* Canvas for the Digital Rain Background (z-index 0) */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full"></canvas>

        {/* Content Container: Centered, readable area over the canvas (z-index 10) */}
        <div className="z-10 p-8 flex flex-col items-center w-full max-w-lg mx-auto bg-stone-200/95 border-4 border-black shadow-2xl">
            <div className="text-xl md:text-3xl mb-4 uppercase">
              {/* Display different text based on loading status */}
              {progress < 100 ? "SYSTEM CHECK..." : "SYSTEM READY..."}
            </div>

            {/* Retro Loading Bar Container: Black border, white interior */}
            <div className="w-full h-8 border-4 border-black p-1 bg-white shadow-inner">
              {/* Loading Bar - Solid black block (Mario-style) */}
              <div 
                // Uses duration-[6000ms] to match the JS timing
                className={`h-full bg-black transition-all ease-linear duration-[${BAR_DURATION_MS}ms]`}
                style={{ width: `${progress}%` }}
              >
              </div>
            </div>
            
            <div className="mt-6 text-lg">
              {/* Status message with blinking cursor */}
              <span className="mr-2">
                  {progress < 100 ? "LOADING ADI-PORTFOLIO.EXE" : "INIT COMPLETE"}
              </span>
              {showCursor && <span>▌</span>}
            </div>
        </div>
    </div>
  );
};

export default BootScreen;