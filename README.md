# urmilamenon.com

Marketing site for Urmila Menon (TEDx speaker & author). A pre-rendered static site (34 pages),
deployed as a **Cloudflare Worker with static assets**. The contact form is handled
by the same Worker, which emails submissions via **Cloudflare Email Routing**.

Migrated off Manus → Cloudflare on 2026-07-07. All images/videos/PDFs are self-hosted
in `client/public/media/` (no external/Manus dependencies).

## Stack
- **Frontend:** the approved 2027 build in `client/approved/`: one compiled React bundle
  (`site.js`) and stylesheet (`site.css`). `npm run build` opens every page in headless Chrome
  and writes it to `dist/` as its own HTML file, with its own title, description, canonical
  link and social card, plus `sitemap.xml` and `robots.txt`.
- **Legacy:** `client/src/` and `client/public/` (the old Vite single-page app) are no longer
  built or published, apart from the favicons in `client/public/`. Editing them changes nothing
  on the live site.
- **Backend:** one Cloudflare Worker (`worker/index.ts`) — serves the built site and
  handles `POST /api/contact`
- **Email:** Cloudflare Email Routing `send_email` binding
  - FROM: `noreply@urmilamenon.com` (domain has Email Routing enabled)
  - TO:   `urmilamenon.author@gmail.com` (a *verified destination address* in Email Routing)
  - Reply-To is set to the enquirer so replies go straight back to them.

## Develop
```bash
npm install
npm run build        # needs Node 24 and Chrome; writes ./dist
npm run preview      # serves ./dist on http://127.0.0.1:4173 (the form POST won't work here)
npx wrangler dev     # runs the Worker + assets locally (email is simulated, not sent)
```
The build needs a Chrome executable. If `google-chrome` is not on your PATH, point `CHROME` at
one, e.g. `CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run build`.

## Test
```bash
npm run check                      # type checks (Worker and the legacy source)
node tests/worker.mjs              # contact form handling, with a simulated mail transport
python tests/audit.py              # after a build: titles, canonicals, links, images for all pages
# with `npm run preview` running (needs lxml and Playwright for Python, and CHROME set):
python tests/cards.py              # crawler access and the speaker reel's WhatsApp card
SHOTS=/tmp/shots python tests/browser.py   # menus, reel playback and seeking, enquiry form
python tests/widths.py             # no sideways scrolling from 320 to 1440 px
```
`PREFLIGHT.md` is the hand-over note that came with the 2027 build, and lists what was and was
not checked before it was integrated.

## Preview before publishing
```bash
npm run build
env -u CLOUDFLARE_API_TOKEN npx wrangler versions upload --preview-alias <name>
```
This uploads the build without touching the live site and prints a preview URL
(`<name>-urmilamenon-site.<subdomain>.workers.dev`). The contact form on a preview URL sends
real email.

## Build & Deploy
Changes reach `main` through a pull request (no approval needed); direct pushes are blocked.
Every merge is built and published to the live site by `.github/workflows/deploy.yml`.
Other branches are not deployed.

Each deployment is tagged `live-<date>.<run number>` (e.g. `live-2026-12-24.1`), both as a
git tag on the deployed commit and as the version tag in Cloudflare
(`npx wrangler deployments list`).

The workflow needs a `CLOUDFLARE_API_TOKEN` secret in the GitHub `production` environment
(Edit Cloudflare Workers template, on the account that hosts the site).

To deploy by hand, with `npx wrangler login` on that account:
```bash
npm run build        # -> ./dist (Node 24 and Chrome)
env -u CLOUDFLARE_API_TOKEN npx wrangler deploy --tag live-<date>-manual
```
The custom domains (`urmilamenon.com`, `www.urmilamenon.com`) are declared in
`wrangler.jsonc` and stay attached.

## Editing content
Everything published comes from `client/approved/`:

| To change | Edit |
| --- | --- |
| Page text, layout, navigation, the lists of engagements, topics and articles | `client/approved/site.js` |
| Styles | `client/approved/site.css` |
| Page titles and descriptions (search results, social cards) | `client/approved/catalog.mjs` |
| Social card images, structured data, `robots.txt`, the sitemap | `client/approved/build.mjs` |
| Analytics, fonts and favicon tags in every page's `<head>` | `client/approved/tags.html` |
| Images, videos, PDFs | `client/approved/public/media/`, referenced as `/media/<file>` |
| Smaller image variants | `client/approved/public/responsive/` |
| Speaker kit downloads | `client/approved/public/kit/` |
| Response headers | `client/approved/public/_headers` |
| Contact form handling | `worker/index.ts` |

`site.js` is a compiled bundle, not source: there are no TSX files behind it any more. Small
text edits can be made in it directly (search for the sentence). A larger change is better made
in a fresh export of the design, which then replaces `site.js` and `site.css`.

Two things to keep in step with `site.js`:
- The build reads the lists of events, topics, URLs and articles out of the bundle by their
  compiled names (`co`, `ar`, `Wa`, `Ju`, see the `window.catalog` line in
  `client/approved/serve.mjs`). A new export will rename them, so update that line with it.
- Some files in `media/` are WebP images that kept a `.jpg`, `.jpeg` or `.png` name. Each one is
  listed in `public/_headers` so it is served as `image/webp`. Add a line there for any new one.

The sitemap is generated from the pages the build finds, so a new engagement or article gets its
own page and sitemap entry without further work. Merge to `main` to publish.

Videos (`/media/*.mp4`) are served through the Worker, because Cloudflare static assets ignore
`Range` requests and Safari won't play or seek a video without them. The build lists each video's
size in `dist/video-sizes.json` for this. New videos are picked up automatically.

> Note: Cloudflare static assets have a **25 MiB per-file limit**. Keep videos under that
> (the Green Women reel was compressed to ~15 MB / 720p for this reason).

## DNS (all on Cloudflare, zone `urmilamenon.com`)
- `urmilamenon.com` + `www` → proxied AAAA records auto-managed by the Worker custom domain.
- `MX` (route1/2/3.mx.cloudflare.net), `SPF`, `DKIM` → Cloudflare Email Routing. **Do not delete.**
- The old `cname.manus.space` records were removed.

## If the form ever stops emailing
1. Confirm `urmilamenon.author@gmail.com` is still a **verified** destination in
   Cloudflare dashboard → Email Routing → Destination addresses.
2. Confirm Email Routing is enabled for the zone.
3. `npx wrangler tail urmilamenon-site` and submit the form to see the error.
