# Urmila Menon · Private production review

Prepared 1 January 2027. No commit, upload to the host, or deployment. Keep this package off the deployment branch until approved.

## Integration scope

This is a local source overlay for collegeimprovements/urmilamenon-site, based on the repository package, worker and Cloudflare configuration and approved Preview 33. There was no writable checkout. Compare the files with the target branch before applying them. Pushing to main can trigger deployment. The existing source tree and lockfile stay in the repository. The new build entry uses the extracted React bundle and stylesheet in client/approved, not the legacy Vite pages. It preserves the compiled preview UI, so further edits in the older TSX files do not propagate to this build. The standalone review file is not a production dependency.

Node 24 and Chrome are required for the static build. Set CHROME to a Chrome executable if google-chrome is not on PATH. From the root run npm run build, then npm run preview for local review on 127.0.0.1 port 4173. The server is for static review only. Contact requests require the Cloudflare worker. Never deploy the standalone HTML file.

## Local checks

- Navigation rendered at 320, 375, 390, 430, 768, 1024, 1280, 1366 and 1440 CSS pixels with no horizontal overflow. Checked submenu switching, desktop Escape dismissal, Engagements navigation, the homepage reel link and Book Urmila. Screenshot tests blocked external requests including hosted fonts. Font declarations were retained.
- Production assets are separate files. Added 36 smaller WebP variants, retained full images and supplied WebP MIME overrides where needed. The 4 min 12 s local reel weighs about 23 MiB. The Mace, Buro Happold and Secretariat marks are the approved event artwork. Those three logos could not be confirmed in the available reel.
- All 34 sitemap URLs returned HTML with main content for simulated Googlebot and OAI-SearchBot. Each has a unique title and description, a self-canonical on https://urmilamenon.com, one H1 and index/follow. No missing internal link, fragment or referenced image in the static audit. Preview 33 was a single noindex file, so missing per-page metadata was supplied from page content. Structured data parsed locally. Video upload date was omitted because it was unverified. Google video rich result eligibility remains unconfirmed.
- Mobile Chrome emulation played the chosen reel inline after a tap, unmuted, with no YouTube redirect. Byte-range response 206 and playback after seeking to 175 seconds passed. The dedicated page retains booking and transcript access. Physical devices and audio output remain unverified.
- WhatsApp user-agent test retrieved reel-specific title, description, URL and 1200 × 630 JPEG (137909 bytes) without JavaScript. Actual WhatsApp rendering, external CDN or firewall behaviour and public search indexing cannot be established from localhost.
- Enquiry form blocked invalid email, sent the expected test payload and displayed success with a simulated response. Worker tests covered required fields, invalid email, wrong method, spam trap, reply address, optional details and delivery failures with mock MIME and transport. No external email sent.

## Remaining review gates

Check the overlay against a full checkout, run the repository type checks and validate the Cloudflare build, routes and headers. Check fonts, iOS Safari and Android Chrome playback, a real WhatsApp share and a controlled inbox receipt using an authorised reachable build. Verify live robots access and rich results before relying on discoverability. These checks have not been run.

## Repeat the tests

Run python tests/audit.py and node tests/worker.mjs after building. With the review server running, run python tests/cards.py, python tests/browser.py and python tests/widths.py. Install lxml and Playwright for Python and set CHROME for the browser tests. Screenshots go to /mnt/data by default.
