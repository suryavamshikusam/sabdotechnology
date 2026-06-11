import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: 1,
    logo: "/logonew1.png",
    logoHover: "/logonew1.1.png",
    title: "Business Application Services",
    description:
      "Cloud & enterprise mobility solutions leveraging PeopleSoft, Microsoft, and Java/Guidewire. Seamless on-demand support for mission-critical operations.",
    tags: ["PeopleSoft", "Microsoft", "Guidewire"],
    accentColor: "#EAB308",
    glowColor: "rgba(234,179,8,0.5)",
    cardBorder: "rgba(234,179,8,0.4)",
    cardBg: "rgba(234,179,8,0.08)",
  },
  {
    id: 2,
    logo: "/logonew2.png",
    logoHover: "/logonew2.1.png",
    title: "ERP Services",
    description:
      "Implementation, upgrade & maintenance on ERP applications for well-known organizations across multiple industry verticals.",
    tags: ["Implementation", "Upgrade", "Maintenance"],
    accentColor: "#EC4899",
    glowColor: "rgba(236,72,153,0.5)",
    cardBorder: "rgba(236,72,153,0.4)",
    cardBg: "rgba(236,72,153,0.08)",
  },
  {
    id: 3,
    logo: "/logonew3.png",
    logoHover: "/logonew3.1.png",
    title: "Digital & IoT / Analytics",
    description:
      "Emerging technology services delivering innovative apps and platforms through cutting-edge IoT and advanced analytics.",
    tags: ["IoT", "Analytics", "AI/ML"],
    accentColor: "#6366F1",
    glowColor: "rgba(99,102,241,0.5)",
    cardBorder: "rgba(99,102,241,0.4)",
    cardBg: "rgba(99,102,241,0.08)",
  },
  {
    id: 4,
    logo: "/logonew4.png",
    logoHover: "/logonew4.1.png",
    title: "Workforce Management",
    description:
      "Full suite covering IT Infrastructure, App Development, Business Analytics & Recruiting — end-to-end from requirements to onboarding.",
    tags: ["IT Infra", "Recruiting", "BizAnalytics"],
    accentColor: "#10B981",
    glowColor: "rgba(16,185,129,0.5)",
    cardBorder: "rgba(16,185,129,0.4)",
    cardBg: "rgba(16,185,129,0.08)",
  },
];

const SVG_W = 300;
const SVG_H = 230;
const FW = 260;
const FH = 130;
const DEPTH = 55;
const CX = SVG_W / 2;
const TY = 20;

const vTop    = { x: CX,          y: TY };
const vRight  = { x: CX + FW / 2, y: TY + FH / 2 };
const vBottom = { x: CX,          y: TY + FH };
const vLeft   = { x: CX - FW / 2, y: TY + FH / 2 };

const topPts   = `${vTop.x},${vTop.y} ${vRight.x},${vRight.y} ${vBottom.x},${vBottom.y} ${vLeft.x},${vLeft.y}`;
const leftPts  = `${vLeft.x},${vLeft.y} ${vBottom.x},${vBottom.y} ${vBottom.x},${vBottom.y + DEPTH} ${vLeft.x},${vLeft.y + DEPTH}`;
const rightPts = `${vBottom.x},${vBottom.y} ${vRight.x},${vRight.y} ${vRight.x},${vRight.y + DEPTH} ${vBottom.x},${vBottom.y + DEPTH}`;
const faceCY = TY + FH / 2;

function IsoTile({ service, delay, inView, onHover, onLeave, isActive }) {
  const clipId = `clip-${service.id}`;
  return (
    <motion.div
      style={{ position: "relative", cursor: "pointer", width: SVG_W, height: SVG_H }}
      initial={{ opacity: 0, y: 56 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
    >
      <motion.div
        style={{ position: "absolute", inset: 0 }}
        animate={{ y: isActive ? -35 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          style={{ position: "absolute", pointerEvents: "none", bottom: DEPTH - 6, left: "20%", right: "20%", height: 20, background: `radial-gradient(ellipse, ${service.glowColor} 0%, transparent 75%)`, filter: "blur(12px)", borderRadius: "50%" }}
          animate={{ opacity: isActive ? 1 : 0, scaleX: isActive ? 1.4 : 0.5 }}
          transition={{ duration: 0.35 }}
        />
        <svg width={SVG_W} height={SVG_H} viewBox={`0 0 ${SVG_W} ${SVG_H}`} xmlns="http://www.w3.org/2000/svg" style={{ display: "block", overflow: "visible" }}>
          <defs>
            <clipPath id={clipId}><polygon points={topPts} /></clipPath>
            <linearGradient id={`tf-${service.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2D3748" />
              <stop offset="100%" stopColor="#1A202C" />
            </linearGradient>
            <linearGradient id={`lf-${service.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A202C" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id={`rf-${service.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#232D3F" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
          </defs>

          <motion.polygon
            points={leftPts}
            stroke="rgba(90,100,124,0.35)"
            strokeWidth="0.7"
            animate={{ fill: isActive ? service.accentColor + "cc" : `url(#lf-${service.id})` }}
            transition={{ duration: 0.3 }}
          />
          <motion.polygon
            points={rightPts}
            stroke="rgba(70,80,104,0.35)"
            strokeWidth="0.7"
            animate={{ fill: isActive ? service.accentColor + "99" : `url(#rf-${service.id})` }}
            transition={{ duration: 0.3 }}
          />
          <polygon points={topPts} fill={`url(#tf-${service.id})`} stroke="rgba(110,124,152,0.55)" strokeWidth="1" />

          <g transform={`translate(${CX}, ${faceCY}) scale(1, 0.5) rotate(45)`} style={{ pointerEvents: "none" }}>
            <motion.image
              href={service.logoHover}
              x="-93" y="-93" width="186" height="186"
              preserveAspectRatio="xMidYMid slice"
              style={{ filter: `brightness(1.5) drop-shadow(0 0 10px ${service.accentColor})` }}
              animate={{ opacity: isActive ? 1 : 0 }}
            />
            <motion.image
              href={service.logoHover}
              x="-93" y="-93" width="186" height="186"
              preserveAspectRatio="xMidYMid slice"
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.25 }}
            />
          </g>

          <motion.line x1={vLeft.x} y1={vLeft.y+DEPTH} x2={vBottom.x} y2={vBottom.y+DEPTH} stroke={service.accentColor} strokeWidth="1.8" animate={{ opacity: isActive ? 0.7 : 0 }} />
          <motion.line x1={vBottom.x} y1={vBottom.y+DEPTH} x2={vRight.x} y2={vRight.y+DEPTH} stroke={service.accentColor} strokeWidth="1.8" animate={{ opacity: isActive ? 0.7 : 0 }} />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function BentoOfferings() {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeService = services[activeIdx];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { rootMargin: "-60px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle 0→1→2→3→0, pauses on hover
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      if (!isPaused) setActiveIdx(i => (i + 1) % services.length);
    }, 2000);
    return () => clearInterval(id);
  }, [inView, isPaused]);

  const H_GAP = 155;
  const V_STEP = FH / 2 + 8;
  const canvasW = SVG_W + H_GAP * 2;
  const canvasH = SVG_H + V_STEP * 2 + DEPTH;
  const centerX = H_GAP;

  const tiles = [
    [centerX,          0,        0, 0.05],
    [centerX - H_GAP,  V_STEP,   1, 0.15],
    [centerX + H_GAP,  V_STEP,   2, 0.15],
    [centerX,          V_STEP*2, 3, 0.28],
  ];

  return (
    <section
      ref={ref}
      id="our-services"
      style={{ position: "relative", width: "100%", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden", background: "linear-gradient(180deg, #0c1220 0%, #101828 50%, #090e1a 100%)" }}
    >
      <div style={{ position: "absolute", pointerEvents: "none", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 500, background: "radial-gradient(ellipse, rgba(47,110,166,0.07) 0%, transparent 65%)", filter: "blur(50px)" }} />

      {/* Header */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "80px 24px 40px" }}>
        <motion.div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <span style={{ height: 1, width: 40, background: "linear-gradient(90deg, transparent, rgba(100,160,220,0.4))" }} />
          <span style={{ textTransform: "uppercase", letterSpacing: "0.24em", fontSize: 10, fontWeight: 500, fontFamily: "'Cinzel',serif", color: "rgba(100,160,220,0.75)" }}>Our Offerings</span>
          <span style={{ height: 1, width: 40, background: "linear-gradient(270deg, transparent, rgba(100,160,220,0.4))" }} />
        </motion.div>
        <motion.h2 style={{ fontWeight: 300, marginBottom: 16, fontFamily: "Georgia,'Times New Roman',Times,serif", fontSize: "clamp(28px,3.5vw,50px)", lineHeight: 1.12, color: "rgba(220,232,248,0.95)", letterSpacing: "-0.01em" }} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}>
          Technology Verticals <em style={{ fontStyle: "italic", fontWeight: 400, color: "rgba(100,160,220,0.9)" }}>Built for Scale</em>
        </motion.h2>
        <motion.p style={{ fontFamily: "'Lucida Sans',Geneva,Verdana,sans-serif", fontSize: "clamp(12px,1.1vw,14px)", lineHeight: 1.75, color: "rgba(140,165,200,0.7)", maxWidth: 520, margin: "0 auto" }} initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          Sabado's long-term relationships with industry-leading companies deliver high-value solutions across several technology verticals.
        </motion.p>
      </div>

      {/* Grid + Card */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 60, width: "100%", maxWidth: 1100, padding: "0 40px 80px", flexWrap: "wrap" }}>

        {/* Tiles */}
        <div style={{ position: "relative", flexShrink: 0, width: canvasW, height: canvasH }}>
          {tiles.map(([x, y, si, delay]) => (
            <div key={services[si].id} style={{ position: "absolute", left: x, top: y }}>
              <IsoTile
                service={services[si]}
                delay={delay}
                inView={inView}
                isActive={activeIdx === si}
                onHover={() => { setActiveIdx(si); setIsPaused(true); }}
                onLeave={() => setIsPaused(false)}
              />
            </div>
          ))}
        </div>

        {/* Card */}
        <div style={{ flex: 1, minWidth: 280, maxWidth: 380 }}>
          <motion.div
            style={{
              background: "#ffffff",
              borderRadius: 20,
              padding: "40px 36px",
              position: "relative",
              overflow: "hidden",
              boxShadow: `0 24px 64px rgba(0,0,0,0.2), 0 0 40px ${activeService.glowColor}`
            }}
            animate={{ boxShadow: `0 24px 64px rgba(0,0,0,0.2), 0 0 40px ${activeService.glowColor}` }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div style={{ width: 60, height: 4, borderRadius: 9999, background: activeService.accentColor, marginBottom: 24 }} />
                <h3 style={{ fontFamily: "Georgia, serif", fontWeight: 600, fontSize: "28px", lineHeight: 1.2, color: "#0f2d4a", marginBottom: 20 }}>
                  {activeService.title}
                </h3>
                <div style={{ height: 1, background: `linear-gradient(90deg, ${activeService.cardBorder}, transparent)`, marginBottom: 20 }} />
                <p style={{ fontFamily: "sans-serif", fontSize: "14px", lineHeight: 1.7, color: "#4a6a85", marginBottom: 24 }}>
                  {activeService.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {activeService.tags.map((tag) => (
                    <span key={tag} style={{ padding: "6px 14px", borderRadius: 8, fontSize: "12px", color: activeService.accentColor, border: `1px solid ${activeService.cardBorder}`, background: activeService.cardBg, fontWeight: 500 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

      </div>

      {/* CTA */}
      

      {/* Bottom Rule */}
      <motion.div
        style={{ position: "absolute", bottom: 32, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        <span style={{ height: 1, flex: 1, maxWidth: 240, background: "linear-gradient(90deg, transparent, rgba(47,110,166,0.25))" }} />
        <span style={{ width: 6, height: 6, border: "1px solid rgba(59,130,246,0.25)", transform: "rotate(45deg)", display: "inline-block" }} />
        <span style={{ height: 1, flex: 1, maxWidth: 240, background: "linear-gradient(270deg, transparent, rgba(47,110,166,0.25))" }} />
      </motion.div>

    </section>
  );
}