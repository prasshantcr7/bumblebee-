import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

const BumblebeeScroll = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // Scroll Progress smoothly interpolates
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  // Scroll mapping
  const xVals = [0, 0.25, 0.5, 0.75, 1];
  const xPos = useTransform(smoothProgress, xVals, ["50vw", "75vw", "25vw", "75vw", "50vw"]);
  const yPos = useTransform(smoothProgress, [0, 1], ["10vh", "80vh"]); 
  const rotateZ = useTransform(smoothProgress, xVals, [0, 15, -15, 15, 0]); 

  // Mouse Tracking Drifts (Adds interactive Parallax)
  const mouseOffsetX = useMotionValue(0);
  const mouseOffsetY = useMotionValue(0);
  
  const springMouseX = useSpring(mouseOffsetX, { stiffness: 40, damping: 15 });
  const springMouseY = useSpring(mouseOffsetY, { stiffness: 40, damping: 15 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const maxDrift = 120; // How many pixels the bee can drift towards the cursor
      // Normalized between -1 (left edge) and 1 (right edge)
      const xNorm = (e.clientX / window.innerWidth) * 2 - 1; 
      const yNorm = (e.clientY / window.innerHeight) * 2 - 1; 
      mouseOffsetX.set(xNorm * maxDrift);
      mouseOffsetY.set(yNorm * maxDrift);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseOffsetX, mouseOffsetY]);

  return (
    <div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {/* Sticky Scroll Container */}
      <motion.div
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          overflow: 'visible'
        }}
      >
        {/* Layer 1: Bound entirely to the Window Scroll offset */}
        <motion.div style={{
             position: 'absolute', top: 0, left: 0,
             x: xPos, y: yPos, rotate: rotateZ,
             width: '350px', height: '350px',
             marginLeft: '-175px', marginTop: '-175px',
        }}>
           {/* Layer 2: Bound to Mouse Offset inside the Scroll Anchor */}
           <motion.div style={{ width: '100%', height: '100%', x: springMouseX, y: springMouseY }}>
             
             {/* Layer 3: Idling animation */}
             <motion.div
                animate={{ y: [-20, 20, -20], rotate: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
             >
               <img 
                 src="/transparent_bee.png" 
                 alt="Hovering Bee" 
                 style={{ 
                   width: '100%', height: '100%', objectFit: 'contain', 
                   // Massive dual shadow to raise the flat image in 3D space
                   filter: 'drop-shadow(0px 30px 40px rgba(131, 84, 0, 0.25)) drop-shadow(0px 10px 15px rgba(0,0,0,0.2))' 
                 }}
                 onError={(e) => { e.target.style.display = 'none'; }}
               />
             </motion.div>

           </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BumblebeeScroll;
