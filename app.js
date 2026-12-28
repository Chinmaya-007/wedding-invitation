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

  // Two distinct entry journeys: each side gets its own welcome context and RSVP recipient label.
  const opening = $("openingScreen");
  const particleField = $("particleField");
  const releaseParticles = () => {
    if (!particleField || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 600 ? 22 : 38;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("i");
      dot.className = "celebration-particle";
      dot.style.setProperty("--x", `${Math.random() * 100}%`);
      dot.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
      dot.style.setProperty("--size", `${2 + Math.random() * 3}px`);
      dot.style.setProperty("--duration", `${2.8 + Math.random() * 2.8}s`);
      dot.style.setProperty("--delay", `${Math.random() * .8}s`);
      particleField.appendChild(dot);
      window.setTimeout(() => dot.remove(), 6500);
    }
  };

  const enterSite = (flow) => {
    document.body.dataset.invitationFlow = flow;
    const isBride = flow === "bride";
    setText("flowWelcome", isBride ? "A warm welcome from the Bagh family" : "A warm welcome from the Sahoo family");
    c.whatsappFamilyLabel = isBride ? "the Bagh family" : "the Sahoo family";
    const flowMessage = `Hello ${c.whatsappFamilyLabel}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`;
    if (typeof phone !== "undefined" && phone.length >= 10 && typeof yes !== "undefined") yes.href = `https://wa.me/${phone}?text=${encodeURIComponent(flowMessage)}`;
    opening.classList.add("opening-screen--away");
    releaseParticles();
    document.body.classList.remove("is-locked");
    window.setTimeout(() => opening.remove(), 1650);
  };
  document.querySelectorAll(".flow-choice").forEach((button) => {
    button.addEventListener("click", () => enterSite(button.dataset.flow));
  });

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

  // WhatsApp RSVP confirmation. The playful decline button is intentionally not a link.
  const phone = String(c.whatsappNumber || "").replace(/\D/g, "");
  const yes = $("rsvpYes");
  const attendingMessage = `Hello ${safe(c.whatsappFamilyLabel, "the family")}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`;
  if (phone.length >= 10) yes.href = `https://wa.me/${phone}?text=${encodeURIComponent(attendingMessage)}`;
  else yes.addEventListener("click", (event) => { event.preventDefault(); alert("The family WhatsApp number will be added before the website goes live."); });
  yes.target = "_blank"; yes.rel = "noopener noreferrer";

  // Robust no-thanks dodge: mouse proximity, pointer entry, touch, click fallback and keyboard focus.
  // The button is a real button (not an anchor), so it can never navigate to a placeholder URL.
  const actions = $("rsvpActions");
  const no = $("rsvpNo");
  let dodgeCount = 0;
  let dodgeReady = false;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const dodgeNoButton = (event) => {
    if (event) event.preventDefault();
    const area = actions.getBoundingClientRect();
    const button = no.getBoundingClientRect();
    if (!area.width || !area.height) return;
    no.classList.add("is-dodging");
    dodgeReady = true;
    const width = no.offsetWidth || button.width;
    const height = no.offsetHeight || button.height;
    const pad = 5;
    const maxX = Math.max(pad, area.width - width - pad);
    const maxY = Math.max(pad, area.height - height - pad);
    const yesRect = yes.getBoundingClientRect();
    let x = pad, y = pad;
    for (let attempt = 0; attempt < 40; attempt++) {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      y = pad + Math.random() * Math.max(0, maxY - pad);
      const candidate = { left: area.left + x, right: area.left + x + width, top: area.top + y, bottom: area.top + y + height };
      const overlaps = !(candidate.right < yesRect.left - 8 || candidate.left > yesRect.right + 8 || candidate.bottom < yesRect.top - 8 || candidate.top > yesRect.bottom + 8);
      if (!overlaps) break;
    }
    no.style.left = `${clamp(x, pad, maxX)}px`;
    no.style.top = `${clamp(y, pad, maxY)}px`;
    no.style.setProperty("--dodge-tilt", `${(Math.random() * 12 - 6).toFixed(1)}deg`);
    dodgeCount++;
    if (dodgeCount === 2) setText("rsvpWhisper", "That button seems a little shy. Try the other one. ♡");
    if (dodgeCount >= 5) setText("rsvpWhisper", "We'd really love to see you there! ♡");
  };
  no.addEventListener("pointerenter", dodgeNoButton);
  no.addEventListener("pointerdown", dodgeNoButton, { passive: false });
  no.addEventListener("touchstart", dodgeNoButton, { passive: false });
  no.addEventListener("click", (event) => { event.preventDefault(); dodgeNoButton(event); });
  no.addEventListener("focus", dodgeNoButton);
  no.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") dodgeNoButton(event); });
  actions.addEventListener("pointermove", (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = no.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < 68) dodgeNoButton(event);
  }, { passive: false });
  window.addEventListener("resize", () => { if (dodgeReady) { no.style.left = "5px"; no.style.top = "105px"; } });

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
