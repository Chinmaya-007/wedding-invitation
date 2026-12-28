# Chinmaya & Seema — Ivory Garden Gate Wedding Invitation

A mobile-first, GitHub Pages-ready wedding invitation built with plain HTML, CSS and JavaScript.

## Current visual direction

- Warm ivory and light antique-gold opening palette.
- One elegant architectural gate, not layered circles.
- Twin green creepers grow up both sides of the gate; leaves unfurl and red / antique-gold blossoms open.
- Chinmaya & Seema's names reveal after the blossoms.
- Choosing the Groom's or Bride's family starts a cascade of gold, champagne, ruby and rose petals.
- The rest of the invitation uses a warm ivory editorial theme.

## Couple artwork

The hero uses an original colorful vector illustration of the bride and groom in traditional Indian wedding attire. It is embedded as SVG in `index.html`; the standalone scalable SVG is also available at `assets/couple-illustration.svg`.

## Animated wedding programme

The event artwork is selected from the event name in `config.js`:
- Matkore / Dev Pujan / Mandapchadan: ceremonial kalash.
- Haldi Lepan: turmeric bowl with animated splash.
- Barat Gaman: rocking dhol and sparkles.
- Vivah Panigrahan: sacred fire.
- Barabadhu Pratya Bartan: welcome diya.
- Reception: chandelier and glinting crystals.
- Sangeet: dancing figures are supported if a Sangeet event is added to the configuration. Sangeet is not listed in the current printed invitation.

## Wedding configuration

Edit `config.js` to update names, dates, event details, venues, map links, photographs and the WhatsApp RSVP number. The current wedding information was taken from the supplied three-page invitation PDF. The PDF does not list separate function venues or a Sangeet event, so none has been added.

## RSVP

- **Yes, we're coming** opens WhatsApp with a pre-filled message once `whatsappNumber` is configured.
- **Sorry, can't attend** is a playful evasive button on pointer, touch and keyboard interaction.

## Publish on GitHub Pages

1. Extract this ZIP.
2. Open your existing GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload the contents of the `wedding-invitation-site` folder, including `assets/`, into the repository root.
5. Commit the changes. GitHub Pages will redeploy automatically.

For a local preview, open `index.html` in a modern browser or run a local static server such as VS Code Live Server.

The site respects `prefers-reduced-motion` and includes responsive styling for mobile screens.
