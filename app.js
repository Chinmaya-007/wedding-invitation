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

  // Build the opening names as individual characters for a choreographed reveal.
  const animateName = (id, value) => {
    const host = $(id);
    if (!host) return;
    host.setAttribute("aria-label", value);
    host.replaceChildren(...Array.from(value).map((character, index) => {
      const span = document.createElement("span");
      span.className = "opening-letter";
      span.style.setProperty("--letter-index", index);
      span.style.animationDelay = `${3.35 + index * 0.045}s`;
      span.textContent = character === " " ? "\u00a0" : character;
      return span;
    }));
  };
  animateName("openingGroomName", groom);
  animateName("openingBrideName", bride);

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
    const count = window.innerWidth < 600 ? 26 : 44;
    const palette = ["petal-gold", "petal-ruby", "petal-champagne", "petal-rose"];
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("i");
      petal.className = `entry-petal ${palette[i % palette.length]}`;
      petal.style.setProperty("--x", `${Math.random() * 100}%`);
      const drift = Math.round(Math.random() * 180 - 90);
      petal.style.setProperty("--drift", `${drift}px`);
      petal.style.setProperty("--drift-end", `${Math.round(-drift * 0.6)}px`);
      petal.style.setProperty("--size", `${8 + Math.random() * 11}px`);
      petal.style.setProperty("--duration", `${3.8 + Math.random() * 3.4}s`);
      petal.style.setProperty("--delay", `${Math.random() * 1.1}s`);
      petal.style.setProperty("--spin", `${Math.round(Math.random() * 600 + 360)}deg`);
      particleField.appendChild(petal);
      window.setTimeout(() => petal.remove(), 8500);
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
  const eventArtwork = (event) => {
    const name = String(event.name || "").toLowerCase();
    if (name.includes("haldi")) return { type: "haldi", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="haldi-splash" d="M60 12C49 28 46 34 60 45 74 34 71 28 60 12ZM25 28C15 40 15 45 25 52 35 45 35 40 25 28ZM95 23C84 37 85 43 95 49 105 43 106 37 95 23Z"/><path class="haldi-bowl" d="M23 52Q60 68 97 52L88 78Q60 91 32 78Z"/><ellipse cx="60" cy="53" rx="38" ry="9" class="haldi-top"/><path class="haldi-ripple" d="M43 50q17-8 34 0"/></svg>` };
    if (name.includes("sangeet")) return { type: "sangeet", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="dance-note" d="M17 16q8-9 15 0t15 0M80 17q8-9 15 0t15 0"/><g class="dancer dancer-one"><circle cx="39" cy="22" r="8"/><path d="M39 31L34 55 17 68M35 50L54 63M35 42L18 37M35 42L55 31" /></g><g class="dancer dancer-two"><circle cx="82" cy="20" r="8"/><path d="M82 29L87 54 103 69M86 48L69 65M86 40L105 33M86 40L68 29"/></g><path class="dance-ground" d="M14 79Q60 87 106 79"/></svg>` };
    if (name.includes("matkore") || name.includes("dev pujan") || name.includes("mandap")) return { type: "ritual", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="ritual-leaf" d="M25 39Q13 19 31 15Q45 29 25 39ZM95 39Q107 19 89 15Q75 29 95 39Z"/><path class="kalash" d="M42 35Q60 26 78 35L74 67Q60 78 46 67Z"/><path class="kalash-neck" d="M45 35L42 26H78L75 35Z"/><path class="kalash-band" d="M44 48Q60 54 76 48M46 60Q60 65 74 60"/><path class="kalash-coconut" d="M51 25Q49 10 60 8Q71 10 69 25Z"/><path class="ritual-base" d="M32 78H88"/></svg>` };
    if (name.includes("barat") || name.includes("baraat")) return { type: "baraat", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><g class="dhol"><path d="M39 28Q60 18 81 28L75 66Q60 77 45 66Z"/><path d="M39 28L45 66M81 28L75 66M43 40L77 40M45 57L75 57"/><path d="M31 25L88 70M87 24L32 70"/></g><path class="baraat-spark" d="M18 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM101 15l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path class="baraat-line" d="M16 80Q60 87 104 80"/></svg>` };
    if (name.includes("vivah") || name.includes("panigrahan")) return { type: "vivah", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="sacred-flame flame-a" d="M60 9Q77 30 61 43Q67 25 52 20Q54 34 43 43Q30 61 60 73Q91 62 76 42Q76 55 68 58Q79 34 60 9Z"/><path class="flame-core" d="M60 39Q74 55 60 65Q46 56 60 39Z"/><path class="fire-base" d="M26 75Q60 65 94 75M36 83Q60 76 84 83"/></svg>` };
    if (name.includes("barabadhu") || name.includes("pratya")) return { type: "welcome", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="welcome-diya" d="M28 56Q60 75 92 56Q84 82 60 83Q36 82 28 56Z"/><path class="welcome-flame" d="M60 10Q78 34 60 55Q42 34 60 10Z"/><path class="welcome-halo" d="M37 43Q60 23 83 43"/><circle class="welcome-star" cx="23" cy="28" r="3"/><circle class="welcome-star" cx="97" cy="28" r="3"/></svg>` };
    if (name.includes("reception")) return { type: "reception", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="chandelier" d="M60 9V23M35 25H85M43 25L33 52M60 25V59M77 25L87 52M25 53H41M79 53H95M46 61Q60 71 74 61"/><path class="chandelier-crystal" d="M29 55l5 12 5-12M56 60l4 16 4-16M81 55l5 12 5-12"/><path class="reception-spark" d="M17 19l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM101 15l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></svg>` };
    return { type: "celebration", svg: `<svg viewBox="0 0 120 92" aria-hidden="true"><path class="celebration-spark" d="M60 8l5 18 18 5-18 5-5 18-5-18-18-5 18-5ZM22 53l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM98 50l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z"/></svg>` };
  };

  events.forEach((event, index) => {
    const venue = event.venueId ? venueById.get(event.venueId) : null;
    const article = document.createElement("article");
    article.className = "timeline-item reveal";
    const date = formatDate(event.date, { day: "2-digit", month: "short" }).toUpperCase();
    const day = safe(event.day, formatDate(event.date, { weekday: "long" }).toUpperCase());
    const artwork = eventArtwork(event);
    article.innerHTML = `
      <div class="timeline-date"><span>${date}</span><small>${day}</small></div>
      <div class="timeline-dot" aria-hidden="true"></div>
      <div class="event-card event-card--${artwork.type}">
        <div class="event-motif" aria-hidden="true">${artwork.svg}</div>
        <div class="event-copy"><span class="event-number">MOMENT 0${index + 1}</span><h3></h3><p class="event-time"></p><p class="event-description"></p><p class="event-venue"></p></div>
      </div>`;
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

  // Gentle, pointer-based depth on the couple portrait (disabled on touch / reduced motion).
  const heroArt = document.querySelector(".hero-art");
  if (heroArt && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroArt.addEventListener("pointermove", (event) => {
      const rect = heroArt.getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - .5;
      const dy = (event.clientY - rect.top) / rect.height - .5;
      heroArt.style.setProperty("--tilt-x", `${(-dy * 3.5).toFixed(2)}deg`);
      heroArt.style.setProperty("--tilt-y", `${(dx * 4.5).toFixed(2)}deg`);
      heroArt.style.setProperty("--float-x", `${(dx * 8).toFixed(1)}px`);
      heroArt.style.setProperty("--float-y", `${(dy * 7).toFixed(1)}px`);
    });
    heroArt.addEventListener("pointerleave", () => {
      heroArt.style.setProperty("--tilt-x", "0deg");
      heroArt.style.setProperty("--tilt-y", "0deg");
      heroArt.style.setProperty("--float-x", "0px");
      heroArt.style.setProperty("--float-y", "0px");
    });
  }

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
  document.querySelectorAll(".section-kicker, .section-heading, .section-intro, .countdown-grid, .countdown-note, .invitation-detail, .photo-placeholder, .family-names, .rsvp-actions").forEach((el) => el.classList.add("reveal"));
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
