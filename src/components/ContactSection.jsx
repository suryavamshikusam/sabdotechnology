
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const offices = [
  {
    city: 'Bengaluru',
    lines: [
      'SABADO Technologies',
      'NO 309, SAI PARAGON MEADOWS,',
      '20TH CROSS, 4TH MAIN,',
      'BROOKEFIELDS, BEML LAYOUT,',
      '60 FEET ROAD, BANGALORE,',
      'KARNATAKA, INDIA, 560037',
    ],
  },
  {
    city: 'Hyderabad',
    lines: [
      '#A 203, Aparna Cyber Life,',
      '23 Kanchi Gachibowli Road,',
      'Serilingampally, Nallagandla',
    ],
  },
  {
    city: 'USA',
    lines: [
      '860, Glenhill Dr,',
      'Fremont, CA – 94539, USA',
    ],
  },
];

const legalItems = [
  { label: 'Privacy Policy',               action: 'privacy' },
  { label: 'Terms & Conditions',           action: 'terms'   },
  { label: 'Refund & Cancellation Policy', action: 'refund'  },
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
    padding: 'clamp(72px, 9vw, 120px) clamp(24px, 6vw, 100px) 0',
    position: 'relative',
    overflow: 'hidden',
  },
  bgGlow: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(47,110,166,0.045) 0%, transparent 65%)',
    pointerEvents: 'none',
  },
  eyebrow: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(9px, 0.85vw, 11px)',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
    marginBottom: '18px',
    position: 'relative',
    zIndex: 1,
  },
  headline: {
    fontFamily: "Georgia, 'Times New Roman', Times, serif",
    fontWeight: 300,
    fontSize: 'clamp(22px, 2.4vw, 36px)',
    lineHeight: 1.18,
    color: '#0f2d4a',
    letterSpacing: '-0.01em',
    textAlign: 'center',
    marginBottom: '18px',
    position: 'relative',
    zIndex: 1,
    maxWidth: '720px',
  },
  subtext: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(13px, 1.1vw, 15px)',
    color: '#4a6a85',
    lineHeight: 1.72,
    textAlign: 'center',
    maxWidth: '680px',
    marginBottom: 'clamp(48px, 6vw, 72px)',
    position: 'relative',
    zIndex: 1,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 'clamp(16px, 2.5vw, 32px)',
    width: '100%',
    maxWidth: '1000px',
    marginBottom: 'clamp(60px, 8vw, 100px)',
    position: 'relative',
    zIndex: 1,
  },
  card: {
    background: '#ffffff',
    border: '1px solid rgba(47,110,166,0.11)',
    borderRadius: '4px',
    padding: 'clamp(28px, 3vw, 40px) clamp(20px, 2.5vw, 32px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  cornerTL: {
    position: 'absolute', top: 0, left: 0,
    width: '22px', height: '22px',
    borderTop: '1.5px solid rgba(47,110,166,0.25)',
    borderLeft: '1.5px solid rgba(47,110,166,0.25)',
    pointerEvents: 'none',
  },
  cornerBR: {
    position: 'absolute', bottom: 0, right: 0,
    width: '22px', height: '22px',
    borderBottom: '1.5px solid rgba(47,110,166,0.25)',
    borderRight: '1.5px solid rgba(47,110,166,0.25)',
    pointerEvents: 'none',
  },
  cardCity: {
    fontFamily: "'Cinzel', serif",
    fontSize: 'clamp(14px, 1.3vw, 17px)',
    fontWeight: 500,
    color: '#1a5d9a',
    letterSpacing: '0.08em',
    marginBottom: '16px',
  },
  cardDivider: {
    width: '32px',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(47,110,166,0.4), transparent)',
    marginBottom: '16px',
  },
  cardLine: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(11.5px, 1vw, 13.5px)',
    color: '#3a5a78',
    lineHeight: 1.75,
    letterSpacing: '0.01em',
  },
  footer: {
    width: '100%',
    borderTop: '1px solid rgba(47,110,166,0.1)',
    padding: 'clamp(24px, 3vw, 36px) clamp(24px, 6vw, 100px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    position: 'relative',
    zIndex: 1,
  },
  socialRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '34px',
    height: '34px',
    borderRadius: '50%',
    border: '1px solid rgba(47,110,166,0.2)',
    color: 'rgba(47,110,166,0.6)',
    textDecoration: 'none',
    fontSize: '15px',
    transition: 'border-color 0.25s, color 0.25s, background 0.25s',
    cursor: 'pointer',
  },
  legalRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 'clamp(16px, 3vw, 36px)',
    flexWrap: 'wrap',
  },
  legalBtn: {
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(10px, 0.9vw, 12px)',
    color: '#6a8aab',
    letterSpacing: '0.04em',
    cursor: 'pointer',
    transition: 'color 0.2s',
    background: 'none',
    border: 'none',
    padding: 0,
  },
  copyright: {
    width: '100%',
    textAlign: 'center',
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
    fontSize: 'clamp(10px, 0.85vw, 12px)',
    color: 'rgba(74,106,133,0.5)',
    letterSpacing: '0.04em',
    paddingBottom: 'clamp(20px, 2.5vw, 28px)',
    position: 'relative',
    zIndex: 1,
  },
};

function IconLinkedIn() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}

export default function ContactSection({ onPrivacyClick, onTermsClick, onRefundClick }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  function handleLegal(action) {
    if (action === 'privacy') onPrivacyClick?.();
    if (action === 'terms')   onTermsClick?.();
    if (action === 'refund')  onRefundClick?.();
  }

  // Configured social media links array
  const socialLinks = [
    {
      id: 'linkedin',
      icon: <IconLinkedIn />,
      href: 'https://www.linkedin.com/company/sabado-technologies/',
      target: '_blank',
      rel: 'noopener noreferrer'
    },
    {
      id: 'instagram',
      icon: <IconInstagram />,
      href: '#',
      onClick: (e) => e.preventDefault()
    }
  ];

  return (
    <section style={S.section} id="contact-us" aria-labelledby="contact-headline" ref={ref}>
      <div style={S.bgGlow} />

      <motion.p
        style={S.eyebrow}
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        Contact Us
      </motion.p>

      <motion.h2
        id="contact-headline"
        style={S.headline}
        initial={{ opacity: 0, y: 22 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        Reach out to us for{' '}
        <em style={{ fontStyle: 'italic', color: '#1a5d9a', fontWeight: 400 }}>
          Enquiries, Collaborations, or Careers
        </em>
      </motion.h2>

      <motion.p
        style={S.subtext}
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      >
        We are always interested in looking at possibilities together. If you have
        any questions or would like general information, please do not hesitate to
        contact us. We are happy to talk to you.
      </motion.p>

      <div style={S.grid}>
        {offices.map((o, i) => (
          <motion.div
            key={o.city}
            style={S.card}
            initial={{ opacity: 0, y: 36 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.26 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={S.cornerTL} />
            <span style={S.cornerBR} />
            <p style={S.cardCity}>{o.city}</p>
            <span style={S.cardDivider} />
            <div>
              {o.lines.map((line, j) => (
                <p key={j} style={S.cardLine}>{line}</p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <footer style={S.footer}>
        <div style={S.socialRow}>
          {socialLinks.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target={s.target}
              rel={s.rel}
              onClick={s.onClick}
              style={S.socialLink}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(47,110,166,0.5)';
                e.currentTarget.style.color = '#2f6ea6';
                e.currentTarget.style.background = 'rgba(47,110,166,0.06)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(47,110,166,0.2)';
                e.currentTarget.style.color = 'rgba(47,110,166,0.6)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <div style={S.legalRow}>
          {legalItems.map(({ label, action }) => (
            <button
              key={label}
              style={S.legalBtn}
              type="button"
              onClick={() => handleLegal(action)}
              onMouseEnter={e => e.currentTarget.style.color = '#2f6ea6'}
              onMouseLeave={e => e.currentTarget.style.color = '#6a8aab'}
            >
              {label}
            </button>
          ))}
        </div>
      </footer>

      <p style={S.copyright}>Copyright © 2026 – SABADO Technologies Pvt Ltd</p>
    </section>
  );
}