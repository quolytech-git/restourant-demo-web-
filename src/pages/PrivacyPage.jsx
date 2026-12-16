export default function PrivacyPage() {
  return (
    <main
      className="container-gutter"
      style={{
        position: 'relative',
        zIndex: 2,
        paddingTop: 'calc(var(--nav-height) + 72px)',
        paddingBottom: '120px',
        maxWidth: '920px',
      }}
    >
      <p className="eyebrow">(LEGAL)&nbsp;&nbsp;PRIVACY &amp; TERMS</p>
      <h1 className="h2-display" style={{ marginTop: '20px', marginBottom: '48px' }}>
        Simple promises, <span className="serif-italic">clearly kept.</span>
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
        <section style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '28px' }}>
          <h2 className="h3-card" style={{ fontSize: '28px', marginBottom: '12px' }}>
            Reservations &amp; guest details
          </h2>
          <p className="body-copy">
            When you request a table, we keep only your name, email address,
            phone number, and any dietary notes needed to prepare your evening.
            We never sell, rent, or share guest lists with third parties.
          </p>
        </section>

        <section style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '28px' }}>
          <h2 className="h3-card" style={{ fontSize: '28px', marginBottom: '12px' }}>
            Cookies &amp; analytics
          </h2>
          <p className="body-copy">
            This site uses no advertising trackers. Only essential browser
            functionality required for navigation and reservation requests is
            used.
          </p>
        </section>

        <section style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '28px' }}>
          <h2 className="h3-card" style={{ fontSize: '28px', marginBottom: '12px' }}>
            Questions
          </h2>
          <p className="body-copy">
            Write to{' '}
            <a href="mailto:ciao@brumi.al" style={{ color: 'var(--accent-amber)' }}>
              ciao@brumi.al
            </a>{' '}
            or visit us in person at Rruga Mustafa Matohiti 18, 1001 Tirana, Shqipëri.
          </p>
        </section>
      </div>
    </main>
  );
}
