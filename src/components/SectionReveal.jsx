"use client";
import React, { useRef } from "react";
import {
  useScroll,
  useTransform,
  useSpring,
  motion,
} from "framer-motion";

/**
 * SectionReveal
 * Wrap any <section> to get ContainerScroll-style 3D tilt on scroll.
 *
 * Props:
 *   children      – section content
 *   className     – forwarded to inner motion.section
 *   style         – forwarded to inner motion.section
 *   tiltDeg       – initial rotateX in degrees (default 16)
 *   fromScale     – initial scale (default 0.86)
 *   fromY         – initial translateY in px (default 80)
 *   offset        – framer-motion scroll offset tuple (default ["start end","center center"])
 *   perspective   – CSS perspective on outer div (default "1400px")
 *   ...rest       – any other props forwarded to motion.section
 */
export default function SectionReveal({
  children,
  className,
  style,
  tiltDeg = 16,
  fromScale = 0.86,
  fromY = 80,
  offset = ["start end", "center center"],
  perspective = "1400px",
  ...rest
}) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const cfg = { stiffness: 55, damping: 20, mass: 0.9 };

  const rotateX = useSpring(useTransform(scrollYProgress, [0, 1], [tiltDeg, 0]), cfg);
  const scale   = useSpring(useTransform(scrollYProgress, [0, 1], [fromScale, 1]), cfg);
  const y       = useSpring(useTransform(scrollYProgress, [0, 1], [fromY, 0]), cfg);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.3], [0, 1]), cfg);

  return (
    <div
      ref={containerRef}
      style={{ perspective, overflow: "visible" }}
    >
      <motion.section
        className={className}
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformOrigin: "center top",
          willChange: "transform, opacity",
          ...style,
        }}
        {...rest}
      >
        {children}
      </motion.section>
    </div>
  );
}