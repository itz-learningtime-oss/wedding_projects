import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { api } from "../api";

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "guests", label: "Guests & RSVP" },
  { id: "events", label: "Events" },
  { id: "photos", label: "Photos & AI" },
  { id: "campaigns", label: "Campaigns" },
  { id: "registry", label: "Registry" },
  { id: "print", label: "Print orders" },
  { id: "content", label: "Site content" },
];

export default function Admin() {
  const { slug } = useParams();
  const auth = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("lumina-auth") || "null");
    } catch {
      return null;
    }
  }, []);
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [parties, setParties] = useState([]);
  const [events, setEvents] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [registry, setRegistry] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wedding, setWedding] = useState(null);
  const [toast, setToast] = useState("");
  const [partyForm, setPartyForm] = useState({ party_name: "", email: "", phone: "", tier: "A", guests: "" });
  const [eventForm, setEventForm] = useState({ name: "", date: "", start_time: "", end_time: "", venue: "", dress_code: "" });
  const [style, setStyle] = useState("cinematic");
  const [photoFilter, setPhotoFilter] = useState("all");

  async function load() {
    const [s, g, e, p, c, n, r, o, w] = await Promise.all([
      api.stats(slug),
      api.guests(slug),
      api.events(slug),
      api.photos(slug),
      api.campaigns(slug),
      api.notifications(slug),
      api.registry(slug),
      api.printOrders(slug),
      api.wedding(slug),
    ]);
    setStats(s);
    setParties(g);
    setEvents(e);
    setPhotos(p);
    setCampaigns(c);
    setNotifications(n);
    setRegistry(r);
    setOrders(o);
    setWedding(w);
  }

  useEffect(() => {
    if (auth) load().catch((err) => setToast(err.message));
  }, [slug, auth]);

  if (!auth) return <Navigate to="/login" replace />;

  function ping(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  }

  async function addParty(e) {
    e.preventDefault();
    const guests = partyForm.guests.split(",").map((n) => n.trim()).filter(Boolean);
    await api.addParty(slug, { ...partyForm, guests });
    setPartyForm({ party_name: "", email: "", phone: "", tier: "A", guests: "" });
    await load();
    ping("Party added.");
  }

  async function addEvent(e) {
    e.preventDefault();
    await api.createEvent(slug, eventForm);
    setEventForm({ name: "", date: "", start_time: "", end_time: "", venue: "", dress_code: "" });
    await load();
    ping("Event added.");
  }

  async function sendCampaign(id, channels) {
    const res = await api.sendCampaign(slug, { campaign_id: id, channels });
    await load();
    ping(`${res.campaign}: ${res.count} messages queued (email/SMS demo).`);
  }

  async function runAi() {
    const res = await api.curate(slug, style);
    await load();
    ping(`Curation complete · ${res.curated}/${res.total} keepers · ${res.clusters.length} face groups.`);
  }

  async function uploadStudio(e) {
    const files = [...e.target.files];
    if (!files.length) return;
    const form = new FormData();
    files.forEach((f) => form.append("files", f));
    form.append("guest_upload", "0");
    form.append("caption_style", style);
    await api.uploadPhotos(slug, form);
    await load();
    ping(`${files.length} frames ingested into the AI pipeline.`);
    e.target.value = "";
  }

  async function moderate(id, moderation, curated) {
    await api.moderate(id, { moderation, curated });
    await load();
  }

  async function saveContent(e) {
    e.preventDefault();
    await api.updateWedding(slug, {
      couple_one: wedding.couple_one,
      couple_two: wedding.couple_two,
      date: wedding.date,
      time: wedding.time,
      venue: wedding.venue,
      venue_address: wedding.venue_address,
      city: wedding.city,
      story: wedding.story,
      hashtag: wedding.hashtag,
      theme: wedding.theme,
    });
    ping("Site content saved.");
  }

  const filteredPhotos = photos.filter((p) => {
    if (photoFilter === "guest") return p.guest_upload;
    if (photoFilter === "pending") return p.moderation === "pending";
    if (photoFilter === "keepers") return p.curated;
    return true;
  });

  return (
    <div className="admin-shell">
      <aside className="side">
        <Link className="brand" to="/">Lumina</Link>
        {NAV.map((n) => (
          <button key={n.id} className={`link ${tab === n.id ? "active" : ""}`} onClick={() => setTab(n.id)}>
            {n.label}
          </button>
        ))}
        <hr className="line" />
        <Link to={`/w/${slug}`}>Public site</Link>
        <Link to={`/w/${slug}/album`}>Album</Link>
        <button
          className="link"
          onClick={() => {
            localStorage.removeItem("lumina-auth");
            window.location.href = "/";
          }}
        >
          Sign out
        </button>
      </aside>
      <main className="admin-main">
        <div className="eyebrow">Couple desk · {slug}</div>
        <h2 className="display" style={{ fontSize: 42 }}>{NAV.find((n) => n.id === tab)?.label}</h2>

        {tab === "overview" && stats && (
          <>
            <div className="stat-grid">
              <div className="stat"><strong>{stats.guests}</strong><span>Guests</span></div>
              <div className="stat"><strong>{stats.attending}</strong><span>Attending</span></div>
              <div className="stat"><strong>{stats.pending}</strong><span>Awaiting RSVP</span></div>
              <div className="stat"><strong>{stats.photos}</strong><span>Photos</span></div>
              <div className="stat"><strong>{stats.curated_photos}</strong><span>AI keepers</span></div>
              <div className="stat"><strong>{stats.pending_moderation}</strong><span>To moderate</span></div>
              <div className="stat"><strong>${stats.gifts_total}</strong><span>Registry</span></div>
              <div className="stat"><strong>{stats.notifications_sent}</strong><span>Messages sent</span></div>
            </div>
            <div className="row">
              {Object.entries(stats.meals || {}).map(([k, v]) => (
                <span className="chip" key={k}>{k}: {v}</span>
              ))}
            </div>
            <h3 className="serif" style={{ fontSize: 24, margin: "28px 0 12px" }}>Dietary flags</h3>
            <table className="table">
              <thead><tr><th>Guest</th><th>Note</th></tr></thead>
              <tbody>
                {(stats.dietary || []).map((d, i) => (
                  <tr key={i}><td>{d.name}</td><td>{d.dietary}</td></tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {tab === "guests" && (
          <>
            <form className="rsvp-box" onSubmit={addParty} style={{ marginBottom: 24 }}>
              <h3 className="serif" style={{ fontSize: 22 }}>Add party</h3>
              <div className="row">
                <div className="field" style={{ flex: 2 }}>
                  <label>Party name</label>
                  <input required value={partyForm.party_name} onChange={(e) => setPartyForm({ ...partyForm, party_name: e.target.value })} />
                </div>
                <div className="field" style={{ flex: 1 }}>
                  <label>Tier</label>
                  <select value={partyForm.tier} onChange={(e) => setPartyForm({ ...partyForm, tier: e.target.value })}>
                    <option>A</option><option>B</option><option>C</option>
                  </select>
                </div>
              </div>
              <div className="row">
                <div className="field" style={{ flex: 1 }}>
                  <label>Email</label>
                  <input value={partyForm.email} onChange={(e) => setPartyForm({ ...partyForm, email: e.target.value })} />
                </div>
                <div className="field" style={{ flex: 1 }}>
                  <label>Phone</label>
                  <input value={partyForm.phone} onChange={(e) => setPartyForm({ ...partyForm, phone: e.target.value })} />
                </div>
              </div>
              <div className="field">
                <label>Guests (comma separated)</label>
                <input value={partyForm.guests} onChange={(e) => setPartyForm({ ...partyForm, guests: e.target.value })} placeholder="Ada, Louis" />
              </div>
              <button className="btn" type="submit">Add</button>
            </form>
            <table className="table">
              <thead>
                <tr><th>Party</th><th>Tier</th><th>Status</th><th>Code</th><th>Guests</th><th>Contact</th></tr>
              </thead>
              <tbody>
                {parties.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.party_name}</strong>
                      {p.message ? <div className="muted">{p.message}</div> : null}
                    </td>
                    <td>{p.tier}</td>
                    <td><span className={`badge ${p.status === "replied" ? "ok" : p.status === "invited" ? "warn" : "mute"}`}>{p.status}</span></td>
                    <td>{p.invite_code}</td>
                    <td>
                      {(p.guests || []).map((g) => (
                        <div key={g.id}>
                          {g.name}{" "}
                          {g.is_attending === 1 ? "· yes" : g.is_attending === 0 ? "· no" : "· —"}
                          {g.meal ? ` · ${g.meal}` : ""}
                        </div>
                      ))}
                    </td>
                    <td className="muted">{p.email}<br />{p.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {tab === "events" && (
          <>
            <form className="rsvp-box" onSubmit={addEvent} style={{ marginBottom: 24 }}>
              <h3 className="serif" style={{ fontSize: 22 }}>New event</h3>
              <div className="field"><label>Name</label><input required value={eventForm.name} onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })} /></div>
              <div className="row">
                <div className="field"><label>Date</label><input value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} placeholder="2026-10-17" /></div>
                <div className="field"><label>Start</label><input value={eventForm.start_time} onChange={(e) => setEventForm({ ...eventForm, start_time: e.target.value })} /></div>
                <div className="field"><label>End</label><input value={eventForm.end_time} onChange={(e) => setEventForm({ ...eventForm, end_time: e.target.value })} /></div>
              </div>
              <div className="row">
                <div className="field" style={{ flex: 1 }}><label>Venue</label><input value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} /></div>
                <div className="field"><label>Dress</label><input value={eventForm.dress_code} onChange={(e) => setEventForm({ ...eventForm, dress_code: e.target.value })} /></div>
              </div>
              <button className="btn" type="submit">Add event</button>
            </form>
            {events.map((ev) => (
              <article className="event-card" key={ev.id}>
                <div className="event-meta">{ev.date}<br />{ev.start_time}</div>
                <div>
                  <h3>{ev.name}</h3>
                  <p className="muted">{ev.venue} · {ev.dress_code}</p>
                </div>
              </article>
            ))}
          </>
        )}

        {tab === "photos" && (
          <>
            <div className="toolbar">
              {["cinematic", "poetic", "documentary"].map((s) => (
                <button key={s} className={style === s ? "btn" : "btn-ghost"} onClick={() => setStyle(s)}>{s}</button>
              ))}
              <button className="btn-wine" onClick={runAi}>Run AI pipeline</button>
              <label className="btn">
                Ingest photos
                <input type="file" accept="image/*" multiple hidden onChange={uploadStudio} />
              </label>
            </div>
            <div className="tabs">
              {["all", "keepers", "guest", "pending"].map((f) => (
                <button key={f} className={photoFilter === f ? "on" : ""} onClick={() => setPhotoFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="photo-grid">
              {filteredPhotos.map((p) => (
                <article className="photo-tile" key={p.id}>
                  <img src={p.url} alt="" />
                  <div className="meta">
                    <div className="score">{Math.round((p.final_rank || 0) * 100)} · {p.moment}</div>
                    <div>{p.caption}</div>
                    <div className="muted">{(p.faces || []).join(", ")} {p.guest_upload ? "· guest" : ""}</div>
                    <div className="row" style={{ marginTop: 8 }}>
                      <button className="btn-ghost" onClick={() => moderate(p.id, "approved", 1)}>Keep</button>
                      <button className="btn-ghost" onClick={() => moderate(p.id, "rejected", 0)}>Drop</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "campaigns" && (
          <>
            <p className="lede">Six lifecycle campaigns. Email + SMS are logged locally for this demo (Resend/Twilio-ready).</p>
            {campaigns.map((c) => (
              <article className="card" key={c.id} style={{ padding: 22, margin: "16px 0" }}>
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <div>
                    <div className="eyebrow">{c.campaign_key}</div>
                    <h3 className="serif" style={{ fontSize: 28 }}>{c.name}</h3>
                    <p><strong>{c.subject}</strong></p>
                    <p className="muted">{c.body}</p>
                    <p className="muted">SMS: {c.sms_body}</p>
                    <span className="badge">{c.status} · sent {c.sent_count}</span>
                  </div>
                  <div className="row" style={{ flexDirection: "column" }}>
                    <button className="btn" onClick={() => sendCampaign(c.id, ["email"])}>Send email</button>
                    <button className="btn-ghost" onClick={() => sendCampaign(c.id, ["sms"])}>Send SMS</button>
                    <button className="btn-wine" onClick={() => sendCampaign(c.id, ["email", "sms"])}>Both</button>
                  </div>
                </div>
              </article>
            ))}
            <h3 className="serif" style={{ fontSize: 24, marginTop: 28 }}>Outbox</h3>
            <table className="table">
              <thead><tr><th>When</th><th>Channel</th><th>To</th><th>Subject</th><th>Status</th></tr></thead>
              <tbody>
                {notifications.map((n) => (
                  <tr key={n.id}>
                    <td>{n.created_at}</td>
                    <td>{n.channel}</td>
                    <td>{n.recipient}</td>
                    <td>{n.subject || n.body?.slice(0, 48)}</td>
                    <td><span className="badge ok">{n.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {tab === "registry" && registry && (
          <table className="table">
            <thead><tr><th>Item</th><th>Funded</th><th>Goal</th><th>Recent gifts</th></tr></thead>
            <tbody>
              {registry.items.map((i) => (
                <tr key={i.id}>
                  <td>{i.name}<div className="muted">{i.category}</div></td>
                  <td>${i.funded}</td>
                  <td>${i.price}</td>
                  <td className="muted">
                    {registry.gifts.filter((g) => g.item_id === i.id).map((g) => `${g.guest_name} $${g.amount}`).join(" · ") || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "print" && (
          <table className="table">
            <thead><tr><th>ID</th><th>Format</th><th>Paper</th><th>Qty</th><th>Total</th><th>Ship</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.format}</td>
                  <td>{o.paper}</td>
                  <td>{o.quantity}</td>
                  <td>${o.total}</td>
                  <td>{o.shipping_name}<div className="muted">{o.shipping_address}</div></td>
                  <td><span className="badge warn">{o.status}</span></td>
                </tr>
              ))}
              {!orders.length && <tr><td colSpan="7" className="muted">No print orders yet. Place one from the album.</td></tr>}
            </tbody>
          </table>
        )}

        {tab === "content" && wedding && (
          <form className="rsvp-box" onSubmit={saveContent}>
            <div className="row">
              <div className="field" style={{ flex: 1 }}><label>Partner one</label><input value={wedding.couple_one} onChange={(e) => setWedding({ ...wedding, couple_one: e.target.value })} /></div>
              <div className="field" style={{ flex: 1 }}><label>Partner two</label><input value={wedding.couple_two} onChange={(e) => setWedding({ ...wedding, couple_two: e.target.value })} /></div>
            </div>
            <div className="row">
              <div className="field"><label>Date</label><input value={wedding.date} onChange={(e) => setWedding({ ...wedding, date: e.target.value })} /></div>
              <div className="field"><label>Time</label><input value={wedding.time || ""} onChange={(e) => setWedding({ ...wedding, time: e.target.value })} /></div>
              <div className="field"><label>City</label><input value={wedding.city || ""} onChange={(e) => setWedding({ ...wedding, city: e.target.value })} /></div>
            </div>
            <div className="field"><label>Venue</label><input value={wedding.venue || ""} onChange={(e) => setWedding({ ...wedding, venue: e.target.value })} /></div>
            <div className="field"><label>Address</label><input value={wedding.venue_address || ""} onChange={(e) => setWedding({ ...wedding, venue_address: e.target.value })} /></div>
            <div className="field"><label>Hashtag</label><input value={wedding.hashtag || ""} onChange={(e) => setWedding({ ...wedding, hashtag: e.target.value })} /></div>
            <div className="field"><label>Story</label><textarea value={wedding.story || ""} onChange={(e) => setWedding({ ...wedding, story: e.target.value })} /></div>
            <button className="btn" type="submit">Save content</button>
          </form>
        )}
      </main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
