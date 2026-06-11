import TechnologiesSection from './components/TechnologiesSection';
import ClientsSection from './components/ClientsSection';
import TestimonialsSection from './components/TestimonialsSection';
import OurProducts from './components/OurProducts.jsx';
import ContactSection from './components/ContactSection';
import BentoOfferings from './components/BentoOfferings';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';
import RefundPolicy from './components/RefundPolicy';
import { useCallback, useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { StarsBackground } from './components/ui/Stars';
import * as THREE from 'three';
import './App.css';

const navTabs = [
  { label: 'Home',         href: 'home' },
  { label: 'About Us',     href: 'about' },
  { label: 'Our Services', href: 'our-services' },
  { label: 'Our Clients',  href: 'our-clients' },
  { label: 'Our Products', href: 'our-products' },
  { label: 'Contact Us',   href: 'contact-us' },
  { label: 'Login',        href: null },
];

const pillars = [
  'Intelligent, Scalable & Affordable ERP Solutions',
  'Custom Applications & Platforms Using Emerging Tech',
  'Human-Centric Approach in Solving Problems',
];

const aboutStats = [
  { value: '10+', label: 'Years Delivering IT Solutions' },
  { value: '50+', label: 'Years Combined Experience' },
  { value: '200+', label: 'Projects Delivered' },
];

const aboutBullets = [
  'IT solutions across industries for over a decade',
  '50+ years of combined experience',
  'Award-winning and industry-recognised subject matter experts',
];

const HEADER_H = 66;

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function EarthMesh({ mouseVel }) {
  const meshRef  = useRef(null);
  const cloudRef = useRef(null);
  const velRef   = useRef({ x: 0, y: 0 });

  const earthTex = useLoader(THREE.TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
  const bumpTex  = useLoader(THREE.TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg');
  const specTex  = useLoader(THREE.TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg');
  const cloudTex = useLoader(THREE.TextureLoader, 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png');

  useFrame((_, delta) => {
    const AUTO_SPEED = 0.06, MAX_MOUSE = 0.5;
    if (mouseVel.current.active) {
      const tx = Math.max(-MAX_MOUSE, Math.min(MAX_MOUSE, mouseVel.current.x * 0.6));
      const ty = Math.max(-MAX_MOUSE, Math.min(MAX_MOUSE, mouseVel.current.y * 0.3));
      velRef.current.y += (tx - velRef.current.y) * 0.06;
      velRef.current.x += (ty - velRef.current.x) * 0.06;
    } else {
      velRef.current.y += (AUTO_SPEED - velRef.current.y) * 0.03;
      velRef.current.x += (0 - velRef.current.x) * 0.03;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += velRef.current.y * delta;
      meshRef.current.rotation.x = Math.max(-0.3, Math.min(0.3,
        meshRef.current.rotation.x + velRef.current.x * delta));
    }
    if (cloudRef.current) cloudRef.current.rotation.y += velRef.current.y * delta * 0.7;
  });

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial map={earthTex} bumpMap={bumpTex} bumpScale={0.06}
          specularMap={specTex} specular={new THREE.Color(0x88bbcc)} shininess={40} />
      </mesh>
      <mesh ref={cloudRef}>
        <sphereGeometry args={[2.04, 64, 64]} />
        <meshPhongMaterial map={cloudTex} transparent opacity={0.5} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.13, 64, 64]} />
        <meshPhongMaterial color={new THREE.Color(0x4499ff)} transparent opacity={0.10}
          side={THREE.FrontSide} depthWrite={false} />
      </mesh>
    </>
  );
}

function GlobeScene({ mouseVel }) {
  return (
    <>
      <ambientLight intensity={1.2} />
      <pointLight position={[6, 3, 5]}    intensity={5.0} color="#ffffff" />
      <pointLight position={[0, 5, 3]}    intensity={2.0} color="#ddeeff" />
      <pointLight position={[-5, -3, -4]} intensity={0.8} color="#4466ff" />
      <Suspense fallback={null}><EarthMesh mouseVel={mouseVel} /></Suspense>
    </>
  );
}

function FadeUp({ children, delay = 0, x = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function GlobalSection({ mouseVel, handleGlobeMouseMove, handleGlobeMouseLeave }) {
  return (
    <section className="global-section" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <StarsBackground
          style={{ width: '100%', height: '100%' }}
          starColor="rgba(180,210,255,0.8)"
          speed={70}
          factor={0.03}
        />
      </div>
      <div
        className="global-globe-col"
        onMouseMove={handleGlobeMouseMove}
        onMouseLeave={handleGlobeMouseLeave}
      >
        <div className="single-orbit-overlay">
          <svg viewBox="0 0 500 500" className="rotating-svg-track">
            <defs>
              <path
                id="singleOuterTrack"
                d="M 250,250 m -230,0 a 230,230 0 1,1 460,0 a 230,230 0 1,1 -460,0"
                fill="none"
              />
            </defs>
            <text className="orbit-text-style">
              <textPath href="#singleOuterTrack" startOffset="16.66%" textAnchor="middle">100+ HAPPY CUSTOMERS</textPath>
              <textPath href="#singleOuterTrack" startOffset="50%"     textAnchor="middle">10+ PARTNERS</textPath>
              <textPath href="#singleOuterTrack" startOffset="83.33%"  textAnchor="middle">9+ YEARS EXPERIENCE</textPath>
            </text>
          </svg>
        </div>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <GlobeScene mouseVel={mouseVel} />
        </Canvas>
      </div>
      <div className="global-text-col">
        <h2 className="global-headline">
          Local Presence,<br />Global Reach,<br /><em>since 2014</em>
        </h2>
        <p className="global-body">
          We believe in finding the best solution for our clients, regardless of the
          technology. Our partnerships enable us to deliver specialised expertise that
          makes an impact. We're always looking for new, innovative partners to help
          our clients achieve remarkable results.
        </p>
        <button className="global-cta" type="button" onClick={() => scrollTo('our-services')}>
          Explore Our Offerings <span className="global-cta__arrow">→</span>
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [introEnding, setIntroEnding]   = useState(false);
  const [introExiting, setIntroExiting] = useState(false);
  const [introDone, setIntroDone]       = useState(false);
  const [settled, setSettled]           = useState(false);
  const [heroReady, setHeroReady]       = useState(false);
  const [activeTab, setActiveTab]       = useState('Home');
  const [showPrivacy, setShowPrivacy]   = useState(false);
  const [showTerms, setShowTerms]       = useState(false);
  const [showRefund, setShowRefund]     = useState(false);

  // Cross-Workspace Overlay state parameter targeting localized Port 3001
  const [showRingPe, setShowRingPe]     = useState(false); 

  const [brandVisible, setBrandVisible]   = useState(false);
  const [brandSettling, setBrandSettling] = useState(false);
  const [brandSettled, setBrandSettled]   = useState(false);
  const [brandHidden, setBrandHidden]     = useState(false);
  const [brandStyle, setBrandStyle]       = useState({});

  const brandRef = useRef(null);
  const mouseVel = useRef({ x: 0, y: 0, active: false });
  const scrollBeforeOverlay = useRef(0);

  // 🛰️ Cross-Origin Window Listener to secure multi-project messaging boundaries
  useEffect(() => {
    const handleIframeMessage = (event) => {
      if (event.origin !== "http://localhost:3001") return;
      
      if (event.data === "CLOSE_RINGPE_OVERLAY") {
        setShowRingPe(false);
        const savedY = scrollBeforeOverlay.current;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'instant' });
        }));
      }
    };

    window.addEventListener("message", handleIframeMessage);
    return () => window.removeEventListener("message", handleIframeMessage);
  }, []);

  useEffect(() => {
    if (introDone || showPrivacy || showTerms || showRefund || showRingPe) return;
    window.scrollTo(0, 0);
    document.body.style.position = 'fixed';
    document.body.style.top      = '0';
    document.body.style.left     = '0';
    document.body.style.right    = '0';
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.position = '';
      document.body.style.top      = '';
      document.body.style.left     = '';
      document.body.style.right    = '';
      document.body.style.overflow = '';
    };
  }, [introDone, showPrivacy, showTerms, showRefund, showRingPe]);

  useEffect(() => {
    if (!introDone) return;
    const sectionIds = ['home', 'about', 'our-services', 'our-clients', 'our-products', 'contact-us'];    
    const observers = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const match = navTabs.find(t => t.href === id);
            if (match) setActiveTab(match.label);
          }
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(obs => obs.disconnect());
  }, [introDone]);

  useEffect(() => {
    if (!introEnding) return;
    const t = setTimeout(() => setBrandVisible(true), 160);
    return () => clearTimeout(t);
  }, [introEnding]);

  useEffect(() => {
    if (!introExiting) return;
    const t = setTimeout(() => setIntroDone(true), 2400);
    return () => clearTimeout(t);
  }, [introExiting]);

  useEffect(() => {
    if (!introDone) return;
    const el = brandRef.current;
    if (!el) return;
    const rect        = el.getBoundingClientRect();
    const headerPad   = Math.min(32, Math.max(16, window.innerWidth * 0.025));
    const scaleTarget = 44 / 160;
    const targetTop   = (HEADER_H - rect.height * scaleTarget) / 2;
    const targetLeft  = headerPad;
    el.style.top             = `${window.innerHeight / 2 - rect.height / 2}px`;
    el.style.left            = `${window.innerWidth  / 2 - rect.width  / 2}px`;
    el.style.transform       = 'scale(1)';
    el.style.transformOrigin = 'left top';
    void el.offsetHeight;
    setBrandSettling(true);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setBrandStyle({
        top: `${targetTop}px`, left: `${targetLeft}px`,
        transform: `scale(${scaleTarget})`, transformOrigin: 'left top',
      });
    }));
    setSettled(true);
    setHeroReady(true);
    document.body.style.position = '';
    document.body.style.top      = '';
    document.body.style.left     = '';
    document.body.style.right    = '';
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    const t1 = setTimeout(() => {
      setBrandSettled(true);
      setTimeout(() => setBrandHidden(true), 400);
    }, 1200);
    return () => clearTimeout(t1);
  }, [introDone]);

  const finishIntro = useCallback(() => {
    setIntroEnding(true);
    setIntroExiting(true);
  }, []);

  const handleGlobeMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseVel.current = {
      x: ((e.clientX - rect.left) / rect.width  - 0.5) * 4,
      y: ((e.clientY - rect.top)  / rect.height - 0.5) * 2,
      active: true,
    };
  }, []);

  const handleGlobeMouseLeave = useCallback(() => {
    mouseVel.current = { x: 0, y: 0, active: false };
  }, []);

  const handleBack = useCallback((setter) => () => {
    setter(false);
    const savedY = scrollBeforeOverlay.current;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      window.scrollTo(0, savedY);
    }));
  }, []);

  const handleOpenRingPe = useCallback(() => {
    scrollBeforeOverlay.current = window.scrollY;
    setShowRingPe(true);
  }, []);

  const overlayStyle = { position: 'fixed', inset: 0, zIndex: 500, overflowY: 'auto', background: '#fff', isolation: 'isolate' };

  return (
    <>
      {showPrivacy && (
        <div style={overlayStyle}>
          <PrivacyPolicy onBack={handleBack(setShowPrivacy)} />
        </div>
      )}
      {showTerms && (
        <div style={overlayStyle}>
          <TermsAndConditions onBack={handleBack(setShowTerms)} />
        </div>
      )}
      {showRefund && (
        <div style={overlayStyle}>
          <RefundPolicy onBack={handleBack(setShowRefund)} />
        </div>
      )}

      {/* 🌐 Full-Screen Interactive Iframe Context */}
      {showRingPe && (
        <div style={{ ...overlayStyle, background: "#fff", overflow: "hidden" }}>
          <iframe 
            src="http://localhost:3001" 
            title="RingPe Core Experience Canvas"
            style={{ width: "100%", height: "100%", border: "none", display: "block" }}
          />
        </div>
      )}

      <header className={`site-header ${settled ? 'site-header--settled' : ''}`}>
        <div className={`header-brand ${brandHidden ? 'header-brand--visible' : ''}`}>
          <div className="logo-wrapper logo-wrapper--sm">
            <img src="/logo.png" alt="ST Logo" draggable="false" />
          </div>
          <div className="company-img-wrapper company-img-wrapper--sm">
            <img src="/company.png" alt="Sabado Technologies" className="company-img" draggable="false" />
          </div>
        </div>
        <nav className="nav-tabs" aria-label="Main navigation">
          {navTabs.map((tab) => (
            <button
              className={`nav-tab${activeTab === tab.label ? ' active' : ''}`}
              type="button"
              key={tab.label}
              onClick={() => { if (!tab.href) return; scrollTo(tab.href); }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div
        ref={brandRef}
        className={[
          'brand-row',
          brandVisible  ? 'brand-visible'  : '',
          brandSettling ? 'brand-settling' : '',
          brandSettled  ? 'brand-settled'  : '',
          brandHidden   ? 'brand-hidden'   : '',
        ].join(' ')}
        style={brandStyle}
        aria-label="Sabado Technologies"
      >
        <div className="logo-wrapper"><img src="/logo.png" alt="ST Logo" draggable="false" /></div>
        <div className="company-img-wrapper">
          <img src="/company.png" alt="Sabado Technologies" className="company-img" draggable="false" />
        </div>
      </div>

      <div
        className={[
          'intro-video-layer',
          introEnding  ? 'intro-ending'  : '',
          introExiting ? 'intro-exiting' : '',
          introDone    ? 'intro-complete': '',
        ].join(' ')}
        aria-hidden={introDone}
        onClick={finishIntro} 
        style={{ cursor: 'pointer' }}
      >
        <video
          className="intro-video"
          src="/sabadovideo.mov"
          autoPlay muted playsInline
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration && v.duration - v.currentTime < 2) setIntroEnding(true);
          }}
          onEnded={finishIntro}
          onError={finishIntro}
        />
        <button className="intro-skip" type="button" onClick={finishIntro}>Skip</button>
      </div>

      <main>
        <section className="hero-section" id="home">
          <div className={`hero-content ${heroReady ? 'hero-content--visible' : ''}`}>
            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              <span className="eyebrow-text">Sabado Technologies Private Limited</span>
              <span className="eyebrow-line" />
            </div>
            <h1 className="hero-headline">
              Co-create Your<br />
              <em>Digital Transformation</em><br />
              Journey With Sabado
            </h1>
            <p className="hero-sub">
              We aim to help businesses innovate, compete, and win in a digital-first world.
            </p>
            <div className="hero-divider"><span className="divider-gem" /></div>
            <ul className="hero-pillars">
              {pillars.map((p, i) => (
                <li key={p} className="pillar-item" style={{ '--delay': `${i * 0.13 + 0.08}s` }}>
                  <span className="pillar-bullet" /><span>{p}</span>
                </li>
              ))}
            </ul>
            <button className="know-more-btn" type="button" onClick={() => scrollTo('our-services')}>
              Know More <span className="know-more-arrow">→</span>
            </button>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-rule">
            <span className="about-rule__line" />
            <span className="about-rule__gem" />
            <span className="about-rule__line" />
          </div>
          <FadeUp>
            <p className="about-eyebrow">About Us</p>
          </FadeUp>
          <div className="about-inner">
            <div className="about-text-col">
              <FadeUp delay={0.08}>
                <h2 className="about-headline">
                  Impactful Solutions<br />for <em>Visionary Enterprises</em>
                </h2>
              </FadeUp>
              <FadeUp delay={0.18}>
                <p className="about-body">
                  Sabado Technologies, headquartered in Bengaluru, India, is an Information
                  Technology company that offers innovative, agile, customer-centric, and
                  cost-effective solutions.
                </p>
              </FadeUp>
              <FadeUp delay={0.22}>
                <div className="about-divider"><span className="about-divider__line" /></div>
              </FadeUp>
              <ul className="about-bullets">
                {aboutBullets.map((b, i) => (
                  <motion.li
                    key={b}
                    className="about-bullet-item"
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="about-bullet-check" aria-hidden="true">✓</span>
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
              <FadeUp delay={0.55}>
                <button className="about-cta" type="button" onClick={() => scrollTo('our-services')}>
                  Explore Our Offerings <span className="about-cta__arrow">→</span>
                </button>
              </FadeUp>
              <div className="about-stats">
                {aboutStats.map((s, i) => (
                  <motion.div
                    className="about-stat"
                    key={s.label}
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.62 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="about-stat__value">{s.value}</span>
                    <span className="about-stat__label">{s.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              className="about-video-col"
              initial={{ opacity: 0, x: 80, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <video className="about-plain-video" src="/scrollvideo.mp4" autoPlay loop muted playsInline />
            </motion.div>
          </div>
        </section>

        <GlobalSection
          mouseVel={mouseVel}
          handleGlobeMouseMove={handleGlobeMouseMove}
          handleGlobeMouseLeave={handleGlobeMouseLeave}
        />

        <BentoOfferings />
        <TechnologiesSection />
        <ClientsSection />
        
        <OurProducts onRingPeClick={handleOpenRingPe} />
        
        <TestimonialsSection />
        <ContactSection
          onPrivacyClick={() => { scrollBeforeOverlay.current = window.scrollY; setShowPrivacy(true); }}
          onTermsClick={() => { scrollBeforeOverlay.current = window.scrollY; setShowTerms(true); }}
          onRefundClick={() => { scrollBeforeOverlay.current = window.scrollY; setShowRefund(true); }}
        />
      </main>
    </>
  );
}