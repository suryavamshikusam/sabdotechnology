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
    fontSize: '12px',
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

  // ── Hero ──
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
    fontSize: '14px',
    color: '#4a6a85',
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

  // ── Body ──
  body: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: '32px 24px 60px',
  },

  // numbered clauses
  clauseBlock: {
    display: 'flex',
    gap: '28px',
    marginBottom: '22px',
    alignItems: 'flex-start',
  },
  clauseNum: {
    fontFamily: "'Cinzel', serif",
    fontSize: '11px',
    color: '#8aabcc',
    letterSpacing: '0.1em',
    minWidth: '24px',
    paddingTop: '3px',
  },
  clauseText: {
    fontSize: '13.5px',
    color: '#244a70',
    lineHeight: 1.78,
  },

  // section heading
  sectionHeading: {
    fontFamily: "'Cinzel', serif",
    fontSize: '10px',
    fontWeight: 500,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#2f6ea6',
    marginBottom: '12px',
    marginTop: '28px',
  },

  // notice banner
  noticeBanner: {
    background: 'rgba(47,110,166,0.05)',
    border: '1px solid rgba(47,110,166,0.15)',
    borderLeft: '3px solid #2f6ea6',
    borderRadius: '4px',
    padding: '14px 18px',
    marginBottom: '22px',
  },
  noticeText: {
    fontSize: '12.5px',
    color: '#1a4a72',
    lineHeight: 1.7,
    letterSpacing: '0.01em',
  },

  // bullet list item
  bulletItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    marginBottom: '12px',
  },
  bullet: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    border: '1.5px solid #2f6ea6',
    background: 'rgba(47,110,166,0.15)',
    flexShrink: 0,
    marginTop: '6px',
  },
  bulletText: {
    fontSize: '13.5px',
    color: '#244a70',
    lineHeight: 1.72,
  },

  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(47,110,166,0.2), transparent)',
    margin: '28px 0',
  },

  otherTermsBox: {
    background: 'rgba(47,110,166,0.03)',
    border: '1px solid rgba(47,110,166,0.12)',
    borderRadius: '6px',
    padding: '16px 20px',
  },
  otherTermsText: {
    fontSize: '13px',
    color: '#4a6a85',
    lineHeight: 1.72,
  },
};

export default function TermsAndConditions({ onBack }) {
  return (
    <div style={styles.page}>

      {/* Top bar */}
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={onBack} type="button">
          ← Back
        </button>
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
        <h1 style={styles.heroTitle}>Terms &amp; Conditions</h1>
        <p style={styles.heroSub}>
          Please read these terms carefully before using our Recharge and Bill Pay services.
        </p>
        <div style={styles.gemRow}>
          <span style={styles.gemLine} />
          <span style={styles.gem} />
          <span style={styles.gemLine} />
        </div>
    
      </div>

      {/* Body */}
      <div style={styles.body}>

        {/* Clauses 1–4 */}
        {[
          `These terms and conditions regulate the use of Recharge and Bill Pay services enabled by Sabado Technologies Private Limited, a company incorporated under the Companies Act, 2013 with its registered office at Silver Park, Whitefield, Bangalore, Karnataka – 560066, India (hereinafter referred to as "we" / "us" / "our").`,
          `By proceeding to use the payment gateway service you ("User" / "you" / "your") signify your consent to be bound by these Terms of Use (hereinafter "Bill Pay T&Cs"). Whenever the context requires, "User" / "you" / "your" shall mean any natural or legal person who is a resident of India, at least 18 (eighteen) years of age, eligible to contract within the meaning of the Indian Contract Act, 1872, is not an undischarged insolvent, and has registered on the Sabado Website by accepting these Bill Pay T&Cs.`,
          `Further, the term "Merchants / Billers" shall include for the purpose of Pay Bills category any establishment and/or entity who is providing you payment services and accepts Debit/Credit Card ('payment options') as a payment method for online or offline purchase of payment services through an aggregator to whom you can make bill payment using Sabado Website.`,
          `We reserve the right, at our sole discretion, to change, modify, add or remove portions of these Terms of Use, at any time without prior written notice to you. It is your responsibility to review these Terms of Use periodically. Your continued use of Sabado Website following the posting of changes will mean that you accept and agree to the revisions. As long as you comply with these Terms of Use, we grant you a limited privilege to utilise the Sabado Website for Bill Pay offering and other services for payments, subscriptions, and any other recurring payments.`,
        ].map((text, i) => (
          <div key={i} style={styles.clauseBlock}>
            <span style={styles.clauseNum}>0{i + 1}</span>
            <p style={styles.clauseText}>{text}</p>
          </div>
        ))}

        <div style={styles.divider} />

        {/* Agreement notice */}
        <div style={styles.noticeBanner}>
          <p style={styles.noticeText}>
            <strong>USING THE SABADO TECHNOLOGIES PVT LTD BILL PAY FEATURE IN THE APPS INDICATES YOUR AGREEMENT TO ALL THE TERMS AND CONDITIONS.</strong> HENCE, PLEASE READ THESE TERMS CAREFULLY BEFORE PROCEEDING.
          </p>
          <p style={{ ...styles.noticeText, marginTop: '8px' }}>
            By impliedly or expressly accepting the Recharge &amp; Pay Bills T&Cs, you also agree and consent to be bound by all Sabado Technologies Pvt Ltd. Policies including the Privacy Policy.
          </p>
        </div>

        <div style={styles.divider} />

        {/* General Terms */}
        <p style={styles.sectionHeading}>General Terms for Recharge &amp; Pay Bills</p>
        {[
          'Users may note that Sabado Technologies Pvt Ltd. is only a facilitator of payments and is not a party to the payments.',
          'Sabado Website facilitates Pay Bills services by allowing you to pay for Bill Payment and other services provided by Sabado from time to time which are available under "Pay Bills" section of Sabado Website through aggregators with whom Sabado has an agreement.',
        ].map((t, i) => (
          <div key={i} style={styles.bulletItem}>
            <span style={styles.bullet} />
            <p style={styles.bulletText}>{t}</p>
          </div>
        ))}

        {/* Charges */}
        <p style={styles.sectionHeading}>Charges</p>
        <div style={styles.bulletItem}>
          <span style={styles.bullet} />
          <p style={styles.bulletText}>
            There may be charges for access, third party payment or such other data fees from third party payment participants and/or Billers which you expressly agree and shall not hold Sabado liable for the same.
          </p>
        </div>

        {/* Your Responsibilities */}
        <p style={styles.sectionHeading}>Your Responsibilities</p>
        {[
          'You should verify from the transaction history and/or the notifications about the success or failure of the transaction.',
          'You shall be responsible for any charges levied by the Merchant/Biller in relation to the Recharge & Pay Bills services that can be deducted from your account or added to your bill / subscription fees.',
          'You shall be responsible for keeping a track of your periodic bills, subscription fee and recharge expiries and/or due dates of any utilities/services or recurring charge services that you have availed. Sabado Website shall not be responsible for any technical issue related to periodic retrieval of the bills from the Billers or any errors/discrepancies in the Bills.',
          'You shall be responsible for scheduling your bill payment. You understand that the payment realisation time shall vary from Merchant to Merchant and it is only based on your instructions that we will make the payment. We shall not be responsible for delays, reversals or failure of transaction.',
        ].map((t, i) => (
          <div key={i} style={styles.bulletItem}>
            <span style={styles.bullet} />
            <p style={styles.bulletText}>{t}</p>
          </div>
        ))}

        <div style={styles.divider} />

        {/* User Errors */}
        <p style={styles.sectionHeading}>User Errors</p>
        <div style={styles.clauseBlock}>
          <span style={styles.clauseNum} />
          <p style={styles.clauseText}>
            If you erroneously send a payment to the wrong party or wrong biller, double pay, or send a payment for the wrong amount (for instance a typographical error at your end), your only recourse will be to contact the Merchant/Party to whom you have sent the payment and ask them to refund the amount. Sabado will not reimburse you or reverse a payment that you have erroneously made.
          </p>
        </div>

        {/* Disclaimers */}
        <p style={styles.sectionHeading}>Disclaimers</p>
        {[
          'You agree that all risks arising from online transactions will be borne by you.',
          'Sabado and third-party partners make no warranty, express or implied, regarding the quality of Services including but not limited to: (i) the Services will meet your requirements; (ii) the Services will be uninterrupted, timely or error free; or (iii) any products, information or material obtained by you in connection with the services will meet your requirements.',
          'Except as expressly provided herein and to the full extent permitted by law, the Wallet feature is provided "as is", "as available" and "with all faults". All such warranties, representations, conditions, undertakings and terms, whether express or implied, are hereby excluded. It is your responsibility to evaluate the accuracy, completeness and usefulness of the Services and other information provided by Sabado. We do not authorise anyone to make any warranty on our behalf and you should not rely on any such statement.',
        ].map((t, i) => (
          <div key={i} style={styles.bulletItem}>
            <span style={styles.bullet} />
            <p style={styles.bulletText}>{t}</p>
          </div>
        ))}

        <div style={styles.divider} />

        {/* Other Terms */}
        <p style={styles.sectionHeading}>Other Terms</p>
        <div style={styles.otherTermsBox}>
          <p style={styles.otherTermsText}>
            All other terms including User Registration, Privacy, User Responsibilities, Indemnification, Governing Law, Liability, Intellectual Property, Confidentiality and General Provisions etc. are deemed to be incorporated into these Terms of Use by reference to the General Terms.
          </p>
        </div>

      </div>
    </div>
  );
}