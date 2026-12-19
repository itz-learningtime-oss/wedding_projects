# Mira & Theo — 12.06.2027

Exported from https://heavy-channel-252005.framer.app/ on December 18, 2026 with **Framer Extractor**. 1 page · 7 CMS collections.

## ⚡ Quick start (no coding needed)

1. **Preview:** double-click `preview-mac.command` (Mac) or `preview-windows.bat` (Windows). Your site opens at http://localhost:8080 — keep that window open while you work. It shows your site link and your CMS link.
   *Mac says "unidentified developer"? Right-click the file → Open → Open. Asked to install Node.js? It's free at nodejs.org.*
2. **Edit content:** open http://localhost:8080/cms/ — click Publish and your edits are saved into this folder.
3. **Go live:** drag this whole folder onto **https://app.netlify.com/drop**. Free, live in seconds.
4. **Update later:** make your changes, then on Netlify open your site → **Deploys** → drag the folder in again.

Developers and AI tools: `npm start` (or `npx serve`) does the same as step 1 and prints your site and CMS links.

> Don't double-click `index.html` or use `python -m http.server` / VS Code Live Server: some pages won't open and the CMS can't save. Use the preview launcher, `npm start` or `npx serve` (in this folder it runs the site's own server).

## 🤖 Using Claude Code, Codex, Cursor or another AI tool

Open this folder in your tool and just say what you want. Claude Code reads **CLAUDE.md**; Codex, Cursor and most others read **AGENTS.md** (same instructions).

| Say this | What happens |
|---|---|
| *"Run this site"* | Runs `npm start` and gives you your site link and your CMS link |
| *"Deploy this site to Vercel and set up the CMS"* | Asks you for a CMS password, deploys, connects Vercel Blob (edits go live in seconds) and gives you two links: **your site** and **your CMS** |
| *"Put this site on GitHub and Vercel with the CMS"* | Same, plus a private GitHub repo so every edit is also a commit. It asks you to create a GitHub token yourself |
| *"Update my live site"* | Uploads your latest local changes to the same site |

You'll be asked to sign in to Vercel/GitHub in your browser the first time. Your CMS password is never saved in this folder.

---

## ✏️ Edit your content (CMS)

1. Start the preview (step 1 above).
2. Open **http://localhost:8080/cms/**
3. Pick an item on the left. The middle shows your real site, scrolled to that item. Change fields on the right and the page updates as you type.
4. Click **Publish** (top-right or the bar at the bottom).

**Saving is automatic.** Every change is kept in this browser, even if you close the tab. **Publish** puts your changes on the site — the CMS picks the right way by itself:
- **On your computer:** saved straight into this folder. Then upload the folder again (Netlify Drop: your site → Deploys → drag the folder in).
- **On your live site** (after the setup below): one click and the live site updates.

**Your collections**

| Collection | Items | Pages |
|---|---|---|
| Guest information | 4 | shown inside other pages |
| FAQ | 7 | shown inside other pages |
| Our story | 4 | shown inside other pages |
| Nearby | 3 | shown inside other pages |
| Gallery | 10 | shown inside other pages |
| Wedding details | 1 | shown inside other pages |
| Schedule | 6 | shown inside other pages |

**Move your content elsewhere:** in the CMS, open **Export** for WordPress, Notion, Airtable, Webflow, Google Sheets or JSON. Each download includes every collection.

> Edits made in the CMS change this exported site only. Your Framer project isn't touched, so if you export from Framer again later, CMS-only edits are replaced.

### Edit from your live site (optional)

| Setup | You get | Publish speed |
|---|---|---|
| **Vercel + Blob** | Edit at `your-site/cms` from anywhere | Live in seconds |
| **Vercel + GitHub + Blob** | Same, and every publish is a GitHub commit (history, backups) | Live in seconds |
| **Vercel or Netlify + GitHub** | Every publish is a commit, the host redeploys | ~30 seconds |
| **Netlify Drop / GitHub Pages** | Edit on your computer, upload the folder again | When you upload |

**Doing it yourself (Vercel, ~2 minutes):**
1. Deploy this folder to Vercel (import a GitHub repo at vercel.com/new, or run `npx vercel` here).
2. Project → **Settings → Environment Variables** → add `FX_ADMIN_PASSWORD` = a password you choose. That's your CMS password.
3. Project → **Storage → Create → Blob** → connect it to the project (instant publishing).
4. **Deployments → ⋯ → Redeploy.** Open `your-site/cms` and sign in.

If you open `/cms` on your live site before this, it shows these same steps.

| Variable | What it's for |
|---|---|
| `FX_ADMIN_PASSWORD` | **Required.** Password to open `/cms` on the live site |
| `BLOB_READ_WRITE_TOKEN` | Added when you connect a **Vercel Blob** store → changes go live in seconds |
| `GITHUB_TOKEN` + `GITHUB_REPO` | Optional: every publish is also a GitHub commit (token: fine-grained, Contents read & write) |

The CMS is password-protected and hidden from search engines.

---

## 🚀 Deploy (free)

| Host | How |
|---|---|
| **Netlify** | Drag the folder onto https://app.netlify.com/drop |
| **Vercel** | Import a GitHub repo at https://vercel.com/new, or run `npx vercel` here |
| **Cloudflare Pages** | https://pages.cloudflare.com → Upload assets → choose this folder |
| **GitHub Pages** | Upload to a repo → Settings → Pages → Deploy from branch |

No build step. **Custom domain:** add it in your host's settings, then point your DNS there (remove it from Framer first).

**Update the design later:** change it in Framer → publish → export again → redeploy.

---

## 🔎 SEO

- Canonical URLs follow the domain you deploy to, so Google treats your new domain as the original.
- In `sitemap.xml`, replace `https://YOUR-DOMAIN.com` with your domain, then add the `Sitemap:` line in `robots.txt` and submit it in Google Search Console.
- ⚠️ 1 page(s) are set to **noindex** in Framer, so search engines skip them (e.g. `/404`).

---

## 🧩 Good to know

- **Forms** still send to Framer. For full independence, point them to Formspree, Web3Forms or Basin.
- **Password-protected pages, site search and language switcher** rely on Framer's servers and may not work.
- **Changing text on non-CMS pages:** edit it in Framer and export again. Framer re-renders pages from its JavaScript when they load, so edits made only in the HTML can be undone.

## 🔧 Troubleshooting

| Problem | Fix |
|---|---|
| Blank page / no animations | Use the preview script or a host, not a double-clicked file |
| Page not found on the host | Check that the page folder exists (e.g. `blog/my-item/index.html`) |
| CMS says it can't load | Open it through the preview script: http://localhost:8080/cms/ |

---

🤖 AI tools: see "Using Claude Code, Codex, Cursor" above. CLAUDE.md / AGENTS.md explain how this export works and what's safe to change.

*Only export sites you own or have permission to export.*
