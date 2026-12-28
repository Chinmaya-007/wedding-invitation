# Chinmaya & Seema — Signature Wedding Invitation

A premium, mobile-first Indian wedding invitation built with plain HTML, CSS and JavaScript. It is ready for GitHub Pages.

## Design direction

The visual system pairs warm pearl ivory, champagne gold, deep claret and botanical green. The opening is a single architectural garden arch rather than a curtain or a stack of circles.

## Opening sequence

1. The gold architectural gate draws onto the page.
2. Twin green creepers grow up the gate columns.
3. Individual leaves unfurl along each stem.
4. Ruby and antique-gold blossoms open.
5. Chinmaya & Seema's names reveal letter by letter.
6. Date, location and the two family invitation choices arrive in sequence.
7. Choosing a family releases a layered gold, champagne and ruby petal cascade as the invitation transitions into the main site.

The animation is choreographed to finish in about five seconds. Devices set to reduced-motion display the content immediately.

## Couple artwork

The hero uses a custom high-resolution transparent illustration showing a groom in an ivory embroidered sherwani and a bride in a ruby-red lehenga. The image is stored at `assets/chinmaya-seema-couple.webp`.

## Animated wedding programme

Each function gets its own animated visual:
- Matkore / Dev Pujan / Mandapchadan: ceremonial kalash.
- Haldi Lepan: turmeric bowl with an animated splash.
- Barat Gaman: rocking dhol and celebratory sparkles.
- Vivah Panigrahan: animated sacred fire.
- Barabadhu Pratya Bartan: welcome diya.
- Reception: chandelier with glinting crystals.
- Sangeet: dancing figures are supported automatically if a Sangeet item is later added to the event list. Sangeet is not listed in the current printed invitation, so it has not been added as an event.

Scroll-triggered reveals, an animated countdown, responsive navigation, subtle portrait parallax and interactive RSVP controls are included.

## Wedding information

Edit `config.js` to update names, dates, function details, venues, map links, photographs and the WhatsApp RSVP number. Current details were transcribed from the supplied three-page invitation PDF; function venues or times not provided in the PDF have not been invented.

## Publish on GitHub Pages

1. Extract the ZIP.
2. Open the existing GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload everything inside the `wedding-invitation-site` folder, including `assets/`, into the repository root.
5. Commit the changes. GitHub Pages will redeploy automatically.

For local preview, open `index.html` in a modern browser or use a local static server such as VS Code Live Server.

## RSVP

- **Yes, we're coming** opens WhatsApp with a pre-filled confirmation message after `whatsappNumber` is configured.
- **Sorry, can't attend** is a playful evasive button on pointer, touch and keyboard interaction.

The project uses no build step and no required JavaScript framework.
