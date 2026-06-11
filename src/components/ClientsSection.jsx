import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── inject carousel keyframes once ── */
const CAROUSEL_CSS = `
@keyframes scrollLeft {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes scrollRight {
  0%   { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}
.carousel-track-left  { animation: scrollLeft  28s linear infinite; }
.carousel-track-right { animation: scrollRight 32s linear infinite; }
.carousel-track-left:hover,
.carousel-track-right:hover { animation-play-state: paused; }
`;
if (typeof document !== 'undefined' && !document.getElementById('clients-carousel-css')) {
  const s = document.createElement('style');
  s.id = 'clients-carousel-css';
  s.textContent = CAROUSEL_CSS;
  document.head.appendChild(s);
}

const clients = Array.from({ length: 16 }, (_, i) => ({
  src: `/c${i + 1}.png`,
  alt: `Client ${i + 1}`,
}));

/* Split into two rows of 8 */
const row1 = clients.slice(0, 8);
const row2 = clients.slice(8, 16);

const S = {
  section: {
    width: '100%',
    minHeight: '100vh',
    background: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(80px, 10vw, 130px) 0',
    position: 'relative',
    overflow: 'hidden',
  },
  bgLayer: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(47,110,166,0.04) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  eyebrow: {
  fontFamily: "'Cinzel', serif",
  fontSize: 'clamp(13px, 1.2vw, 16px)',
  fontWeight: 500,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: '#2f6ea6',
  marginBottom: 'clamp(12px, 1.5vw, 18px)',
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
    padding: '0 clamp(24px, 6vw, 100px)',
  },
  subtext: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(13px, 1.2vw, 15px)',
    color: '#4a6a85',
    letterSpacing: '0.015em',
    lineHeight: 1.65,
    textAlign: 'center',
    maxWidth: '560px',
    marginBottom: 'clamp(52px, 7vw, 80px)',
    position: 'relative',
    zIndex: 1,
    padding: '0 clamp(24px, 6vw, 100px)',
  },
  /* carousel wrapper — full width, clips overflow */
  carouselWrapper: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 'clamp(16px, 2vw, 28px)',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 1,
    /* fade edges */
    WebkitMaskImage:
      'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
    maskImage:
      'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
  },
  /* inner scrolling track — doubled for seamless loop */
  track: {
    display: 'flex',
    gap: 'clamp(16px, 2vw, 28px)',
    width: 'max-content',
  },
  /* individual logo card */
  card: {
  flexShrink: 0,
  width: 'clamp(200px, 18vw, 260px)',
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
  logoImg: {
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'contain',
  filter: 'none',
  transition: 'filter 0.35s ease',
  display: 'block',
},
};

function CarouselRow({ items, direction }) {
  /* Double items for seamless infinite loop */
  const doubled = [...items, ...items];
  const cls = direction === 'left' ? 'carousel-track-left' : 'carousel-track-right';

  return (
    <div style={S.track} className={cls}>
      {doubled.map((c, i) => (
        <div
          key={i}
          style={S.card}
          onMouseEnter={e => {
  e.currentTarget.style.borderColor = 'rgba(47,110,166,0.3)';
  e.currentTarget.style.boxShadow   = '0 6px 24px rgba(47,110,166,0.1)';
}}
onMouseLeave={e => {
  e.currentTarget.style.borderColor = 'rgba(47,110,166,0.11)';
  e.currentTarget.style.boxShadow   = 'none';
}}
        >
          {/* corner accents */}
          <span style={{
            position:'absolute', top:0, left:0,
            width:'20px', height:'20px',
            borderTop:'1.5px solid rgba(47,110,166,0.18)',
            borderLeft:'1.5px solid rgba(47,110,166,0.18)',
            pointerEvents:'none',
          }} />
          <span style={{
            position:'absolute', bottom:0, right:0,
            width:'20px', height:'20px',
            borderBottom:'1.5px solid rgba(47,110,166,0.18)',
            borderRight:'1.5px solid rgba(47,110,166,0.18)',
            pointerEvents:'none',
          }} />
          <img src={c.src} alt={c.alt} style={S.logoImg} draggable="false" />
        </div>
      ))}
    </div>
  );
}

export default function ClientsSection() {
  const headlineRef = useRef(null);
  const inView      = useInView(headlineRef, { once: true, margin: '-60px' });

  return (
    <section style={S.section} id="our-clients" aria-labelledby="clients-headline">
      <div style={S.bgLayer} />

      <motion.p
        style={S.eyebrow}
        ref={headlineRef}
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Our Clients
      </motion.p>

      <motion.h2
        id="clients-headline"
        style={S.headline}
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        Trusted by <em style={{ fontStyle:'italic', color:'#1a5d9a', fontWeight:400 }}>Industry Leaders</em>
      </motion.h2>

      <motion.p
        style={S.subtext}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        Fortune 500, mid-size enterprises, innovative startups — all trust us to
        deliver on their mission-critical digital initiatives.
      </motion.p>

      <motion.div
        style={S.carouselWrapper}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <CarouselRow items={row1} direction="left"  />
        <CarouselRow items={row2} direction="right" />
      </motion.div>
    </section>
  );
}