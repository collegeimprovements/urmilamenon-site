# urmilamenon.com

Marketing site for Urmila Menon (TEDx speaker & author). React + Vite static SPA,
deployed as a **Cloudflare Worker with static assets**. The contact form is handled
by the same Worker, which emails submissions via **Cloudflare Email Routing**.

Migrated off Manus → Cloudflare on 2026-07-07. All images/videos/PDFs are self-hosted
in `client/public/media/` (no external/Manus dependencies).

## Stack
- **Frontend:** Vite 7 + React 19 + Tailwind v4 (`client/`)
- **Backend:** one Cloudflare Worker (`worker/index.ts`) — serves the built site and
  handles `POST /api/contact`
- **Email:** Cloudflare Email Routing `send_email` binding
  - FROM: `noreply@urmilamenon.com` (domain has Email Routing enabled)
  - TO:   `urmilamenon.author@gmail.com` (a *verified destination address* in Email Routing)
  - Reply-To is set to the enquirer so replies go straight back to them.

## Develop
```bash
npm install
npm run dev          # vite dev server (frontend only, form POST won't work locally)
npx wrangler dev     # runs the Worker + assets locally (email is simulated, not sent)
```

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
npm run build        # vite build -> ./dist
env -u CLOUDFLARE_API_TOKEN npx wrangler deploy --tag live-<date>-manual
```
The custom domains (`urmilamenon.com`, `www.urmilamenon.com`) are declared in
`wrangler.jsonc` and stay attached.

## Editing content
All page content is in `client/src/components/sections/*.tsx`. Media lives in
`client/public/media/` and is referenced as `/media/<file>`. To add an image/video,
drop the file in that folder and reference it; merge to `main` to publish.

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
