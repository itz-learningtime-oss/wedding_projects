import { Link } from "react-router-dom";

const FEATURES = [
  { k: "01", t: "AI Album Studio", d: "Curation, face clustering, narrative captions, and print-ready sequencing from hundreds of frames." },
  { k: "02", t: "Wedding OS", d: "Guests, RSVPs, events, hotels, and a living public site — one slug, one source of truth." },
  { k: "03", t: "Campaigns", d: "Save-the-date through thank-you. Email and SMS from the same desk." },
  { k: "04", t: "Registry", d: "Collaborative gifting with progress, notes, and quiet thank-yous." },
  { k: "05", t: "Guest Gallery", d: "QR uploads, moderation, reactions, and a live helix of the night." },
  { k: "06", t: "Print Fulfillment", d: "Linen, layflat, accordion — ordered from the sequenced album." },
];

export default function Landing() {
  return (
    <div>
      <nav className="site-nav">
        <span className="brand">Lumina</span>
        <div className="nav-links">
          <a href="#studio">Studio</a>
          <a href="#os">Wedding OS</a>
          <Link to="/w/elena-and-james">Live site</Link>
          <Link to="/login">Admin</Link>
        </div>
      </nav>
      <header className="hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=80)" }}
        />
        <div className="hero-veil" />
        <div className="hero-copy">
          <div className="eyebrow">Premium albums · Lifetime events</div>
          <h1>The night,<br />curated.</h1>
          <p>
            Lumina hosts the wedding, sequences the album, writes the captions, and ships the book.
            Built for ceremonies, travel, family, and the rooms that need to feel inevitable.
          </p>
          <div className="row" style={{ marginTop: 28 }}>
            <Link className="btn" to="/w/elena-and-james">Open Elena &amp; James</Link>
            <Link className="btn-ghost" to="/w/elena-and-james/album">View the album</Link>
          </div>
        </div>
      </header>
      <section id="studio">
        <div className="section-kicker">Platform</div>
        <h2 className="display">A wedding website and an AI darkroom in one.</h2>
        <p className="lede">
          Inspired by MemoryLane, WedPlan, Forkuku, and cinematic 3D galleries — rebuilt as a single production surface.
        </p>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <article className="feature" key={f.k}>
              <div className="eyebrow">{f.k}</div>
              <h3>{f.t}</h3>
              <p className="muted">{f.d}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="helix" id="os">
        <div className="helix-track">
          {[
            "1519741497674-611481863552",
            "1465495976277-4387d4b0b4c6",
            "1511285560929-80b456fe9cff",
            "1520854221256-17451cc331bf",
            "1522673607200-164d1b6ce486",
            "1583939003579-730e3918a45a",
            "1606800052052-a08af7148866",
            "1519225421980-715cb0215aed",
            "1519741497674-611481863552",
            "1465495976277-4387d4b0b4c6",
          ].map((id, i) => (
            <img key={i} src={`https://images.unsplash.com/photo-${id}?w=600&q=70`} alt="" />
          ))}
        </div>
      </div>
      <section>
        <div className="section-kicker">Demo</div>
        <h2 className="display">Villa Lumina, 17 October 2026.</h2>
        <p className="lede">A seeded wedding with guests, campaigns, registry, and a curated album already running.</p>
        <div className="row" style={{ marginTop: 24 }}>
          <Link className="btn-wine" to="/w/elena-and-james">Public wedding site</Link>
          <Link className="btn" to="/login">Admin dashboard</Link>
        </div>
        <p className="muted" style={{ marginTop: 16 }}>Admin: admin@lumina.studio / lumina</p>
      </section>
      <footer className="footer">
        <span>Lumina Studio</span>
        <span>Digital &amp; print albums</span>
      </footer>
    </div>
  );
}
