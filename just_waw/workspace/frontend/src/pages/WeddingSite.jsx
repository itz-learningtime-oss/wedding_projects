import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";

function daysUntil(dateStr) {
  const t = new Date(dateStr + "T16:00:00").getTime() - Date.now();
  const d = Math.max(0, Math.floor(t / 86400000));
  return {
    days: d,
    hours: Math.max(0, Math.floor((t % 86400000) / 3600000)),
    mins: Math.max(0, Math.floor((t % 3600000) / 60000)),
  };
}

export default function WeddingSite() {
  const { slug } = useParams();
  const [w, setW] = useState(null);
  const [err, setErr] = useState("");
  const [solid, setSolid] = useState(false);
  const [query, setQuery] = useState("");
  const [code, setCode] = useState("");
  const [party, setParty] = useState(null);
  const [rsvpMsg, setRsvpMsg] = useState("");
  const [registry, setRegistry] = useState(null);
  const [gift, setGift] = useState({ item_id: null, guest_name: "", amount: 50, message: "" });
  const [upMsg, setUpMsg] = useState("");

  useEffect(() => {
    api.wedding(slug).then(setW).catch((e) => setErr(e.message));
    api.registry(slug).then(setRegistry).catch(() => {});
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  const count = useMemo(() => (w ? daysUntil(w.date) : { days: 0, hours: 0, mins: 0 }), [w]);

  async function searchRsvp(e) {
    e.preventDefault();
    setRsvpMsg("");
    try {
      const p = await api.rsvpSearch({ slug, name: query || undefined, code: code || undefined });
      setParty(p);
    } catch (ex) {
      setRsvpMsg(ex.message);
      setParty(null);
    }
  }

  async function submitRsvp(e) {
    e.preventDefault();
    try {
      const updated = await api.rsvpSubmit({
        party_id: party.id,
        email: party.email,
        phone: party.phone,
        message: party.message,
        guests: party.guests,
      });
      setParty(updated);
      setRsvpMsg("Received. We will see you in the garden.");
    } catch (ex) {
      setRsvpMsg(ex.message);
    }
  }

  async function contribute(e) {
    e.preventDefault();
    if (!gift.item_id) return;
    await api.contribute(slug, gift);
    setRegistry(await api.registry(slug));
    setGift({ ...gift, message: "", amount: 50 });
  }

  async function guestUpload(e) {
    const files = [...e.target.files];
    if (!files.length) return;
    const form = new FormData();
    files.forEach((f) => form.append("files", f));
    form.append("guest_upload", "1");
    form.append("caption_style", "cinematic");
    await api.uploadPhotos(slug, form);
    setUpMsg("Received — awaiting studio moderation.");
    e.target.value = "";
  }

  if (err) return <div className="platform"><p>{err}</p></div>;
  if (!w) return <div className="platform"><p className="muted">Setting the table…</p></div>;

  return (
    <div>
      <nav className={`site-nav ${solid ? "solid" : ""}`}>
        <Link className="brand" to="/">Lumina</Link>
        <div className="nav-links">
          <a href="#story">Story</a>
          <a href="#schedule">Schedule</a>
          <a href="#gallery">Gallery</a>
          <a href="#rsvp">RSVP</a>
          <a href="#registry">Registry</a>
          <Link to={`/w/${slug}/album`}>Album</Link>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${w.hero_image})` }} />
        <div className="hero-veil" />
        <div className="hero-copy">
          <div className="eyebrow">{w.hashtag} · {w.city}</div>
          <h1>{w.couple_one.split(" ")[0]} <em style={{ fontWeight: 400 }}>&</em><br />{w.couple_two.split(" ")[0]}</h1>
          <p>{w.venue} · {w.date} · {w.time}</p>
          <div className="countdown">
            <div className="count-cell"><strong>{count.days}</strong><span>Days</span></div>
            <div className="count-cell"><strong>{String(count.hours).padStart(2, "0")}</strong><span>Hours</span></div>
            <div className="count-cell"><strong>{String(count.mins).padStart(2, "0")}</strong><span>Minutes</span></div>
          </div>
        </div>
      </header>

      <section id="story">
        <div className="section-kicker">Our story</div>
        <h2 className="display">A courtyard, then a villa.</h2>
        <p className="lede">{w.story}</p>
        <div className="story-grid">
          <div className="timeline">
            {(w.milestones || []).map((m) => (
              <div className="mile" key={m.id}>
                <div className="year">{m.year}</div>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1200&q=80" alt="" />
            <p className="muted" style={{ marginTop: 12 }}>Portrait study, Villa Lumina grounds.</p>
          </div>
        </div>
      </section>

      <section id="schedule" style={{ background: "var(--paper-deep)" }}>
        <div className="section-kicker">The weekend</div>
        <h2 className="display">Five movements.</h2>
        <div className="event-list">
          {(w.events || []).map((ev) => (
            <article className="event-card" key={ev.id}>
              <div className="event-meta">
                {ev.date}<br />{ev.start_time}–{ev.end_time}
              </div>
              <div>
                <h3>{ev.name}</h3>
                <p className="muted">{ev.venue} · {ev.address}</p>
                <p style={{ marginTop: 6 }}>{ev.description}</p>
              </div>
              <span className="chip">{ev.dress_code}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery">
        <div className="section-kicker">Studio gallery</div>
        <h2 className="display">Frames already chosen.</h2>
        <p className="lede">AI-ranked, sequenced, captioned. Open the digital album for the full flipbook.</p>
        <div className="gallery-masonry">
          {(w.photos || []).map((p) => (
            <figure key={p.id}>
              <img src={p.url} alt={p.caption} />
            </figure>
          ))}
        </div>
        <div className="row" style={{ marginTop: 24 }}>
          <Link className="btn" to={`/w/${slug}/album`}>Open digital album</Link>
          <label className="btn-ghost">
            Guest upload
            <input type="file" accept="image/*" multiple hidden onChange={guestUpload} />
          </label>
          {upMsg && <span className="muted">{upMsg}</span>}
        </div>
      </section>

      <section id="stay">
        <div className="section-kicker">Stay</div>
        <h2 className="display">Rooms nearby.</h2>
        <div className="hotel-list">
          {(w.hotels || []).map((h) => (
            <div className="hotel" key={h.id}>
              <div>
                <strong>{h.name}</strong>
                <div className="muted">{h.area} · {h.note}</div>
              </div>
              <div>{h.price_from}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="rsvp">
        <div className="section-kicker">RSVP</div>
        <h2 className="display">Find your invitation.</h2>
        <form className="rsvp-box" onSubmit={searchRsvp} style={{ marginTop: 28 }}>
          <div className="field">
            <label>Name on the invite</label>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Chiara Rossi" />
          </div>
          <div className="field">
            <label>Or invite code</label>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="ROSSI-A1" />
          </div>
          <button className="btn" type="submit">Look up</button>
          {rsvpMsg && <p className="notice">{rsvpMsg}</p>}
        </form>

        {party && (
          <form className="rsvp-box" onSubmit={submitRsvp} style={{ marginTop: 18 }}>
            <h3 className="serif" style={{ fontSize: 28, marginBottom: 8 }}>{party.party_name}</h3>
            <p className="muted">Code {party.invite_code}</p>
            <div className="row" style={{ marginTop: 14 }}>
              <div className="field" style={{ flex: 1 }}>
                <label>Email</label>
                <input value={party.email || ""} onChange={(e) => setParty({ ...party, email: e.target.value })} />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label>Phone</label>
                <input value={party.phone || ""} onChange={(e) => setParty({ ...party, phone: e.target.value })} />
              </div>
            </div>
            {party.guests.map((g, i) => (
              <div className="guest-row" key={g.id}>
                <div>
                  <strong>{g.name}</strong>
                  {g.is_plus_one ? <span className="muted"> · plus one</span> : null}
                </div>
                <select
                  value={g.is_attending === 1 ? "yes" : g.is_attending === 0 ? "no" : ""}
                  onChange={(e) => {
                    const guests = [...party.guests];
                    guests[i] = { ...g, is_attending: e.target.value === "yes" ? 1 : e.target.value === "no" ? 0 : null };
                    setParty({ ...party, guests });
                  }}
                >
                  <option value="">RSVP</option>
                  <option value="yes">Attending</option>
                  <option value="no">Regretfully no</option>
                </select>
                <select
                  value={g.meal || ""}
                  onChange={(e) => {
                    const guests = [...party.guests];
                    guests[i] = { ...g, meal: e.target.value };
                    setParty({ ...party, guests });
                  }}
                >
                  <option value="">Meal</option>
                  <option>Fish</option>
                  <option>Meat</option>
                  <option>Vegetarian</option>
                </select>
                <input
                  placeholder="Dietary notes"
                  value={g.dietary || ""}
                  onChange={(e) => {
                    const guests = [...party.guests];
                    guests[i] = { ...g, dietary: e.target.value };
                    setParty({ ...party, guests });
                  }}
                />
              </div>
            ))}
            <div className="field" style={{ marginTop: 16 }}>
              <label>A note to Elena &amp; James</label>
              <textarea value={party.message || ""} onChange={(e) => setParty({ ...party, message: e.target.value })} />
            </div>
            <button className="btn-wine" type="submit">Send RSVP</button>
          </form>
        )}
      </section>

      <section id="registry" style={{ background: "#fff" }}>
        <div className="section-kicker">Registry</div>
        <h2 className="display">Contribute to the next chapter.</h2>
        <div className="registry-grid">
          {(registry?.items || []).map((item) => {
            const pct = Math.min(100, Math.round((item.funded / item.price) * 100));
            return (
              <article className="reg-card" key={item.id}>
                <img src={item.image} alt="" />
                <div className="body">
                  <div className="muted">{item.category}</div>
                  <h3 className="serif" style={{ fontSize: 22 }}>{item.name}</h3>
                  <p className="muted">{item.description}</p>
                  <div className="bar"><span style={{ width: pct + "%" }} /></div>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>${item.funded} / ${item.price}</span>
                    <button className="btn-ghost" type="button" onClick={() => setGift({ ...gift, item_id: item.id })}>
                      Give
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {gift.item_id && (
          <form className="rsvp-box" onSubmit={contribute} style={{ marginTop: 24 }}>
            <h3 className="serif" style={{ fontSize: 24 }}>A gift</h3>
            <div className="field">
              <label>Your name</label>
              <input required value={gift.guest_name} onChange={(e) => setGift({ ...gift, guest_name: e.target.value })} />
            </div>
            <div className="field">
              <label>Amount USD</label>
              <input type="number" min="10" value={gift.amount} onChange={(e) => setGift({ ...gift, amount: Number(e.target.value) })} />
            </div>
            <div className="field">
              <label>Note</label>
              <textarea value={gift.message} onChange={(e) => setGift({ ...gift, message: e.target.value })} />
            </div>
            <button className="btn" type="submit">Send contribution</button>
          </form>
        )}
      </section>

      <footer className="footer">
        <span>{w.hashtag}</span>
        <Link to={`/w/${slug}/admin`}>Couple desk</Link>
      </footer>
    </div>
  );
}
