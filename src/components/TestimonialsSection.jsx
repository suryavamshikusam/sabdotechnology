import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Chirly Winston',
    role: 'Analyst',
    company: 'UST Global',
    initials: 'CW',
    quote:
      'Our firm has been working with Sabado for over 4 years. We are extremely pleased with the service that we\'ve received from the entire team. They take the time necessary to understand our business needs and consistently deliver quality products.',
  },
];

const S = {
  section: {
    width: '100%',
    minHeight: '100vh',
    background: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(80px, 10vw, 130px) clamp(24px, 6vw, 100px)',
    position: 'relative',
    overflow: 'hidden',
  },
  bgLayer: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(47,110,166,0.045) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  inner: {
    width: '100%',
    maxWidth: '1100px',
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(48px, 7vw, 100px)',
    position: 'relative',
    zIndex: 1,
  },
  leftCol: {
    flex: '0 0 38%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  eyebrow: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(9px, 0.85vw, 11px)',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
    marginBottom: '18px',
  },
  headline: {
    fontFamily: "Georgia, 'Times New Roman', Times, serif",
    fontWeight: 300,
    fontSize: 'clamp(32px, 3.8vw, 54px)',
    lineHeight: 1.13,
    color: '#0f2d4a',
    letterSpacing: '-0.015em',
    marginBottom: '22px',
  },
  dividerLine: {
    display: 'block',
    width: '56px',
    height: '2px',
    background: 'linear-gradient(90deg, #2f6ea6, rgba(47,110,166,0.2))',
    borderRadius: '2px',
    marginBottom: '22px',
  },
  subtext: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(13px, 1.2vw, 15px)',
    color: '#4a6a85',
    lineHeight: 1.72,
    maxWidth: '360px',
  },
  rightCol: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  card: {
    background: '#ffffff',
    border: '1px solid rgba(47,110,166,0.13)',
    borderRadius: '4px',
    padding: 'clamp(28px, 3vw, 44px)',
    position: 'relative',
    overflow: 'hidden',
  },
  quoteIcon: {
    fontFamily: "Georgia, serif",
    fontSize: '72px',
    lineHeight: 1,
    color: 'rgba(47,110,166,0.1)',
    position: 'absolute',
    top: '12px',
    left: '24px',
    userSelect: 'none',
    pointerEvents: 'none',
  },
  quoteText: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(13px, 1.2vw, 15.5px)',
    color: '#3a5a78',
    lineHeight: 1.78,
    marginBottom: '28px',
    position: 'relative',
    zIndex: 1,
    fontStyle: 'italic',
  },
  authorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    borderTop: '1px solid rgba(47,110,166,0.1)',
    paddingTop: '20px',
  },
  avatar: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #2f6ea6 0%, #1a5d9a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 4px 14px rgba(47,110,166,0.25)',
  },
  avatarText: {
    fontFamily: "'Cinzel', serif",
    fontSize: '13px',
    fontWeight: 500,
    color: '#ffffff',
    letterSpacing: '0.05em',
  },
  authorName: {
    fontFamily: "Georgia, 'Times New Roman', Times, serif",
    fontSize: 'clamp(14px, 1.2vw, 16px)',
    fontWeight: 400,
    color: '#0f2d4a',
    marginBottom: '2px',
  },
  authorRole: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(11px, 0.95vw, 13px)',
    color: '#6a8aab',
    letterSpacing: '0.02em',
  },
  /* corner accents */
  cornerTL: {
    position: 'absolute', top: 0, left: 0,
    width: '24px', height: '24px',
    borderTop: '1.5px solid rgba(47,110,166,0.2)',
    borderLeft: '1.5px solid rgba(47,110,166,0.2)',
    pointerEvents: 'none',
  },
  cornerBR: {
    position: 'absolute', bottom: 0, right: 0,
    width: '24px', height: '24px',
    borderBottom: '1.5px solid rgba(47,110,166,0.2)',
    borderRight: '1.5px solid rgba(47,110,166,0.2)',
    pointerEvents: 'none',
  },
};

export default function TestimonialsSection() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section style={S.section} aria-labelledby="testimonials-headline">
      <div style={S.bgLayer} />

      <div style={S.inner} ref={ref}>

        {/* ── LEFT ── */}
        <motion.div
          style={S.leftCol}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <p style={S.eyebrow}>Testimonials</p>
          <h2 id="testimonials-headline" style={S.headline}>
            Our Customers<br />
            <em style={{ fontStyle: 'italic', color: '#1a5d9a', fontWeight: 400 }}>Feedback</em>
          </h2>
          <span style={S.dividerLine} />
          <p style={S.subtext}>
            We are a team of diverse individuals who value inclusivity and
            create meaningful connections so we can win together.
          </p>
        </motion.div>

        {/* ── RIGHT ── */}
        <div style={S.rightCol}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              style={S.card}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.18 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <span style={S.cornerTL} />
              <span style={S.cornerBR} />
              <div style={S.quoteIcon}>"</div>
              <p style={S.quoteText}>{t.quote}</p>
              <div style={S.authorRow}>
                <div style={S.avatar}>
                  <span style={S.avatarText}>{t.initials}</span>
                </div>
                <div>
                  <p style={S.authorName}>{t.name}</p>
                  <p style={S.authorRole}>{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}