# Chinmaya & Seema — Wedding Invitation Website

A lightweight, mobile-first wedding invitation website built with plain HTML, CSS and JavaScript. It is ready for GitHub Pages.

## Included
- Cinematic invitation-opening screen and animated page entrance
- Refined ivory invitation design inspired by the supplied printed invitation
- Couple illustration cropped from page 2 of the supplied invitation PDF
- Scroll reveals, subtle ornamental motion, animated countdown and scroll progress
- Wedding programme for 5–8 February 2027
- Royal Retreat venue details and Google Maps embed/link
- WhatsApp RSVP links
- Playful RSVP decline button that moves away when approached
- Responsive navigation and reduced-motion support

## Wedding details loaded from the supplied invitation
- Groom: Ayushman Chinmaya
- Bride: Ayushmati Seema
- Wedding: Sunday, 7 February 2027
- Venue: Royal Retreat, Sambalpur, Ainthapali (near Bhalupali Chowk)
- 5 February: Matkore, Dev Pujan & Mandapchadan
- 6 February: Haldi Lepan
- 7 February: Barat Gaman at 3:00 PM; Vivah Panigrahan from 8:00 PM to 11:00 PM
- 8 February: Barabadhu Pratya Bartan in the morning; Reception from 8:00 PM onwards
- Bride's family: Smt. Baidehi Bagh and Sri. Dhirendra Bagh of Deulmunda, Dist.: Subarnapur
- Warm regards: Smt. Parbati Sahoo and Sri. Jayanarayan Sahoo
- With best wishes from: The Sahoo Family and Relatives

The printed invitation does not specify a separate venue for every function, so only Royal Retreat is shown as a confirmed venue. Other function venues have not been invented.

## Before publishing
Open `config.js` and replace `whatsappNumber` with the family's WhatsApp number including country code and digits only (India: `91` followed by the number). Add couple and venue photographs to `assets/`, then set their paths in `config.js`.

The countdown targets 8:00 PM India Standard Time on 7 February 2027, matching the printed Vivah Panigrahan programme.

## Run locally
Open `index.html` in a browser. For the best local preview, use VS Code's Live Server extension.

## Publish with GitHub Pages
1. Create a public repository named `wedding-invitation`.
2. Upload the contents of this folder (not the outer folder) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

Your URL will be `https://YOUR-USERNAME.github.io/wedding-invitation/`.
