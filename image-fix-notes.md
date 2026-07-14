# Image Fix Notes — Urmila Menon site

## Verified image findings

- TEDx replacement photo confirmed: `/manus-storage/WhatsAppImage2026-07-05at10.48.25AM_5160790b.jpeg`
  - Full-body shot on stage with TEDx HKUST letters visible and people visible on the projected screen/background.

- Bookstore portrait confirmed: `/manus-storage/WhatsAppImage2026-07-05at10.25.17AM_988089e2.jpeg`
  - Urmila is centered and clearly visible in the original. Cropping issue is likely from current object position, not the source image itself.

- Group holding books confirmed: `/manus-storage/WhatsAppImage2026-07-05at10.25.17AM(1)_66a5316a.jpeg`
  - Heads are fully visible in the original. Cropping issue should be fixed with a higher object position such as `center top`.

- WOHK poster confirmed: `/manus-storage/WhatsAppImage2026-07-05at10.49.13AM_2e9ebc8c.jpeg`
  - This is the tall orange/white "Meet Urmila" poster.

- Green Women keynote replacement candidates reviewed:
  - Joyful group photo: `/manus-storage/WhatsAppImage2026-07-05at10.42.45AM(4)_e73d8784.jpeg`
  - Presentation shot with visible speaker on stage: `/manus-storage/WhatsAppImage2026-07-05at10.42.45AM_1f052cde.jpeg`

## Resolved research

- Entrepreneur Stories YouTube URL found:
  - `https://www.youtube.com/watch?v=_vNwSqj1SdE`
  - Title: "Urmila Menon | How to embrace your vulnerability and turn it to your advantage!"

## Unresolved / important notes

- No standalone Vodafone / Multicultural Inclusion Network session photo was found in `/home/ubuntu/upload`.
- The Vodafone image appears to exist only inside the corporate one-pager PDF composition according to earlier file notes.
- AboutSection currently uses `/manus-storage/WhatsAppImage2026-07-05at10.49.13AM_8e1f2c3d.jpeg`, which does not match the known uploaded WOHK poster hash `_2e9ebc8c` and likely needs correction.

## Planned implementation direction

- SpeakingSection: swap TEDx image to `_5160790b`.
- ProgramsSection Schools grid: use Stamford, CUHK group photo, HK Academy assembly stage, and retain one school video or another school image as appropriate.
- BooksSection: adjust object positions so Urmila and heads remain visible.
- AboutSection: replace questionable path with the verified WOHK poster path, unless visual duplication in layout requires a different real portrait.
- MediaSection: embed YouTube video, fix Entrepreneur Stories team photo crop, replace Green Women closing keynote image with joyful group photo, and use an unused speaking image for the other Misfit Advantage photo slot.

## Source files reviewed

- `/home/ubuntu/upload/Entrpreneurstories.png`
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.49.13AM.jpeg`
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.48.25AM.jpeg`
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.25.17AM.jpeg`
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.25.17AM(1).jpeg`
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.42.45AM(4).jpeg`
- webpage extraction from YouTube and Banyan Workspace event page


## Corporate One-Pager Logo Extraction (new round)

- `/tmp/corp_logos/img-005.png` — Hong Kong Academy 25 Years logo (310x106)
- `/tmp/corp_logos/img-008.png` — Stamford American School Hong Kong logo (250x89)
- `/tmp/corp_logos/img-010.png` — CUHK (Chinese University of Hong Kong) logo (160x90)
- `/tmp/corp_logos/img-011.png` — Multicolor flower/network logo (132x58) — likely "Multicultural Inclusion Network" or similar
- `/tmp/corp_logos/img-013.png` — QR code — skip
- `/tmp/corp_logos/img-004.jpg` — small logo (219x54) — needs view
- `/tmp/corp_logos/img-006.jpg` — small logo (90x90) — needs view
- `/tmp/corp_logos/img-018.jpg` — medium image (68K) — needs view

## New pending fixes from user
1. Replace Trusted By / Featured logos with actual logos from corporate one-pager
2. Schools & Universities: second image must show Urmila or be replaced
3. Schools & Universities: third image must show teacher face next to Urmila
4. Bookstore: user may provide a landscape photo — for now fix crop
5. Photo below bookstore: move up to show more of body
6. Replace community call photo with white shirt photo
7. Entrepreneur Stories team photo crop still needs fixing
8. Speaking Highlights: first photo = CUHK teaching in front of class; remix layout so blue-dress photos not together; add HK Academy photo

## Confirmed corporate one-pager logos after image review

- `/tmp/corp_logos/img-004.jpg` — Multicultural Inclusion Network logo
- `/tmp/corp_logos/img-005.png` — Hong Kong Academy 25 Years logo
- `/tmp/corp_logos/img-006.jpg` — RTHK logo
- `/tmp/corp_logos/img-007.png` — Women of Hong Kong logo
- `/tmp/corp_logos/img-008.png` — Stamford American School Hong Kong logo
- `/tmp/corp_logos/img-010.png` — The Chinese University of Hong Kong logo
- `/tmp/corp_logos/img-017.png` — South China Morning Post logo
- `/tmp/corp_logos/img-018.jpg` — blank book mockup image, not for logo use

These are the actual extracted logos available to replace the current generic Trusted By / Featured logos.


## Newly reviewed photo candidates

- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.39.36AM(2).jpeg` — classroom discussion photo with Urmila seated and two students visible; not a teacher-next-to-Urmila image
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.39.36AM.jpeg` — CUHK teaching / front-of-class photo; strong candidate for Speaking Highlights first image
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.32.47AM(1).jpeg` — Hong Kong Academy assembly/stage photo with Urmila clearly visible; good alternate school image and speaking highlight asset
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.56.11AM.jpeg` — wide school assembly photo where Urmila is visible but small; useful as supporting school image only
- `/home/ubuntu/upload/WhatsAppImage2026-07-05at10.37.50AM(1).jpeg` — Women of Hong Kong panel photo in blue dress; not the requested white shirt photo

## Working interpretation for next edits
- Use CUHK teaching-in-front-of-class photo in Speaking Highlights first slot
- Add Hong Kong Academy stage/assembly photo to Speaking Highlights to break up the blue-dress images
- Revisit Schools grid using images where Urmila is more visible; third image still needs a better teacher-face-visible candidate if available in current assets
- Need to identify the actual white shirt photo from remaining uploads/current site assets before replacing community call photo
