import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const TrackingBee = () => {
  const mouseX = useMotionValue(window.innerWidth / 2);
  const mouseY = useMotionValue(window.innerHeight / 2);

  // Advanced spring physics: Heavy damping and mass make it feel like a heavy, energetic bee
  const springConfig = { damping: 25, stiffness: 120, mass: 1.5 };
  const beeX = useSpring(mouseX, springConfig);
  const beeY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Center the bee image directly on the mouse (assuming 250px width/height)
      mouseX.set(e.clientX - 125); 
      mouseY.set(e.clientY - 125);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        x: beeX,
        y: beeY,
        width: '250px',
        height: '250px',
        pointerEvents: 'none', // Crucial: allows clicks straight through the bee
        zIndex: 9999, // Float way above all content
      }}
    >
      <motion.img 
        src="/transparent_bee.png" 
        alt="Physics Bee" 
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: 'drop-shadow(0px 30px 40px rgba(131, 84, 0, 0.25)) drop-shadow(0px 10px 15px rgba(0,0,0,0.2))'
        }}
        // Idle bobbing animation simulating flight
        animate={{ rotate: [-3, 3, -3], y: [-10, 10, -10] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    </motion.div>
  );
};

export default TrackingBee;
