(() => {
  const c = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const safe = (value, fallback = "") => value || fallback;
  const parseDate = (value) => {
    if (!value) return null;
    const [y, m, d] = value.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const formatDate = (value, options = { day: "numeric", month: "long", year: "numeric" }) => {
    const date = parseDate(value);
    return date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat("en-IN", options).format(date) : "Date to be announced";
  };
  const setText = (id, value) => { if ($(id)) $(id).textContent = value; };

  const groom = safe(c.groomName, "Groom Name");
  const bride = safe(c.brideName, "Bride Name");
  setText("groomName", groom);
  setText("brideName", bride);
  setText("monogram", `${groom.charAt(0)}  ✦  ${bride.charAt(0)}`);
  setText("welcomeEyebrow", safe(c.welcomeEyebrow, "WITH THE BLESSINGS OF OUR FAMILIES"));
  setText("heroLocation", safe(c.weddingLocationShort, "Wedding Venue · City"));
  setText("heroDay", formatDate(c.weddingDate, { day: "2-digit", month: "short", year: "numeric" }).toUpperCase());
  setText("heroDate", `INVITE YOU TO CELEBRATE THEIR WEDDING · ${formatDate(c.weddingDate).toUpperCase()}`);
  setText("familyName", safe(c.familyName, "THE FAMILY"));
  setText("closingDate", formatDate(c.weddingDate, { day: "2-digit", month: "long", year: "numeric" }).toUpperCase());
  setText("footerNames", `${groom.toUpperCase()} & ${bride.toUpperCase()}`);
  if (c.introMessage) document.querySelector(".story-copy").textContent = c.introMessage;

  if (c.couplePhoto) {
    const photo = $("couplePhoto");
    photo.style.backgroundImage = `linear-gradient(0deg, rgba(30,25,20,.18), rgba(30,25,20,.02)), url("${c.couplePhoto}")`;
    photo.classList.add("has-photo");
    photo.innerHTML = "";
  }

  // Countdown uses the visitor's local time. Set weddingDateTime in config.js.
  const target = c.weddingDateTime ? new Date(c.weddingDateTime).getTime() : NaN;
  const countdown = () => {
    if (!Number.isFinite(target)) return;
    const remaining = target - Date.now();
    if (remaining <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach((id) => setText(id, id === "days" ? "000" : "00"));
      setText("countdownMessage", "Today is the day! Let the celebrations begin.");
      return;
    }
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    setText("days", String(days).padStart(3, "0"));
    setText("hours", String(hours).padStart(2, "0"));
    setText("minutes", String(minutes).padStart(2, "0"));
    setText("seconds", String(seconds).padStart(2, "0"));
  };
  countdown();
  window.setInterval(countdown, 1000);

  const venues = Array.isArray(c.venues) ? c.venues : [];
  const venueById = new Map(venues.map((venue) => [venue.id, venue]));
  const events = [...(Array.isArray(c.events) ? c.events : [])].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const timeline = $("eventTimeline");
  if (!events.length) timeline.innerHTML = '<p class="empty-note">Wedding programme details will be added soon.</p>';
  events.forEach((event, index) => {
    const venue = venueById.get(event.venueId);
    const article = document.createElement("article");
    article.className = "timeline-item";
    article.innerHTML = `
      <div class="timeline-date"><span>${formatDate(event.date, { day: "2-digit", month: "short" }).toUpperCase()}</span><small>${formatDate(event.date, { year: "numeric" })}</small></div>
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="event-card"><span class="event-number">0${index + 1}</span><h3></h3><p class="event-time"></p><p class="event-description"></p><p class="event-venue"></p></div>`;
    article.querySelector("h3").textContent = safe(event.name, "Wedding Function");
    article.querySelector(".event-time").textContent = safe(event.time, "Time to be announced");
    article.querySelector(".event-description").textContent = safe(event.description, "We look forward to celebrating this special moment with you.");
    article.querySelector(".event-venue").textContent = venue ? `⌖ ${venue.name}` : "Venue details to be announced";
    timeline.appendChild(article);
  });

  const venueList = $("venueList");
  if (!venues.length) venueList.innerHTML = '<p class="empty-note">Venue details will be added soon.</p>';
  venues.forEach((venue) => {
    const card = document.createElement("article");
    card.className = "venue-card";
    const photoStyle = venue.photo ? `style="background-image:linear-gradient(0deg,rgba(30,25,20,.12),rgba(30,25,20,.02)),url('${venue.photo}')"` : "";
    const mapQuery = encodeURIComponent(venue.mapQuery || venue.address || venue.name);
    const mapUrl = venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
    card.innerHTML = `<div class="venue-photo ${venue.photo ? "has-photo" : ""}" ${photoStyle}><span>VENUE PHOTOGRAPH</span></div><div class="venue-info"><span class="venue-label">THE CELEBRATION</span><h3></h3><p class="venue-address"></p><a class="map-link" target="_blank" rel="noopener noreferrer">OPEN IN GOOGLE MAPS <span>↗</span></a></div>`;
    card.querySelector("h3").textContent = safe(venue.name, "Venue name");
    card.querySelector(".venue-address").textContent = safe(venue.address, "Address to be announced");
    card.querySelector(".map-link").href = mapUrl;
    if (venue.mapQuery) {
      const map = document.createElement("iframe");
      map.title = `Map showing ${venue.name}`;
      map.loading = "lazy";
      map.referrerPolicy = "no-referrer-when-downgrade";
      map.src = `https://www.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&output=embed`;
      card.appendChild(map);
    }
    venueList.appendChild(card);
  });

  const phone = String(c.whatsappNumber || "").replace(/\D/g, "");
  const makeWhatsAppUrl = (attending) => {
    const message = attending
      ? `Hello ${safe(c.whatsappFamilyLabel, "" )}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`
      : `Hello ${safe(c.whatsappFamilyLabel, "" )}, thank you for inviting us to the wedding of ${groom} and ${bride}. Unfortunately, we will not be able to attend. Sending our love and best wishes!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };
  [ ["rsvpYes", true], ["rsvpNo", false] ].forEach(([id, attending]) => {
    const link = $(id);
    if (phone.length >= 10) link.href = makeWhatsAppUrl(attending);
    else {
      link.href = "#rsvp";
      link.addEventListener("click", (event) => { event.preventDefault(); alert("Please add your family WhatsApp number in config.js to activate RSVP."); });
    }
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  const toggle = $("menuToggle");
  const nav = $("siteNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
  }));

  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal, .timeline-item, .venue-card").forEach((el) => observer.observe(el));
})();
