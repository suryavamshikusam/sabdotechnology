import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring, useAnimationFrame } from "framer-motion";

const CELL_SIZE = 48;
const RIPPLE_RADIUS = 5;

export function InfiniteGrid() {
  const containerRef = useRef(null);
  const mouseX = useRef(-9999);
  const mouseY = useRef(-9999);
  const [cols, setCols] = useState(0);
  const [rows, setRows] = useState(0);
  const cellRefs = useRef({});
  const rafRef = useRef(null);

  useEffect(() => {
    const update = () => {
      setCols(Math.ceil(window.innerWidth / CELL_SIZE) + 1);
      setRows(Math.ceil(window.innerHeight / CELL_SIZE) + 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handleMouseMove = useCallback((e) => {
    mouseX.current = e.clientX;
    mouseY.current = e.clientY;
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseX.current = -9999;
    mouseY.current = -9999;
  }, []);

  useAnimationFrame(() => {
    const mx = mouseX.current;
    const my = mouseY.current;

    Object.entries(cellRefs.current).forEach(([key, el]) => {
      if (!el) return;
      const [r, c] = key.split('-').map(Number);
      const cellX = c * CELL_SIZE + CELL_SIZE / 2;
      const cellY = r * CELL_SIZE + CELL_SIZE / 2;
      const dist = Math.sqrt(Math.pow(mx - cellX, 2) + Math.pow(my - cellY, 2));
      const maxDist = RIPPLE_RADIUS * CELL_SIZE;
      const t = Math.max(0, 1 - dist / maxDist);
      const smooth = t * t * (3 - 2 * t); // smoothstep

      const lift = smooth * 6;
      const blue = Math.round(smooth * 18);
      const alpha = smooth * 0.18;
      const shadowAlpha = smooth * 0.22;

      el.style.transform = `translateY(${-lift}px)`;
      el.style.backgroundColor = `rgba(${30 - blue}, ${58 - blue}, ${138}, ${alpha})`;
      el.style.boxShadow = smooth > 0.05
        ? `inset 2px 2px 6px rgba(255,255,255,${smooth * 0.55}), inset -1px -1px 4px rgba(30,58,138,${shadowAlpha}), 0 ${lift}px ${lift * 2}px rgba(30,58,138,${shadowAlpha * 0.8})`
        : 'none';
      el.style.borderColor = `rgba(30, 58, 138, ${0.08 + smooth * 0.2})`;
    });
  });

  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = `${r}-${c}`;
      cells.push(
        <div
          key={key}
          ref={el => cellRefs.current[key] = el}
          style={{
            position: 'absolute',
            left: c * CELL_SIZE,
            top: r * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            border: '0.6px solid rgba(30, 58, 138, 0.08)',
            backgroundColor: 'transparent',
            willChange: 'transform, background-color, box-shadow',
            transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1), background-color 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease',
            borderRadius: '1px',
          }}
        />
      );
    }
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'auto' }}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {cells}
      </div>

      {/* Soft navy blobs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', right: '-8%', top: '-10%',
          width: '40%', height: '40%', borderRadius: '50%',
          background: 'rgba(30, 58, 138, 0.06)',
          filter: 'blur(120px)'
        }} />
        <div style={{
          position: 'absolute', left: '-8%', bottom: '-10%',
          width: '40%', height: '40%', borderRadius: '50%',
          background: 'rgba(23, 37, 84, 0.06)',
          filter: 'blur(120px)'
        }} />
        <div style={{
          position: 'absolute', left: '35%', top: '-5%',
          width: '25%', height: '25%', borderRadius: '50%',
          background: 'rgba(147, 197, 253, 0.07)',
          filter: 'blur(90px)'
        }} />
      </div>
    </div>
  );
}