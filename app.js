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

  setText("groomName", groom.toUpperCase());
  setText("brideName", bride.toUpperCase());
  setText("detailGroom", groom.toUpperCase());
  setText("detailBride", bride.toUpperCase());
  setText("monogram", `${groom.charAt(0)}  ✦  ${bride.charAt(0)}`);
  setText("welcomeEyebrow", safe(c.welcomeEyebrow, "WELCOME TO THE WEDDING OF"));
  setText("heroLocation", safe(c.weddingLocationShort, "SAMBALPUR"));
  setText("heroDay", formatDate(c.weddingDate, { day: "numeric", month: "long", year: "numeric" }).toUpperCase());
  setText("heroDate", formatDate(c.weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).toUpperCase());
  setText("familyName", safe(c.familyName, "THE SAHOO FAMILY AND RELATIVES"));
  setText("closingDate", formatDate(c.weddingDate, { day: "numeric", month: "long", year: "numeric" }).toUpperCase());
  setText("footerNames", `${groom.toUpperCase()} & ${bride.toUpperCase()}`);
  setText("groomHonorific", safe(c.groomHonorific, "AYUSHMAN").toUpperCase());
  setText("brideHonorific", safe(c.brideHonorific, "AYUSHMATI").toUpperCase());
  setText("brideFamilyLine", safe(c.brideFamilyLine));
  setText("storyCopy", safe(c.introMessage));
  setText("closingMessage", safe(c.closingMessage));
  if (Array.isArray(c.familyRegards)) {
    const names = $("familyRegards");
    names.replaceChildren(...c.familyRegards.map((name) => {
      const span = document.createElement("span"); span.textContent = name; return span;
    }));
  }

  if (c.couplePhoto) {
    const photo = $("couplePhoto");
    photo.style.backgroundImage = `linear-gradient(0deg, rgba(30,25,20,.15), rgba(30,25,20,.02)), url("${c.couplePhoto}")`;
    photo.classList.add("has-photo");
    photo.replaceChildren();
  }

  // Opening invitation curtain: one tap reveals the full experience.
  const opening = $("openingScreen");
  const openButton = $("openInvitation");
  const enterSite = () => {
    opening.classList.add("opening-screen--away");
    document.body.classList.remove("is-locked");
    window.setTimeout(() => opening.remove(), 1500);
  };
  document.body.classList.add("is-locked");
  openButton.addEventListener("click", enterSite);
  window.addEventListener("keydown", (event) => { if (event.key === "Escape" && opening.isConnected) enterSite(); });

  // Live countdown to the ceremony start printed in the invitation (8 PM IST).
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

  // Programme in chronological order; unspecified function venues are not assumed.
  const events = [...(Array.isArray(c.events) ? c.events : [])].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const venues = Array.isArray(c.venues) ? c.venues : [];
  const venueById = new Map(venues.map((venue) => [venue.id, venue]));
  const timeline = $("eventTimeline");
  if (!events.length) timeline.innerHTML = '<p class="empty-note">Wedding programme details will be added soon.</p>';
  events.forEach((event, index) => {
    const venue = event.venueId ? venueById.get(event.venueId) : null;
    const article = document.createElement("article");
    article.className = "timeline-item reveal";
    const date = formatDate(event.date, { day: "2-digit", month: "short" }).toUpperCase();
    const day = safe(event.day, formatDate(event.date, { weekday: "long" }).toUpperCase());
    article.innerHTML = `
      <div class="timeline-date"><span>${date}</span><small>${day}</small></div>
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="event-card"><span class="event-number">MOMENT 0${index + 1}</span><h3></h3><p class="event-time"></p><p class="event-description"></p><p class="event-venue"></p></div>`;
    article.querySelector("h3").textContent = safe(event.name, "Wedding Function");
    article.querySelector(".event-time").textContent = safe(event.time, "Time to be announced");
    article.querySelector(".event-description").textContent = safe(event.description, "We look forward to celebrating this special moment with you.");
    article.querySelector(".event-venue").textContent = venue ? `⌖ ${venue.name}` : "";
    timeline.appendChild(article);
  });

  const venueList = $("venueList");
  if (!venues.length) venueList.innerHTML = '<p class="empty-note">Venue details will be added soon.</p>';
  venues.forEach((venue) => {
    const card = document.createElement("article");
    card.className = "venue-card reveal";
    const photoStyle = venue.photo ? `style="background-image:linear-gradient(0deg,rgba(30,25,20,.12),rgba(30,25,20,.02)),url('${venue.photo}')"` : "";
    const mapQuery = encodeURIComponent(venue.mapQuery || venue.address || venue.name);
    const mapUrl = venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
    card.innerHTML = `<div class="venue-photo ${venue.photo ? "has-photo" : ""}" ${photoStyle}><span>VENUE PHOTOGRAPH</span></div><div class="venue-info"><span class="venue-label">THE WEDDING VENUE</span><h3></h3><p class="venue-address"></p><a class="map-link" target="_blank" rel="noopener noreferrer">OPEN IN GOOGLE MAPS <span>↗</span></a></div>`;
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

  // WhatsApp RSVP links.
  const phone = String(c.whatsappNumber || "").replace(/\D/g, "");
  const makeWhatsAppUrl = (attending) => {
    const message = attending
      ? `Hello ${safe(c.whatsappFamilyLabel, "the family")}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`
      : `Hello ${safe(c.whatsappFamilyLabel, "the family")}, thank you for inviting us to the wedding of ${groom} and ${bride}. Unfortunately, we will not be able to attend. Sending our love and best wishes!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };
  const yes = $("rsvpYes");
  const no = $("rsvpNo");
  [ [yes, true], [no, false] ].forEach(([link, attending]) => {
    if (phone.length >= 10) link.href = makeWhatsAppUrl(attending);
    else {
      link.href = "#rsvp";
      link.addEventListener("click", (event) => { event.preventDefault(); alert("The family WhatsApp number will be added before the website goes live."); });
    }
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // Playful RSVP: the decline button glides away whenever a pointer approaches it.
  const actions = $("rsvpActions");
  let dodgeCount = 0;
  const dodgeNoButton = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const area = actions.getBoundingClientRect();
    const button = no.getBoundingClientRect();
    if (!area.width || !area.height) return;
    no.classList.add("is-dodging");
    const pad = 6;
    const maxX = Math.max(pad, area.width - button.width - pad);
    const maxY = Math.max(pad, area.height - button.height - pad);
    let x = pad, y = pad;
    for (let attempt = 0; attempt < 16; attempt++) {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      y = pad + Math.random() * Math.max(0, maxY - pad);
      const yesRect = yes.getBoundingClientRect();
      const proposed = { left: area.left + x, right: area.left + x + button.width, top: area.top + y, bottom: area.top + y + button.height };
      const overlapsYes = !(proposed.right < yesRect.left || proposed.left > yesRect.right || proposed.bottom < yesRect.top || proposed.top > yesRect.bottom);
      if (!overlapsYes) break;
    }
    no.style.left = `${x}px`;
    no.style.top = `${y}px`;
    no.style.setProperty("--dodge-tilt", `${(Math.random() * 10 - 5).toFixed(1)}deg`);
    dodgeCount++;
    if (dodgeCount === 3) setText("rsvpWhisper", "We have a feeling you'll change your mind. ♡");
    if (dodgeCount === 7) setText("rsvpWhisper", "Come on, the celebrations won't be the same without you! ♡");
  };
  no.addEventListener("pointerenter", dodgeNoButton);
  no.addEventListener("pointerdown", (event) => { event.preventDefault(); dodgeNoButton(); });
  no.addEventListener("focus", dodgeNoButton);
  no.addEventListener("click", (event) => { if (dodgeCount > 0) { event.preventDefault(); dodgeNoButton(); } });

  // Mobile navigation.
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

  // Scroll reveal, staggered entrances and top progress indicator.
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal, .timeline-item, .venue-card").forEach((el, index) => {
    el.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 90}ms`);
    observer.observe(el);
  });
  const progress = $("scrollProgress");
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();
