# Chinmaya & Seema — The Grand Celebration

A mobile-first Indian wedding invitation website made with HTML, CSS and JavaScript. It is designed for GitHub Pages and does not require a build step.

## Art direction

This version uses a single cinematic palace-at-dusk scene as the visual anchor: carved sandstone architecture, warm lantern light, reflective marble and a blue-hour sky. A detailed, transparent couple portrait sits in the foreground. The palette is deep claret, champagne gold, warm ivory and sunset rose.

The goal is one memorable visual idea, executed consistently, rather than a collection of unrelated decoration and animation.

## Motion design

- Full-screen palace scene arrives with a slow camera push and atmospheric light.
- Gold dust motes drift at different speeds.
- The couple portrait rises into the scene with depth and soft focus-to-sharp reveal.
- Names reveal in a carefully staggered character animation.
- Family invitation buttons arrive last, with a subtle metallic sweep.
- Selecting a family triggers a restrained ruby/champagne petal transition and scrolls to the invitation.
- ScrollTrigger choreographs section reveals, countdown digits, the invitation card and venue panel.
- Function cards use a shared visual system with a distinct motif per ceremony: ritual kalash, Haldi pigment splash, Dhol, sacred fire, welcome diya and reception chandelier.
- Motion respects `prefers-reduced-motion`; if GSAP is unavailable, essential content still displays and CSS/IntersectionObserver fallbacks are used.

The animation uses GSAP 3.15.1 and ScrollTrigger from jsDelivr. See https://gsap.com/docs/ and https://www.npmjs.com/package/gsap.

## Wedding information

All event details are configured in `config.js` and transcribed from the supplied invitation PDF. The file includes:
- Chinmaya and Seema's names.
- 7 February 2027 wedding date and 8:00 PM IST countdown target.
- Ceremony dates and times.
- Royal Retreat, Ainthapali, Sambalpur venue details.
- Bride's family line and Sahoo family hosts.
- WhatsApp number placeholder and photo replacement path.

A Sangeet motif is available if the event is added later, but Sangeet is not listed in the invitation PDF, so it has not been added to the programme.

## Add photographs / update details later

- Replace `assets/chinmaya-seema-couple.webp` with your chosen couple portrait, keeping the same filename, or update the image path in `index.html`.
- Add a couple photograph path in `config.js` only after editing the hero markup if you prefer a photo over the supplied artwork.
- Add venue photos later by creating a venue image element or updating its section.
- Put your family WhatsApp number in `config.js` using country code and digits only, e.g. `91XXXXXXXXXX`.
- Edit names, times and confirmed function details in `config.js`.

## Publish on GitHub Pages

1. Extract this ZIP.
2. Open the existing GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload all files and folders from inside `wedding-invitation-site` into the repository root, including `assets/`, `index.html`, `styles.css`, `app.js`, `config.js` and `.nojekyll`.
5. Click **Commit changes**.
6. In **Settings → Pages**, make sure the source is **Deploy from a branch**, branch `main`, folder `/(root)`.
7. Save. Your GitHub Pages URL stays the same.

## Notes

- The website is static; no backend or database is needed.
- Google Maps opens the configured venue search.
- RSVP yes opens WhatsApp once `whatsappNumber` is set.
- The decline button evades pointer, touch, click and keyboard interaction by design.
- The site is responsive and honours reduced-motion preferences.


## Responsive layout update

The responsive stylesheet now has dedicated layouts for:
- Compact phones down to 320px wide.
- Typical Android and iPhone portrait sizes.
- Short-height phones, where the hero compresses the portrait to keep the family choices visible before the invitation unlocks.
- Phone landscape orientation.
- Tablet portrait and tablet landscape.
- Touch devices, where hover-only blur and pointer effects are removed.

Mobile details include thumb-sized navigation and RSVP controls, a two-column family selector, a stacked hero, full-width event cards, a four-part countdown that fits narrow screens, safe-area spacing for notched phones, and prevention of horizontal page overflow.


## V6 updates

- Family selection now switches the invitation copy, family names, closing family message and celebration programme between the Sahoo (groom) and Bagh (bride) sides.
- Bride-side programme: Haldi on 7 February 2027, 10:30–11:00 AM; Reception from 6:00 PM; Wedding Ceremony from 8:00 PM.
- Added a swipeable ten-photo sample Memory Lane scrapbook with tilted prints and dotted timeline styling. Replace the Picsum sample image URLs in `app.js` with your own photos when ready.
- Added a venue-reference photograph for Hotel Royal Retreat, linked to the venue's official gallery. If the remote image is unavailable, the site falls back to its included palace scene image.
- Updated cache-busting versions to `styles.css?v=6` and `app.js?v=6`.
