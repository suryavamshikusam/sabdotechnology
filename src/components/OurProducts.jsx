import React from 'react';

// Accept the functional click trigger prop passed from your main App.js component layer
const OurProducts = ({ onRingPeClick }) => {
  
  // Accessibility handler allowing keyboard/screen-reader navigation to fire the event with Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onRingPeClick) {
      onRingPeClick();
    }
  };

  return (
    <section id="our-products">

      <style>{`
        #our-products {
          width: 100%;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: clamp(80px, 10vw, 120px) 24px 80px;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        #our-products::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(47,110,166,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(47,110,166,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        #our-products::after {
          content: '';
          position: absolute;
          top: 32px; left: 32px;
          width: 32px; height: 32px;
          border-top: 1.5px solid rgba(47,110,166,0.25);
          border-left: 1.5px solid rgba(47,110,166,0.25);
          pointer-events: none;
        }

        .op-corner-br {
          position: absolute;
          bottom: 32px; right: 32px;
          width: 32px; height: 32px;
          border-bottom: 1.5px solid rgba(47,110,166,0.25);
          border-right: 1.5px solid rgba(47,110,166,0.25);
          pointer-events: none;
        }

        .op-title-wrap {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justifyContent: center;
          width: 100%;
          margin-bottom: clamp(60px, 8vw, 100px);
        }

        .op-title {
          font-family: Georgia, 'Times New Roman', serif;
          font-weight: 300;
          font-size: clamp(28px, 4vw, 52px);
          color: #0f2d4a;
          letter-spacing: -0.015em;
          line-height: 1;
          margin: 0 0 16px;
          text-align: center;
          width: 100%;
          display: block;
        }

        .op-title em {
          font-style: italic;
          font-weight: 400;
          color: #1a5d9a;
        }

        .op-title-rule {
          display: flex;
          align-items: center;
          justifyContent: center;
          gap: 10px;
          width: clamp(160px, 20vw, 280px);
        }

        .op-title-rule__line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(47,110,166,0.35), transparent);
        }

        .op-title-rule__gem {
          width: 5px; height: 5px;
          border: 1px solid #2f6ea6;
          transform: rotate(45deg);
          background: rgba(47,110,166,0.15);
          flex-shrink: 0;
        }

        .op-row {
  display: flex;
  align-items: center;
  /* 🎯 Crucial fix: horizontally center aligns all flex child items inside the container parent */
  justify-content: center; 
  gap: clamp(60px, 10vw, 160px);
  flex-wrap: wrap;
  width: 100%;
  max-width: 1200px; /* Prevents cards from breaking too far apart on wide desktop monitors */
  margin: 0 auto;    /* Centers the entire row bounding box block horizontally */
  position: relative;
  z-index: 1;
}

.op-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; /* Ensures inner phone image and label stay dead center */
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
  filter: drop-shadow(0 8px 24px rgba(0,0,0,0.10));
  outline: none;
}

        .op-divider {
          width: 1px;
          height: clamp(200px, 28vw, 380px);
          background: repeating-linear-gradient(
            to bottom,
            rgba(47,110,166,0.18) 0px,
            rgba(47,110,166,0.18) 6px,
            transparent 6px,
            transparent 14px
          );
          flex-shrink: 0;
        }


        .op-card:hover {
          transform: scale(1.06) translateY(-10px);
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.15));
        }

        /* 🎯 Added a clean custom pointer option specifically on your RingPe trigger card layout */
        .op-card-clickable {
          cursor: pointer;
        }

        .op-card-clickable:focus-visible {
          transform: scale(1.06) translateY(-10px);
          filter: drop-shadow(0 20px 40px rgba(26, 110, 245, 0.2));
        }

        .op-card__img {
          display: block;
          width: clamp(150px, 15vw, 210px);
          height: auto;
          object-fit: contain;
        }

        .op-card__name {
          font-family: 'Cinzel', serif;
          font-size: clamp(10px, 0.9vw, 12px);
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2f6ea6;
          margin: 14px 0 0;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.3s ease 0.05s, transform 0.35s cubic-bezier(0.22,1,0.36,1) 0.05s;
          text-align: center;
        }

        .op-card:hover .op-card__name, .op-card-clickable:focus-visible .op-card__name { 
          opacity: 1; 
          transform: translateY(0); 
        }

        @media (max-width: 700px) { .op-divider { display: none; } }
      `}</style>

      <div className="op-corner-br" />

      <div className="op-title-wrap">
        <h2 className="op-title">Our <em>Products</em></h2>
        <div className="op-title-rule">
          <span className="op-title-rule__line" />
          <span className="op-title-rule__gem" />
          <span className="op-title-rule__line" />
        </div>
      </div>

      <div className="op-row">
        {/* Left Side: dtsSupplyChain Project Card */}
        <a 
          href="https://dts-beige.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="op-card" 
          aria-label="dtsSupplyChain"
        >
          <img src="/dts.png" alt="dtsSupplyChain" className="op-card__img" draggable="false" />
          <p className="op-card__name">dtsSupplyChain</p>
        </a>

        <div className="op-divider" />

        {/* Right Side: RingPe Project Card triggering cross-workspace full screen frame overlay */}
        <a 
          href="https://ringpe.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="op-card op-card-clickable" 
          aria-label="Open RingPe Experience Platform"
        >
          <img src="/ringpe.png" alt="RingPe" className="op-card__img" draggable="false" />
          <p className="op-card__name" style={{ color: '#1a6ef5' }}>RingPe</p>
        </a>
      </div>

    </section>
  );
};

export default OurProducts;