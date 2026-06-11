
import { useEffect } from 'react';

const sections = [
  {
    num: '01',
    title: 'Personal Information We Collect',
    content: [
      {
        subtitle: 'Account Information',
        text: 'When you create an account with us, we collect information associated with your account, including your name, contact information, account credentials and transaction history.',
      },
      {
        subtitle: 'User Content',
        text: 'When you use our Services, we collect Personal Information that is included in the input, file uploads, or feedback that you provide to our Services.',
      },
      {
        subtitle: 'Communication Information',
        text: 'If you communicate with us, we collect your name, contact information, and the contents of any messages you send.',
      },
      {
        subtitle: 'Technical Information',
        text: 'When you visit, use, or interact with the Services, we automatically receive log data (IP address, browser type, request date/time), usage data, device information, and cookies.',
      },
    ],
  },
  {
    num: '02',
    title: 'How We Use Personal Information',
    bullets: [
      'To provide, administer, maintain and/or analyze the Services',
      'To improve our Services and conduct research',
      'To communicate with you, including service updates and events',
      'To develop new programs and services',
      'To prevent fraud, criminal activity, or misuse of our Services',
      'To carry out business transfers',
      'To comply with legal obligations and protect our rights',
    ],
  },
  {
    num: '03',
    title: 'Disclosure of Personal Information',
    content: [
      {
        subtitle: 'Vendors & Service Providers',
        text: 'We may provide Personal Information to vendors including hosting, customer service, cloud services, email, and analytics providers who process data only per our instructions.',
      },
      {
        subtitle: 'Business Transfers',
        text: 'In strategic transactions, reorganization, or bankruptcy, your Personal Information may be disclosed in diligence processes and transferred to a successor or affiliate.',
      },
      {
        subtitle: 'Legal Requirements',
        text: 'We may share your information with government authorities or third parties when required by law, to protect our rights, detect fraud, or protect the safety of our users.',
      },
      {
        subtitle: 'Affiliates',
        text: 'We may disclose Personal Information to our affiliates, who will use it in a manner consistent with this Privacy Policy.',
      },
    ],
  },
  {
    num: '04',
    title: 'Your Rights',
    bullets: [
      'Access your Personal Information and how it is processed',
      'Delete your Personal Information from our records',
      'Rectify or update your Personal Information',
      'Transfer your Personal Information to a third party (data portability)',
      'Restrict how we process your Personal Information',
      'Withdraw consent where consent is the legal basis for processing',
      'Object to how we process your Personal Information',
      'Lodge a complaint with your local data protection authority',
    ],
    note: 'To exercise your rights, contact us at support@sabadotechnologies.com',
  },
  {
    num: '05',
    title: 'Children',
    text: 'Our Service is not directed to children under the age of 18. If you believe a child under 18 has provided Personal Information to us, please email support@sabadotechnologies.com and we will investigate and delete the data if appropriate.',
  },
  {
    num: '06',
    title: 'Links to Other Websites',
    text: 'The Service may contain links to third-party websites not operated by Sabado Technologies Pvt Ltd. Information shared with those sites is governed by their own privacy policies. We do not endorse or have reviewed these sites.',
  },
  {
    num: '07',
    title: 'Security & Retention',
    text: 'We implement commercially reasonable technical, administrative, and organizational measures to protect Personal Information from loss, misuse, and unauthorized access. We retain Personal Information only as long as necessary for our Services or legitimate business purposes, including resolving disputes and complying with legal obligations.',
  },
  {
    num: '08',
    title: 'Changes to This Policy',
    text: 'We may update this Privacy Policy from time to time. When we do, we will post an updated version on this page, unless another type of notice is required by applicable law.',
  },
  {
    num: '09',
    title: 'How to Contact Us',
    text: 'Please contact us if you have any questions or concerns not addressed in this Privacy Policy.',
    contact: 'support@sabadotechnologies.com',
  },
];

export default function PrivacyPolicy({ onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pp-root">
      {/* ── TOPBAR ── */}
      <div className="pp-topbar">
        <button className="pp-back-btn" onClick={onBack} type="button">
          <span className="pp-back-arrow">←</span> Back
        </button>
        <div className="pp-topbar-brand">
          <div className="pp-logo-wrapper">
            <img src="/logo.png" alt="ST" className="pp-logo" />
          </div>
          <img src="/company.png" alt="Sabado Technologies" className="pp-company-img" />
        </div>
      </div>

      {/* ── HERO ── */}
      <div className="pp-hero">
        <div className="pp-hero-bg" aria-hidden="true" />
        <div className="pp-hero-content">
          <div className="pp-eyebrow">
            <span className="pp-eyebrow-line" />
            <span className="pp-eyebrow-text">Sabado Technologies Private Limited</span>
            <span className="pp-eyebrow-line" />
          </div>
          <h1 className="pp-title">Privacy Policy</h1>
          <p className="pp-subtitle">
            We respect your privacy and are strongly committed to keeping secure any
            information we obtain from or about you.
          </p>
          <div className="pp-gem-row">
            <span className="pp-line" />
            <span className="pp-gem" />
            <span className="pp-line" />
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="pp-body">
        <div className="pp-container">
          {sections.map((sec) => (
            <section className="pp-section" key={sec.num}>
              <div className="pp-section-header">
                <span className="pp-section-num">{sec.num}</span>
                <h2 className="pp-section-title">{sec.title}</h2>
              </div>
              <div className="pp-section-body">
                {sec.text && <p className="pp-text">{sec.text}</p>}
                {sec.content && sec.content.map((c) => (
                  <div className="pp-sub-block" key={c.subtitle}>
                    <h3 className="pp-subtitle-label">{c.subtitle}</h3>
                    <p className="pp-text">{c.text}</p>
                  </div>
                ))}
                {sec.bullets && (
                  <ul className="pp-bullets">
                    {sec.bullets.map((b) => (
                      <li key={b} className="pp-bullet-item">
                        <span className="pp-bullet-dot" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.note && <p className="pp-note">{sec.note}</p>}
                {sec.contact && (
                  <a href={`mailto:${sec.contact}`} className="pp-contact-link">{sec.contact}</a>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&display=swap');

        .pp-root {
          min-height: 100vh;
          background: #fff;
          font-family: 'Lucida Sans', Geneva, Verdana, sans-serif;
        }

        /* TOPBAR */
        .pp-topbar {
          position: sticky;
          top: 0;
          z-index: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(16px, 2.5vw, 32px);
          height: clamp(60px, 6vw, 72px);
          background: rgba(255,255,255,0.97);
          box-shadow: 0 1px 0 rgba(47,110,166,0.1), 0 4px 24px rgba(15,45,74,0.07);
        }

        .pp-back-btn {
          appearance: none;
          border: 1px solid rgba(47,110,166,0.25);
          border-radius: 8px;
          background: linear-gradient(160deg, rgba(239,248,255,0.9), rgba(220,236,252,0.6));
          color: #1a4a72;
          cursor: pointer;
          font-family: 'Cinzel', serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          height: 32px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 1px 3px rgba(22,76,120,0.08), inset 0 1px 0 rgba(255,255,255,0.9);
          transition: transform 0.15s, box-shadow 0.2s;
        }
        .pp-back-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(22,76,120,0.14), inset 0 1px 0 rgba(255,255,255,1);
        }
        .pp-back-arrow { font-size: 13px; }

        .pp-topbar-brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .pp-logo-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
        }
        .pp-logo {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
        }
        .pp-company-img {
          height: 38px;
          width: auto;
          display: block;
          mix-blend-mode: multiply;
          filter: brightness(1.05) contrast(1.05);
        }

        /* HERO — compact */
        .pp-hero {
          position: relative;
          padding: clamp(32px, 5vw, 56px) clamp(24px, 6vw, 100px) clamp(28px, 4vw, 48px);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #ffffff;
        }
        .pp-hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 70% at 50% 100%, rgba(47,110,166,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 80% 20%, rgba(47,110,166,0.03) 0%, transparent 60%);
          pointer-events: none;
        }
        .pp-hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 700px;
        }

        .pp-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .pp-eyebrow-line {
          display: block;
          width: 38px; height: 1px;
          background: linear-gradient(90deg, transparent, #2f6ea6, transparent);
        }
        .pp-eyebrow-text {
          font-family: 'Cinzel', serif;
          font-size: clamp(8px, 0.8vw, 10px);
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #2f6ea6;
          white-space: nowrap;
        }

        .pp-title {
          font-family: Georgia, 'Times New Roman', Times, serif;
          font-weight: 300;
          font-size: clamp(32px, 4vw, 56px);
          line-height: 1.08;
          color: #0f2d4a;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .pp-subtitle {
          font-size: clamp(13px, 1.2vw, 15px);
          color: #4a6a85;
          line-height: 1.7;
          max-width: 520px;
          margin-bottom: 22px;
        }

        .pp-gem-row {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 180px;
          margin-bottom: 12px;
        }
        .pp-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(47,110,166,0.4), transparent);
        }
        .pp-gem {
          width: 6px; height: 6px;
          border: 1px solid #2f6ea6;
          transform: rotate(45deg);
          background: rgba(47,110,166,0.12);
          flex-shrink: 0;
        }

        .pp-date {
          font-family: 'Cinzel', serif;
          font-size: 10px;
          letter-spacing: 0.18em;
          color: #8aaccb;
          text-transform: uppercase;
        }

        /* BODY */
        .pp-body {
          background: #f8fbff;
          padding: clamp(32px, 5vw, 70px) clamp(24px, 6vw, 100px);
          border-top: 1px solid rgba(47,110,166,0.1);
        }
        .pp-container {
          max-width: 860px;
          margin: 0 auto;
        }

        /* SECTIONS */
        .pp-section {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 0 clamp(20px, 3vw, 40px);
          padding: clamp(24px, 3.5vw, 40px) 0;
          border-bottom: 1px solid rgba(47,110,166,0.09);
        }
        .pp-section:last-child { border-bottom: none; }
        .pp-section-header { display: contents; }

        .pp-section-num {
          font-family: 'Cinzel', serif;
          font-size: clamp(11px, 1vw, 13px);
          font-weight: 500;
          color: #2f6ea6;
          letter-spacing: 0.12em;
          padding-top: 4px;
          opacity: 0.7;
        }

        .pp-section-title {
          font-family: Georgia, 'Times New Roman', Times, serif;
          font-weight: 400;
          font-size: clamp(17px, 1.8vw, 22px);
          color: #0f2d4a;
          letter-spacing: -0.01em;
          margin-bottom: 18px;
          line-height: 1.25;
        }

        .pp-section-body { grid-column: 2; }

        .pp-text {
          font-size: clamp(13px, 1.15vw, 15px);
          color: #3a5a78;
          line-height: 1.78;
          margin-bottom: 16px;
        }
        .pp-text:last-child { margin-bottom: 0; }

        .pp-sub-block {
          margin-bottom: 20px;
          padding-left: 16px;
          border-left: 2px solid rgba(47,110,166,0.18);
        }
        .pp-sub-block:last-child { margin-bottom: 0; }

        .pp-subtitle-label {
          font-family: 'Cinzel', serif;
          font-size: clamp(10px, 0.9vw, 11.5px);
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #2f6ea6;
          margin-bottom: 8px;
        }

        .pp-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }
        .pp-bullet-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: clamp(13px, 1.1vw, 14.5px);
          color: #3a5a78;
          line-height: 1.6;
        }
        .pp-bullet-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          border: 1.5px solid #2f6ea6;
          background: rgba(47,110,166,0.15);
          flex-shrink: 0;
          margin-top: 6px;
        }

        .pp-note {
          margin-top: 16px;
          padding: 12px 18px;
          border-radius: 6px;
          background: rgba(47,110,166,0.06);
          border: 1px solid rgba(47,110,166,0.15);
          font-size: clamp(12px, 1vw, 13.5px);
          color: #2f6ea6;
          font-style: italic;
        }

        .pp-contact-link {
          display: inline-block;
          margin-top: 12px;
          font-family: 'Cinzel', serif;
          font-size: clamp(11px, 1vw, 13px);
          letter-spacing: 0.1em;
          color: #2f6ea6;
          text-decoration: none;
          border-bottom: 1px solid rgba(47,110,166,0.35);
          transition: border-color 0.2s, color 0.2s;
        }
        .pp-contact-link:hover {
          color: #1a5d9a;
          border-color: #1a5d9a;
        }

        @media (max-width: 600px) {
          .pp-section { grid-template-columns: 1fr; }
          .pp-section-num { margin-bottom: 6px; }
          .pp-section-body { grid-column: 1; }
          .pp-eyebrow-text { display: none; }
        }
      `}</style>
    </div>
  );
}
