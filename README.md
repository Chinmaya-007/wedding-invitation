# Wedding Invitation Website

A lightweight, mobile-first digital wedding invitation built with plain HTML, CSS and JavaScript. It is designed to publish directly with GitHub Pages; no build tools, framework installation or backend are required.

## Preview locally

Open `index.html` in a browser. For the most reliable local preview, run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your wedding details

Edit **`config.js`**. This is the single source of wedding content:

- Couple names, family name, date and location
- Countdown date and time (`YYYY-MM-DDTHH:MM:SS`, interpreted in each visitor's local timezone)
- Wedding functions and their venue IDs
- Venue names, addresses, Google Maps search links and optional photographs
- Family WhatsApp number (country code + number, digits only)

The starter values are illustrative placeholders. Replace them before sharing the website publicly. The event list is automatically sorted by date. Each event's `venueId` should match an `id` in the `venues` array.

### Add photographs

1. Copy image files into the `assets/` folder.
2. Set `couplePhoto: "assets/couple.jpg"` for the main couple photo.
3. Set a venue's `photo: "assets/venue.jpg"` for its venue photograph.
4. Use compressed JPG or WebP images for faster mobile loading.

If a photo field is empty, a tasteful placeholder remains visible.

### WhatsApp RSVP

Set `whatsappNumber` to the family number with country code and digits only, for example `91` followed by the 10-digit Indian mobile number. The two RSVP links generate separate pre-filled messages. No form data is collected or stored.

## Publish with GitHub Pages

1. Create a new repository on GitHub (for example, `wedding-invitation`).
2. Upload **all files and the `assets` folder** from this project to the repository's root. Keep `index.html`, `config.js`, `app.js` and `styles.css` at the root level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the Pages deployment to finish. Your site will be available at `https://YOUR-USERNAME.github.io/wedding-invitation/` (the exact URL appears in Settings → Pages).

Whenever you update `config.js` or replace photos and push the changes to `main`, GitHub Pages republishes the site automatically.

## Notes

- Google Maps embeds and map links require an internet connection and use Google Maps' public URL/embed interface; no API key is required for this starter implementation.
- Google Fonts are loaded online. If unavailable, elegant system serif/sans-serif fallbacks are used.
- The countdown uses the visitor's local browser time. For guests across time zones, set the countdown to the intended local wedding time and confirm the display behavior you prefer before launch.
- This is a static website. It does not include guest tracking, a database, analytics or a private RSVP dashboard.
