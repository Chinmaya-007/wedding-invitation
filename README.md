# Chinmaya & Seema — Wedding Invitation

A lightweight, mobile-first wedding invitation website built with plain HTML, CSS and JavaScript. It is ready for GitHub Pages.

## Publish on GitHub Pages

1. Extract this ZIP file.
2. Open your GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload the contents of the `wedding-invitation-site` folder (including `assets/`) into the repository root. Do not upload only the outer folder.
5. Commit the changes.
6. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.

## Wedding content

Edit `config.js` to update names, dates, event times, venues, maps, photographs and the WhatsApp RSVP number. The current details were transcribed from the supplied three-page invitation PDF. Function venues/times not printed in the PDF have not been invented.

## Two invitation journeys

The opening screen offers separate Groom's side and Bride's side entry buttons. Each journey displays a distinct family welcome and sets the corresponding family label for RSVP messaging.

## RSVP behaviour

- **Yes, we're coming** opens WhatsApp with a pre-filled confirmation message once `whatsappNumber` is configured.
- **Sorry, can't attend** is intentionally a playful evasive button. It moves away on mouse approach, pointer/touch interaction and keyboard activation. It is a button, not a link, so it cannot accidentally navigate to a placeholder URL. On touch devices it dodges on touch start rather than depending on hover.

## Add photographs later

Place image files in `assets/` and set the matching photo paths in `config.js`. The couple illustration currently included is the line-art illustration from the invitation artwork.

## Local preview

Open `index.html` in a modern browser. For the most reliable preview, use a local static server (for example VS Code Live Server).


## Royal Botanical edition
This edition adds a velvet-curtain reveal, a cascading rose-petal entrance, and a warmer ivory / antique-gold / dusty-rose palette. The guest chooses the Groom's side or Bride's side; that choice opens the curtain and selects the matching family welcome. The wedding content remains editable in `config.js`.

### Publish an update
Upload the contents of this folder (including `assets/`) to the root of your existing GitHub repository and commit the changes. GitHub Pages will redeploy automatically.


## Aurora / Architectural Reveal edition
The previous curtain and falling-petal entrance has been removed. The new opening uses a deep forest-ink cinematic backdrop, a fine architectural arch that draws itself in stages, slowly appearing monogram and names, then a delayed family-side choice. On entry, subtle champagne light particles rise as the invitation transitions into the warm ivory site. No curtain, no flower/petal animation.
