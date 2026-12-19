import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";

export default function AlbumStudio() {
  const { slug } = useParams();
  const [albums, setAlbums] = useState([]);
  const [book, setBook] = useState(null);
  const [page, setPage] = useState(0);
  const [style, setStyle] = useState("cinematic");
  const [clusters, setClusters] = useState([]);
  const [filter, setFilter] = useState("");
  const [toast, setToast] = useState("");
  const [print, setPrint] = useState({ format: "linen-hardcover", paper: "cotton-rag", quantity: 1, shipping_name: "", shipping_address: "" });

  async function load() {
    const [a, c] = await Promise.all([api.albums(slug), api.clusters(slug)]);
    setAlbums(a);
    setClusters(c);
    if (a[0]) {
      const fb = await api.flipbook(a[0].id);
      setBook(fb);
      setPage(0);
    }
  }

  useEffect(() => { load().catch(console.error); }, [slug]);

  const photos = albums[0]?.photos || [];
  const shown = filter ? photos.filter((p) => (p.faces || []).includes(filter) || p.moment === filter) : photos;
  const spread = book?.pages?.[page];

  async function recaptionAll() {
    await api.curate(slug, style);
    setToast(`Captions rewritten in ${style} voice.`);
    await load();
  }

  async function recaptionOne(id) {
    await api.recaption(id, style);
    await load();
  }

  async function react(id, emoji) {
    await api.react(id, emoji, "Guest");
    await load();
  }

  async function orderPrint(e) {
    e.preventDefault();
    const order = await api.createPrintOrder(slug, { ...print, album_id: albums[0].id });
    setToast(`Print order #${order.id} · $${order.total} · ${order.status}`);
  }

  return (
    <div>
      <nav className="site-nav solid">
        <Link className="brand" to="/">Lumina</Link>
        <div className="nav-links">
          <Link to={`/w/${slug}`}>Wedding</Link>
          <Link to={`/w/${slug}/admin`}>Admin</Link>
        </div>
      </nav>
      <section style={{ paddingTop: 120 }}>
        <div className="section-kicker">Digital album</div>
        <h2 className="display">{albums[0]?.title || "Album"}</h2>
        <p className="lede">Flip through the sequenced book. Filter by face cluster. Re-voice captions. Order print.</p>
        <div className="toolbar">
          {["cinematic", "poetic", "documentary"].map((s) => (
            <button key={s} className={style === s ? "btn" : "btn-ghost"} onClick={() => setStyle(s)}>{s}</button>
          ))}
          <button className="btn-wine" onClick={recaptionAll}>Rewrite captions</button>
        </div>
        <div className="tabs">
          <button className={!filter ? "on" : ""} onClick={() => setFilter("")}>All</button>
          {clusters.map((c) => (
            <button key={c.id} className={filter === c.label ? "on" : ""} onClick={() => setFilter(c.label)}>
              {c.label} ({c.photo_count})
            </button>
          ))}
          {["Ceremony", "Portraits", "Dinner", "Dancing"].map((m) => (
            <button key={m} className={filter === m ? "on" : ""} onClick={() => setFilter(m)}>{m}</button>
          ))}
        </div>
      </section>

      {spread && !filter && (
        <div className="flipbook">
          {spread.type === "cover" || spread.type === "end" ? (
            <div className="cover-page" style={{ backgroundImage: `url(${spread.photo?.url || albums[0]?.cover_url})` }}>
              <div className="inner">
                <div className="eyebrow">Lumina Press</div>
                <h2>{spread.title}</h2>
              </div>
            </div>
          ) : (
            <div className="spread">
              <figure className="page">
                {spread.left && <img src={spread.left.url} alt="" />}
                <figcaption>{spread.left?.caption}</figcaption>
              </figure>
              <figure className="page">
                {spread.right && <img src={spread.right.url} alt="" />}
                <figcaption>{spread.right?.caption}</figcaption>
              </figure>
            </div>
          )}
          <div className="row" style={{ justifyContent: "space-between", marginTop: 16 }}>
            <button className="btn-ghost" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</button>
            <span className="muted">Spread {page + 1} / {book.pages.length}</span>
            <button className="btn" disabled={page >= book.pages.length - 1} onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        </div>
      )}

      <section>
        <div className="photo-grid">
          {shown.map((p) => (
            <article className="photo-tile" key={p.id}>
              <img src={p.url} alt="" />
              <div className="meta">
                <div className="score">{Math.round((p.final_rank || 0) * 100)}</div>
                <div>{p.moment}</div>
                <div>{p.caption}</div>
                <div className="row" style={{ marginTop: 8 }}>
                  <button className="btn-ghost" onClick={() => recaptionOne(p.id)}>Recaption</button>
                  <button className="btn-ghost" onClick={() => react(p.id, "♥")}>♥ {p.reaction_count || 0}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--paper-deep)" }}>
        <div className="section-kicker">Print on demand</div>
        <h2 className="display">Hold the night.</h2>
        <form className="rsvp-box" onSubmit={orderPrint}>
          <div className="field">
            <label>Format</label>
            <select value={print.format} onChange={(e) => setPrint({ ...print, format: e.target.value })}>
              <option value="linen-hardcover">Linen hardcover — $189</option>
              <option value="layflat">Layflat — $249</option>
              <option value="accordion">Accordion — $129</option>
              <option value="box-set">Box set — $320</option>
            </select>
          </div>
          <div className="field">
            <label>Paper</label>
            <select value={print.paper} onChange={(e) => setPrint({ ...print, paper: e.target.value })}>
              <option value="cotton-rag">Cotton rag (+$28)</option>
              <option value="luster">Photographic luster</option>
            </select>
          </div>
          <div className="field">
            <label>Quantity</label>
            <input type="number" min="1" value={print.quantity} onChange={(e) => setPrint({ ...print, quantity: Number(e.target.value) })} />
          </div>
          <div className="field">
            <label>Ship to</label>
            <input required value={print.shipping_name} onChange={(e) => setPrint({ ...print, shipping_name: e.target.value })} />
          </div>
          <div className="field">
            <label>Address</label>
            <textarea required value={print.shipping_address} onChange={(e) => setPrint({ ...print, shipping_address: e.target.value })} />
          </div>
          <button className="btn" type="submit">Place print order</button>
        </form>
      </section>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
