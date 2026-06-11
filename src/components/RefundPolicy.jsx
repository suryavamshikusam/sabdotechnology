const styles = {
  page: {
    background: '#fff',
    minHeight: '100vh',
    fontFamily: "'Lucida Sans', Geneva, Verdana, sans-serif",
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 32px',
    borderBottom: '1px solid rgba(47,110,166,0.12)',
    background: '#fff',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  backBtn: {
    appearance: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 18px',
    border: '1px solid rgba(47,110,166,0.35)',
    borderRadius: '6px',
    background: 'transparent',
    color: '#1a4a72',
    cursor: 'pointer',
    fontSize: '13px',
    fontFamily: "'Lucida Sans', Geneva, sans-serif",
    letterSpacing: '0.04em',
  },
  brandRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoSm: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    overflow: 'hidden',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
  companyImg: {
    height: '32px',
    width: 'auto',
    mixBlendMode: 'multiply',
  },
  hero: {
    textAlign: 'center',
    padding: '40px 24px 28px',
    borderBottom: '1px solid rgba(47,110,166,0.1)',
  },
  eyebrow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  eyebrowLine: {
    display: 'block',
    width: '38px',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #2f6ea6, transparent)',
  },
  eyebrowText: {
    fontFamily: "'Cinzel', serif",
    fontSize: '9px',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
  },
  heroTitle: {
    fontFamily: 'Georgia, serif',
    fontWeight: 300,
    fontSize: 'clamp(32px, 4vw, 52px)',
    color: '#0f2d4a',
    lineHeight: 1.1,
    marginBottom: '10px',
  },
  heroSub: {
    fontSize: '15px',
    color: '#2a4a65',
    maxWidth: '520px',
    margin: '0 auto 14px',
    lineHeight: 1.65,
  },
  gemRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    margin: '0 auto 6px',
    width: '160px',
  },
  gemLine: {
    flex: 1,
    height: '1px',
    background: 'rgba(47,110,166,0.3)',
  },
  gem: {
    width: '6px',
    height: '6px',
    border: '1px solid #2f6ea6',
    transform: 'rotate(45deg)',
    background: 'rgba(47,110,166,0.12)',
  },
  updated: {
    fontFamily: "'Cinzel', serif",
    fontSize: '9px',
    letterSpacing: '0.18em',
    color: '#8aabcc',
    textTransform: 'uppercase',
  },
  body: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: '32px 24px 60px',
  },
  // top-level section block
  sectionBlock: {
    marginBottom: '32px',
  },
  // "1. Cancellations" — big section title
  sectionTitle: {
    fontFamily: "'Cinzel', serif",
    fontSize: '16px',
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#0f2d4a',
    marginBottom: '18px',
    paddingBottom: '8px',
    borderBottom: '1px solid rgba(47,110,166,0.15)',
  },
  // "1.1 Order Cancellations" — sub heading
  subHeading: {
    fontFamily: "'Cinzel', serif",
    fontSize: '12px',
    fontWeight: 500,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
    marginBottom: '10px',
    marginTop: '20px',
  },
  bulletItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    marginBottom: '10px',
  },
  bullet: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    border: '1.5px solid #2f6ea6',
    background: 'rgba(47,110,166,0.15)',
    flexShrink: 0,
    marginTop: '7px',
  },
  bulletText: {
    fontSize: '15px',
    color: '#1a3a55',
    lineHeight: 1.78,
  },
  // indented sub-bullet (o items)
  subBulletItem: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-start',
    marginBottom: '6px',
    paddingLeft: '18px',
  },
  subBullet: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: 'rgba(47,110,166,0.4)',
    flexShrink: 0,
    marginTop: '9px',
  },
  subBulletText: {
    fontSize: '14px',
    color: '#2a4a65',
    lineHeight: 1.72,
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(47,110,166,0.2), transparent)',
    margin: '28px 0',
  },
  noticeBanner: {
    background: 'rgba(47,110,166,0.05)',
    border: '1px solid rgba(47,110,166,0.15)',
    borderLeft: '3px solid #2f6ea6',
    borderRadius: '4px',
    padding: '14px 18px',
    marginBottom: '10px',
  },
  noticeText: {
    fontSize: '15px',
    color: '#1a3a55',
    lineHeight: 1.75,
  },
};

function Bullet({ text }) {
  return (
    <div style={styles.bulletItem}>
      <span style={styles.bullet} />
      <p style={styles.bulletText}>{text}</p>
    </div>
  );
}

function SubBullet({ text }) {
  return (
    <div style={styles.subBulletItem}>
      <span style={styles.subBullet} />
      <p style={styles.subBulletText}>{text}</p>
    </div>
  );
}

export default function RefundPolicy({ onBack }) {
  return (
    <div style={styles.page}>

      {/* Top bar */}
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={onBack} type="button">← Back</button>
        <div style={styles.brandRight}>
          <div style={styles.logoSm}>
            <img src="/logo.png" alt="ST Logo" style={styles.logoImg} draggable="false" />
          </div>
          <img src="/company.png" alt="Sabado Technologies" style={styles.companyImg} draggable="false" />
        </div>
      </div>

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.eyebrow}>
          <span style={styles.eyebrowLine} />
          <span style={styles.eyebrowText}>Sabado Technologies Private Limited</span>
          <span style={styles.eyebrowLine} />
        </div>
        <h1 style={styles.heroTitle}>Refund &amp; Cancellation Policy</h1>
        <p style={styles.heroSub}>
          Please read our refund and cancellation terms carefully before making a purchase or booking a service.
        </p>
        <div style={styles.gemRow}>
          <span style={styles.gemLine} />
          <span style={styles.gem} />
          <span style={styles.gemLine} />
        </div>
        
      </div>

      {/* Body */}
      <div style={styles.body}>

        {/* ── 1. Cancellations ── */}
        <div style={styles.sectionBlock}>
          <p style={styles.sectionTitle}>1. Cancellations</p>

          <p style={styles.subHeading}>1.1 Order Cancellations (Products)</p>
          <Bullet text="Orders can be cancelled within 24 hours of purchase as long as they haven't been shipped." />
          <Bullet text="To cancel an order, please contact us at admin@sabadotechnologies with your order number." />
          <Bullet text="If the order has already been shipped, you may proceed with a return (see Section 2)." />

          <p style={styles.subHeading}>1.2 Service Cancellations</p>
          <Bullet text="Cancellations for scheduled services must be made at least 24 hours in advance to receive a full refund." />
          <Bullet text="Late cancellations (within less than 36 hours) may be subject to a 25% cancellation fee or no refund depending on the nature of the service." />
          <Bullet text="Subscription services may be cancelled at any time, and access will continue until the end of the current billing cycle." />
        </div>

        <div style={styles.divider} />

        {/* ── 2. Refunds ── */}
        <div style={styles.sectionBlock}>
          <p style={styles.sectionTitle}>2. Refunds</p>

          <p style={styles.subHeading}>2.1 Product Refunds</p>
          <Bullet text="We offer refunds within 1 day of delivery." />
          <Bullet text="Items must be unused, in original packaging, and in the same condition you received them." />
          <div style={styles.bulletItem}>
            <span style={styles.bullet} />
            <div>
              <p style={styles.bulletText}>Certain types of goods are exempt from being returned, such as:</p>
              <SubBullet text="Perishable goods" />
              <SubBullet text="Custom or personalized items" />
              <SubBullet text="Downloadable software / products" />
            </div>
          </div>

          <p style={styles.subHeading}>2.2 Service Refunds</p>
          <Bullet text="If you are unsatisfied with a service, please contact us within 1 day of the appointment or service date." />
          <Bullet text="Refund eligibility will be reviewed on a case-by-case basis." />
        </div>

        <div style={styles.divider} />

        {/* ── 3. Non-Refundable Items ── */}
        <div style={styles.sectionBlock}>
          <p style={styles.sectionTitle}>3. Non-Refundable Items</p>
          <Bullet text="Downloaded digital products" />
          <Bullet text="Services already rendered or partially completed" />
          <Bullet text="Fees associated with expedited shipping or handling" />
        </div>

        <div style={styles.divider} />

        {/* ── 4. Refund Processing ── */}
        <div style={styles.sectionBlock}>
          <p style={styles.sectionTitle}>4. Refund Processing</p>
          <div style={styles.noticeBanner}>
            <p style={styles.noticeText}>
              Once your return/cancellation is approved, refunds will be processed to the original payment method within <strong>14 business days</strong>. You will receive a confirmation email once the refund has been issued.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
