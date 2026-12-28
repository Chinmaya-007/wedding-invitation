# Chinmaya & Seema — The Wedding Folio

A premium, mobile-first Indian wedding invitation website built with static HTML, CSS and JavaScript. It is ready for GitHub Pages.

## Visual direction

The experience uses pearl ivory paper, deep claret, champagne gold and editorial Bodoni typography. The visual language is intentionally restrained: a dimensional invitation folio, beautiful couple artwork, spacious typography and precise motion — no floral clip-art, repeated circles or decorative clutter.

## Opening sequence

1. The folio arrives with a perspective lift and a soft pool of light.
2. The envelope opens: the top flap rotates back, the front folds slide away and the invitation sheet rises.
3. A claret wax seal is revealed and fades out.
4. The invitation heading, names, date and venue reveal in a choreographed sequence.
5. The Groom's family and Bride's family choices appear last.
6. Selecting a family triggers an elegant gold / ruby petal transition into the main invitation.

The opening can be skipped. Devices with `prefers-reduced-motion` enabled receive the fully opened invitation without the animation.

## Main site

- Editorial two-column hero with generated full-length couple artwork.
- A formal invitation section with family details.
- Live countdown to 7 February 2027, 8:00 PM IST.
- Programme cards with a consistent, restrained motion system. Each event has a different subtle motif treatment rather than a cartoon illustration.
- Venue card with a direct Google Maps link.
- Separate Groom's family and Bride's family welcome wording and RSVP messages.
- WhatsApp RSVP confirmation once the family phone number is configured.
- Playful decline button that moves on mouse approach, touch, click and keyboard activation.
- Scroll-triggered reveals, progress indicator and mobile navigation.

## Motion system

The site uses GSAP 3.15.1 and ScrollTrigger from jsDelivr for choreographed timelines and scroll-triggered reveals. If the CDN is unavailable, the page remains usable with a no-library fallback. Reduced-motion settings are respected. The interaction does not hijack scrolling.

GSAP documentation: https://gsap.com/docs/

## Wedding configuration

Edit `config.js` to update:
- Names, wedding date and ceremony start time.
- Programme events, timings and event motif.
- Venue names, addresses, Maps URLs and venue photographs.
- Family information and WhatsApp RSVP number.
- Couple photograph path, if you later want to replace the included artwork.

Current event dates and details are transcribed from the supplied invitation PDF. The printed invitation does not list a Sangeet function or separate venues for every function, so these have not been invented.

## Publish on GitHub Pages

1. Extract this ZIP.
2. Open your existing GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload everything inside the `wedding-invitation-site` folder (including `assets/`) into the repository root.
5. Commit the changes.
6. GitHub Pages will redeploy automatically; the website URL stays the same.

For local preview, open `index.html` in a modern browser or run a local static server such as VS Code Live Server.

## Performance and accessibility

- The couple artwork is stored as a compressed WebP image.
- No build step or framework is required.
- Animation prefers transforms and opacity.
- Navigation and buttons are keyboard focusable.
- The site respects `prefers-reduced-motion`.
