import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

/* inject keyframes once */
const FLOAT_CSS = `
@keyframes floatCard0 { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-10px)} }
@keyframes floatCard1 { 0%,100%{transform:translateY(-4px)} 50%{transform:translateY(-13px)} }
@keyframes floatCard2 { 0%,100%{transform:translateY(-2px)} 50%{transform:translateY(-11px)} }
@keyframes floatCard3 { 0%,100%{transform:translateY(-6px)} 50%{transform:translateY(-15px)} }
`;
if (typeof document !== 'undefined' && !document.getElementById('float-card-css')) {
  const s = document.createElement('style');
  s.id = 'float-card-css';
  s.textContent = FLOAT_CSS;
  document.head.appendChild(s);
}

/* ── inline styles mirroring App.css design tokens ── */
const S = {
  section: {
    width: '100%',
    background: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 'clamp(80px, 10vw, 130px) clamp(24px, 6vw, 100px)',
    position: 'relative',
    overflow: 'hidden',
  },
  /* Subtle background radial — same pattern as about-section::before */
  bgLayer: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(47,110,166,0.045) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  /* Top ornamental rule */
  rule: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    width: '120px',
    marginBottom: '18px',
    position: 'relative',
    zIndex: 1,
  },
  ruleLine: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(47,110,166,0.4), transparent)',
  },
  ruleGem: {
    width: '7px',
    height: '7px',
    border: '1.5px solid #2f6ea6',
    transform: 'rotate(45deg)',
    background: 'rgba(47,110,166,0.1)',
    flexShrink: 0,
  },
  eyebrow: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(9px, 0.85vw, 11px)',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
    marginBottom: 'clamp(14px, 2vw, 22px)',
    position: 'relative',
    zIndex: 1,
  },
  headline: {
  fontFamily: "Georgia, 'Times New Roman', Times, serif",
  fontWeight: 300,
  fontSize: 'clamp(38px, 4.5vw, 62px)',
  lineHeight: 1.13,
  color: '#0f2d4a',
  letterSpacing: '-0.015em',
  textAlign: 'center',
  marginBottom: '14px',
  position: 'relative',
  zIndex: 1,
},
  subtext: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(13px, 1.2vw, 15px)',
    color: '#4a6a85',
    letterSpacing: '0.015em',
    lineHeight: 1.65,
    textAlign: 'center',
    maxWidth: '480px',
    marginBottom: 'clamp(48px, 6vw, 72px)',
    position: 'relative',
    zIndex: 1,
  },
  /* Horizontal divider with gem — reused from hero */
  divider: {
    display: 'flex',
    alignItems: 'center',
    width: '180px',
    marginBottom: 'clamp(44px, 5.5vw, 64px)',
    position: 'relative',
    zIndex: 1,
  },
  dividerGem: {
    width: '6px',
    height: '6px',
    border: '1px solid #2f6ea6',
    transform: 'rotate(45deg)',
    margin: '0 10px',
    background: 'rgba(47,110,166,0.12)',
    flexShrink: 0,
  },
  /* Logo grid */
  grid: {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 'clamp(16px, 3vw, 40px)',
  width: '100%',
  maxWidth: '1000px',
  position: 'relative',
  zIndex: 1,
  padding: '0 clamp(24px, 6vw, 100px)',
},
  /* Each logo card */
  card: {
  width: '100%',
  height: 'clamp(110px, 11vw, 150px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(47,110,166,0.11)',
  borderRadius: '4px',
  background: 'rgba(255,255,255,0.85)',
  padding: '24px 28px',
  position: 'relative',
  overflow: 'hidden',
  transition: 'border-color 0.3s, box-shadow 0.3s',
  cursor: 'default',
},
  cardLabel: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(8.5px, 0.78vw, 10px)',
    fontWeight: 500,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#8aaac8',
    transition: 'color 0.3s ease',
  },
  /* Placeholder logo box — replace img tags with real logo files */
  logoBox: {
    width: 'clamp(120px, 14vw, 180px)',
  height: 'clamp(70px, 8vw, 100px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  },
  logoImg: {
    width: '100%',
  height: '100%',
  objectFit: 'contain',
  filter: 'grayscale(1) opacity(0.55)',
  transition: 'filter 0.4s ease',
  },
};

/* ── individual animated logo card ── */
function LogoCard({ src, alt, label, delay, floatIndex }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  /* float durations slightly different per card for organic feel */
  const durations = [3.6, 4.1, 3.8, 4.4];
  const dur = durations[floatIndex % durations.length];

  return (
    <motion.div
      ref={ref}
      style={{
        ...S.card,
        animation: inView
          ? `floatCard${floatIndex} ${dur}s ease-in-out infinite`
          : 'none',
        willChange: 'transform',
      }}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        borderColor: 'rgba(47,110,166,0.28)',
        boxShadow: '0 8px 30px rgba(47,110,166,0.09)',
      }}
      onHoverStart={(e) => {
        const img = e.target.closest('[data-logo-card]')?.querySelector('img');
        if (img) img.style.filter = 'grayscale(0) opacity(0.9)';
        const lbl = e.target.closest('[data-logo-card]')?.querySelector('[data-label]');
        if (lbl) lbl.style.color = '#2f6ea6';
      }}
      onHoverEnd={(e) => {
        const img = e.target.closest('[data-logo-card]')?.querySelector('img');
        if (img) img.style.filter = 'grayscale(1) opacity(0.55)';
        const lbl = e.target.closest('[data-logo-card]')?.querySelector('[data-label]');
        if (lbl) lbl.style.color = '#8aaac8';
      }}
      data-logo-card=""
    >
      {/* Subtle corner accent — top-left */}
      <span style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '28px', height: '28px',
        borderTop: '1.5px solid rgba(47,110,166,0.2)',
        borderLeft: '1.5px solid rgba(47,110,166,0.2)',
        pointerEvents: 'none',
      }} />
      {/* Subtle corner accent — bottom-right */}
      <span style={{
        position: 'absolute',
        bottom: 0, right: 0,
        width: '28px', height: '28px',
        borderBottom: '1.5px solid rgba(47,110,166,0.2)',
        borderRight: '1.5px solid rgba(47,110,166,0.2)',
        pointerEvents: 'none',
      }} />

      <div style={S.logoBox}>
        <img src={src} alt={alt} style={S.logoImg} draggable="false" />
      </div>
      
    </motion.div>
  );
}

/* ── section component — drop this after <BentoOfferings /> ── */
export default function TechnologiesSection() {
  const headlineRef = useRef(null);
  const inView      = useInView(headlineRef, { once: true, margin: '-60px' });

  const logos = [
    { src: '/log1.png', alt: 'Microsoft',  label: 'Microsoft' },
    { src: '/log2.png', alt: 'Oracle',     label: 'Oracle'    },
    { src: '/log3.png', alt: 'Java',       label: 'Java'      },
    { src: '/log4.png', alt: 'SAP',        label: 'SAP'       },
  ];

  return (
    <section style={S.section} aria-labelledby="tech-headline">
      <div style={S.bgLayer} />

      
      {/* ── eyebrow ── */}
      <motion.p
        style={S.eyebrow}
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        ref={headlineRef}
      >
      
      </motion.p>

      {/* ── headline ── */}
      <motion.h2
        id="tech-headline"
        style={S.headline}
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        Technologies <em style={{ fontStyle: 'italic', color: '#1a5d9a', fontWeight: 400 }}>We Work With</em>
      </motion.h2>

      {/* ── sub ── */}
      <motion.p
        style={S.subtext}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        Product development done right, with breakthrough languages,
        frameworks &amp; platforms.
      </motion.p>

      {/* ── logo grid ── */}
      <div style={S.grid}>
        {logos.map((logo, i) => (
          <LogoCard
            key={logo.label}
            src={logo.src}
            alt={logo.alt}
            label={logo.label}
            delay={0.32 + i * 0.11}
            floatIndex={i}
          />
        ))}
      </div>

    </section>
  );
}