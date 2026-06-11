import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate, useAnimationFrame } from 'framer-motion';

const GridPattern = ({ offsetX, offsetY }) => (
  <svg style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
    <defs>
      <motion.pattern
        id="hero-grid"
        width="32"
        height="32"
        patternUnits="userSpaceOnUse"
        x={offsetX}
        y={offsetY}
      >
        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#CBD5E1" strokeWidth="0.8" strokeOpacity="0.25" />
      </motion.pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hero-grid)" />
  </svg>
);

export function HeroSection() {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef(null);
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 700);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 400);
  const gridOffsetX = useMotionValue(0);
  const gridOffsetY = useMotionValue(0);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = (e) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  useAnimationFrame(() => {
    gridOffsetX.set((gridOffsetX.get() + 0.3) % 32);
    gridOffsetY.set((gridOffsetY.get() + 0.3) % 32);
  });

  const maskImage = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,0.7), transparent)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'fixed', inset: 0,
        background: '#F8FAFC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap');

        @keyframes sweep {
          0%   { transform: skewX(-15deg) translateX(0%); }
          100% { transform: skewX(-15deg) translateX(320%); }
        }
        @keyframes pulseRing {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50%       { opacity: 0.15; transform: scale(1.08); }
        }
      `}</style>

      {/* Base grid */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </div>

      {/* Mouse-reveal grid */}
      <motion.div style={{ position: 'absolute', inset: 0, maskImage, WebkitMaskImage: maskImage }}>
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </motion.div>

      {/* Edge gradient accents — cyan top-right, violet bottom-left */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 60% 50% at 100% 0%, rgba(2,132,199,0.13) 0%, transparent 70%),
          radial-gradient(ellipse 60% 50% at 0% 100%, rgba(124,58,237,0.13) 0%, transparent 70%)
        `
      }} />

      {/* Subtle top edge glow line */}
      <div style={{
        position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(2,132,199,0.4), rgba(124,58,237,0.4), transparent)',
        pointerEvents: 'none'
      }} />

      {/* Main brand card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={visible ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Decorative pulse ring behind logo */}
        <div style={{ position: 'relative', marginBottom: '28px' }}>
          <div style={{
            position: 'absolute', inset: '-24px',
            borderRadius: '50%',
            border: '1px solid rgba(2,132,199,0.2)',
            animation: 'pulseRing 3.5s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', inset: '-48px',
            borderRadius: '50%',
            border: '1px solid rgba(124,58,237,0.12)',
            animation: 'pulseRing 3.5s ease-in-out 0.8s infinite',
          }} />

          {/* Logo container */}
          <div style={{
            width: '200px', height: '200px',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: `
              0 0 0 1px rgba(2,132,199,0.15),
              0 8px 32px rgba(2,132,199,0.12),
              0 2px 8px rgba(0,0,0,0.06)
            `,
            background: 'rgba(248,250,252,0.6)',
            backdropFilter: 'blur(8px)',
          }}>
            <img src="/logo.png" alt="ST Logo" draggable="false"
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />

            {/* Reflection sweep */}
            <div style={{
              position: 'absolute', top: '-20%', left: '-80%',
              width: '60%', height: '140%',
              background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)',
              transform: 'skewX(-15deg)',
              filter: 'blur(4px)',
              animation: 'sweep 4s ease-in-out 1.5s infinite',
              pointerEvents: 'none',
            }} />
          </div>
        </div>

        {/* Company name image */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src="/company.png" alt="Sabado Technologies" draggable="false"
            style={{
              height: '80px', width: 'auto', display: 'block',
              mixBlendMode: 'multiply', filter: 'brightness(1.05)',
            }} />
          {/* Reflection sweep on company name */}
          <div style={{
            position: 'absolute', top: '-20%', left: '-80%',
            width: '60%', height: '140%',
            background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)',
            transform: 'skewX(-15deg)',
            filter: 'blur(4px)',
            animation: 'sweep 4s ease-in-out 2.5s infinite',
            pointerEvents: 'none',
          }} />
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 0.6, ease: 'easeOut' }}
          style={{
            marginTop: '20px',
            fontFamily: "'Instrument Serif', serif",
            fontStyle: 'italic',
            fontSize: '17px',
            color: '#64748B',
            letterSpacing: '0.02em',
          }}
        >
          Engineering tomorrow, today.
        </motion.p>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, delay: 0.9, ease: 'easeOut' }}
          whileHover={{ scale: 1.03, boxShadow: '0 8px 32px rgba(2,132,199,0.22)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            marginTop: '28px',
            padding: '12px 36px',
            borderRadius: '100px',
            border: 'none',
            background: 'linear-gradient(135deg, #0284c7, #7c3aed)',
            color: '#fff',
            fontSize: '14px',
            fontWeight: '500',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(2,132,199,0.18)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          Discover More
        </motion.button>
      </motion.div>

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
        background: 'linear-gradient(to top, #F8FAFC, transparent)',
        pointerEvents: 'none',
      }} />
    </div>
  );
}