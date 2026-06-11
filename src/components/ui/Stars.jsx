"use client";
import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

function generateStars(count, starColor) {
  const shadows = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 4000) - 2000;
    const y = Math.floor(Math.random() * 4000) - 2000;
    shadows.push(`${x}px ${y}px ${starColor}`);
  }
  return shadows.join(", ");
}

function StarLayer({ count = 1000, size = 1, transition, starColor = "#fff" }) {
  const [boxShadow, setBoxShadow] = React.useState("");
  React.useEffect(() => { setBoxShadow(generateStars(count, starColor)); }, [count, starColor]);

  return (
    <motion.div
      animate={{ y: [0, -2000] }}
      transition={transition}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "2000px" }}
    >
      {[0, 1].map(i => (
        <div key={i} style={{
          position: "absolute", background: "transparent", borderRadius: "50%",
          width: size, height: size, boxShadow,
          ...(i === 1 ? { top: "2000px" } : {})
        }} />
      ))}
    </motion.div>
  );
}

export function StarsBackground({ children, factor = 0.05, speed = 50, starColor = "#fff", style, ...props }) {
  const offsetX = useMotionValue(1);
  const offsetY = useMotionValue(1);
  const springX = useSpring(offsetX, { stiffness: 50, damping: 20 });
  const springY = useSpring(offsetY, { stiffness: 50, damping: 20 });

  const handleMouseMove = React.useCallback((e) => {
    offsetX.set(-(e.clientX - window.innerWidth / 2) * factor);
    offsetY.set(-(e.clientY - window.innerHeight / 2) * factor);
  }, [offsetX, offsetY, factor]);

  return (
    <div onMouseMove={handleMouseMove} style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", ...style }} {...props}>
      <motion.div style={{ x: springX, y: springY }}>
        <StarLayer count={1000} size={1} transition={{ repeat: Infinity, duration: speed, ease: "linear" }} starColor={starColor} />
        <StarLayer count={400}  size={2} transition={{ repeat: Infinity, duration: speed * 2, ease: "linear" }} starColor={starColor} />
        <StarLayer count={200}  size={3} transition={{ repeat: Infinity, duration: speed * 3, ease: "linear" }} starColor={starColor} />
      </motion.div>
      {children}
    </div>
  );
}