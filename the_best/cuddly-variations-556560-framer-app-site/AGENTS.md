# Mariam & Rayan — Wedding Invitation · 19 December 2026 — guide for AI assistants (Claude, Cursor, Copilot…)

Static export of the Framer site https://cuddly-variations-556560.framer.app/, made by Framer Extractor.

## ▶ Run it (do this, nothing else)

```bash
npm start
```

That runs `node preview-server.mjs` (Node.js only, no install needed) and opens http://localhost:8080 — it moves to the next free port if 8080 is busy and prints the real address. The CMS is at **/cms/** on that same address.

**Then tell the user the links it printed:** `Your site` and `CMS` (e.g. http://localhost:8080 and http://localhost:8080/cms/).

`npx serve` and `npx http-server` also work here: this folder's package.json maps them to the same server (so the CMS can save and both links are printed). **Do not** use `python -m http.server`, Vite or VS Code Live Server:
- page folders whose names contain dots (e.g. `article/my.site/`) show a folder listing instead of the page,
- the CMS can't save: Publish only works through `preview-server.mjs` (it writes into this folder via a localhost-only `/api/fx-cms`),
- unknown URLs won't get the site's `404.html`.

No build step, no `npm install` needed to run locally. Never open `index.html` via `file://`.

To deploy: upload the folder as-is (Netlify Drop, Vercel, Cloudflare Pages, GitHub Pages). No build step.

## ▶ Deploy with a working CMS (follow exactly when the user asks to deploy / "set up the CMS")

The CMS at `/cms` saves online only on hosts that run its function (`api/fx-cms`): **Vercel** (best) or **Netlify**. On files-only hosts (Netlify Drop, GitHub Pages, Cloudflare upload) the user edits locally (`npm start` → `/cms` → Publish saves into this folder) and uploads the folder again.

1. **Ask the user for a CMS password.** Never invent, print or commit one. It becomes the `FX_ADMIN_PASSWORD` environment variable.
2. **Vercel via CLI** (no Git; changes go live in seconds through Vercel Blob):
   ```bash
   npx vercel deploy --prod --yes                     # first deploy, creates the project
   printf '%s' "<password>" | npx vercel env add FX_ADMIN_PASSWORD production
   npx vercel blob create-store <project>-cms --access public --yes   # connects Blob, adds BLOB_READ_WRITE_TOKEN
   npx vercel deploy --prod --yes                     # redeploy so the variables apply
   ```
3. **Vercel + GitHub** (every publish is a commit): push this folder to a GitHub repo, import it on Vercel (or `npx vercel link` + `npx vercel git connect`). Add `FX_ADMIN_PASSWORD`, `GITHUB_REPO` (`owner/name`) and optionally `GITHUB_BRANCH`. **Ask the user** to create a fine-grained GitHub token (Contents: Read and write, only this repo) and add it as `GITHUB_TOKEN` in the Vercel dashboard themselves — never handle the token. Also create a Blob store (command above) so edits are live in seconds *and* committed. Redeploy.
4. **Netlify** (Git-connected site): same variables as step 3 except Blob (Vercel only); Netlify redeploys after each commit.
5. **Verify:** `curl -s <site>/api/fx-cms` must show `"configured":true` and `"blob":true` and/or `"github":true`.
6. **Finish by giving the user exactly two links:**
   - **Site:** `<site URL>`
   - **CMS:** `<site URL>/cms/` — sign in with the password they chose.

**"Update my live site":** CLI setup → `npx vercel deploy --prod --yes` in this folder (same project). GitHub setup → commit and push; Vercel redeploys. Then give the two links again.

Notes: avoid "github" in a `*.vercel.app` project name (browser phishing filters block such addresses). Publishing mode is automatic: local folder → Blob+GitHub → Blob → GitHub → download.

## Layout
- `index.html`, `<page>/index.html`: one pre-rendered HTML file per page. Framer hydrates them with React.
- `assets/js/*.mjs`: Framer runtime + page/component modules. Minified; asset URLs inside were rewritten to local paths. **Don't reformat or bundle.**
- `assets/images|fonts|videos|cursors/`: local copies of every asset. `styles.css`: empty, for your own CSS overrides (loads last; Framer's styles stay inline in each page).
- `404.html`, `sitemap.xml`, `robots.txt`, `.nojekyll`.
- `cms/`: the CMS editor app (prebuilt). `cms/fx-site.json` maps collections → fields, data files, JS modules and item pages. `cms/data/*.csv|json`: read-only exports.
- `assets/cms/*.framercms`: **binary** CMS data that Framer reads at runtime.
- `api/`, `netlify/functions/`, `fx-server/handler.mjs`, `middleware.js`, `package.json`, `netlify.toml`: optional backend for publishing from the live `/cms` (GitHub commit or Vercel Blob). Env: `FX_ADMIN_PASSWORD`, `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH`, `GITHUB_DIR`, `BLOB_READ_WRITE_TOKEN`.

## Injected at the top of every page's <head> (keep it first)
1. Root detection: `var P="<page path>"` works out the site root (domain root, subfolder or file://) and writes `<base href>`. If you add or move a page, set `P` to its folder path.
2. URL shim: `new URL("assets/…")` resolves against the page base (Framer's image code needs absolute URLs).
3. CMS fetch interceptor: requests for `*.framercms` are served from `assets/cms/`, including Framer's `?range=a-b,c-d` partial reads (bytes are sliced locally).

## Editing rules
- **Text on non-CMS pages lives in the JS page modules as well as the HTML.** To change it, update the string in the page's HTML *and* in the matching `assets/js/*.mjs`, or the old text returns on hydration. Safer: change it in Framer and re-export.
- **Styling:** put CSS overrides in `styles.css` (it loads after Framer's styles). Don't move Framer's inline `<style>` blocks out of the pages.
- **CMS content: never hand-edit `assets/cms/*.framercms`.** Items are located by byte offset through index files. Use the CMS at `/cms`. On publish it re-encodes the data, sets the collection module's `indexes:[]` so Framer scans instead of seeking, removes `__framer__handoverData` from pages, and patches/creates item pages.
- `cms/data/*` are generated copies. Editing them changes nothing on the site.
- Don't remove `data-framer-*` attributes or the `<!--$-->` hydration comments; animations depend on them.
