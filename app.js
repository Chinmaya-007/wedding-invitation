(() => {
  "use strict";

  const config = window.WEDDING_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const text = (selector, value) => { const node = $(selector); if (node) node.textContent = value ?? ""; };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const groom = config.groomName || "Chinmaya";
  const bride = config.brideName || "Seema";

  const parseLocalDate = (value) => {
    if (!value) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return Number.isNaN(date.getTime()) ? null : date;
  };
  const formatDate = (value, options = { day: "numeric", month: "long", year: "numeric" }) => {
    const date = parseLocalDate(value);
    return date ? new Intl.DateTimeFormat("en-IN", options).format(date) : "Date to be announced";
  };

  // Character-by-character names create a clean editorial reveal, without a typewriter effect.
  const splitName = (selector, value, className) => {
    const host = $(selector);
    if (!host) return [];
    host.setAttribute("aria-label", value);
    host.replaceChildren(...Array.from(value).map((char, index) => {
      const span = document.createElement("span");
      span.className = className;
      span.style.setProperty("--i", index);
      span.textContent = char === " " ? "\u00a0" : char;
      return span;
    }));
    return $$(".name-char", host);
  };

  const introGroomChars = splitName("#introGroom", groom, "name-char");
  const introBrideChars = splitName("#introBride", bride, "name-char");

  text("#groomName", groom.toUpperCase());
  text("#brideName", bride.toUpperCase());
  text("#detailGroom", groom.toUpperCase());
  text("#detailBride", bride.toUpperCase());
  text("#heroDate", formatDate(config.weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).toUpperCase());
  text("#heroPlace", config.weddingLocationShort || "SAMBALPUR");
  text("#footerNames", `${groom} & ${bride}`.toUpperCase());
  text("#introMessage", config.introMessage);
  text("#brideFamilyLine", config.brideFamilyLine);
  text("#familyName", config.familyName || "THE SAHOO FAMILY AND RELATIVES");
  text("#closingFamily", config.familyName || "THE SAHOO FAMILY AND RELATIVES");
  text("#closingMessage", config.closingMessage);

  const signatures = config.familyRegards || [];
  const signatureHost = $("#familyRegards");
  const signatureBottom = $("#familyRegardsBottom");
  [signatureHost, signatureBottom].filter(Boolean).forEach((host) => {
    host.replaceChildren(...signatures.map((name) => {
      const span = document.createElement("span");
      span.textContent = name;
      return span;
    }));
  });

  // Opening dust: slow, sparse, and low contrast.
  const dustHost = $("#introDust");
  if (dustHost && !reduceMotion) {
    for (let i = 0; i < 26; i++) {
      const speck = document.createElement("i");
      speck.className = "dust-speck";
      speck.style.setProperty("--x", `${Math.random() * 100}%`);
      speck.style.setProperty("--y", `${Math.random() * 100}%`);
      speck.style.setProperty("--s", `${1 + Math.random() * 2}px`);
      speck.style.setProperty("--t", `${4 + Math.random() * 7}s`);
      speck.style.setProperty("--d", `${Math.random() * 5}s`);
      speck.style.setProperty("--dx", `${Math.round(Math.random() * 38 - 19)}px`);
      dustHost.appendChild(speck);
    }
  }

  // Staged folio opening. If GSAP is unavailable, CSS keeps the full invitation usable.
  const intro = $("#openingScreen");
  const folio = $(".folio-scene");
  const finishIntro = () => {
    if (!intro || intro.dataset.finished === "true") return;
    intro.dataset.finished = "true";
    intro.classList.add("intro-complete");
    if (window.gsap && !reduceMotion) {
      const tl = window.gsap.timeline();
      tl.set(".envelope-top-flap", { rotateX: 0, transformPerspective: 1200 })
        .to(".folio-scene", { y: 0, scale: 1, rotateX: 0, opacity: 1, duration: .65, ease: "power3.out" }, 0)
        .to(".invitation-sheet", { y: 0, opacity: 1, duration: .7, ease: "power3.out" }, 0)
        .to(".envelope-top-flap", { rotateX: -176, duration: .8, ease: "power3.inOut" }, .15)
        .to(".envelope-front", { yPercent: 112, opacity: 0, duration: .65, ease: "power3.inOut" }, .68)
        .to("#waxSeal", { scale: .45, opacity: 0, duration: .32, ease: "power2.in" }, .7)
        .to(".sheet-overline", { opacity: 1, y: 0, duration: .45 }, .82)
        .to(".seal-mark", { opacity: 1, scale: 1, rotate: 0, duration: .7, ease: "back.out(1.7)" }, 1.05)
        .to(".sheet-intro", { opacity: 1, y: 0, duration: .45 }, 1.35)
        .to([...introGroomChars, ...introBrideChars], { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: .68, stagger: .035, ease: "power3.out" }, 1.55)
        .to(".intro-names i", { opacity: 1, scale: 1, rotate: 0, duration: .5, ease: "back.out(2)" }, 1.9)
        .to(".sheet-divider,.sheet-date,.sheet-venue", { opacity: 1, y: 0, duration: .45, stagger: .12 }, 2.1)
        .to(".sheet-choice-label", { opacity: 1, y: 0, duration: .4 }, 2.55)
        .to(".entry-choices", { opacity: 1, y: 0, duration: .62, ease: "power3.out" }, 2.7)
        .to(".sheet-bottom", { opacity: 1, duration: .35 }, 3.05)
        .fromTo(".intro-topline,.intro-bottomline", { opacity: 0 }, { opacity: 1, duration: .7, stagger: .15 }, .3)
        .fromTo(".skip-intro", { opacity: 0 }, { opacity: .8, duration: .35 }, 2.2);
    } else {
      intro.classList.add("intro-no-motion");
      $$(".intro .sheet-content > *, .entry-choices, .sheet-bottom, .intro-topline, .intro-bottomline").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      $$(".name-char").forEach((el) => { el.style.opacity = "1"; el.style.transform = "none"; });
      $(".envelope-top-flap")?.remove();
      $(".envelope-front")?.remove();
      $("#waxSeal")?.remove();
      $(".invitation-sheet")?.style.setProperty("opacity", "1");
      $(".invitation-sheet")?.style.setProperty("transform", "none");
      if (folio) { folio.style.opacity = "1"; folio.style.transform = "none"; }
      $("#skipIntro")?.remove();
    }
  };

  if (window.gsap && !reduceMotion) {
    window.gsap.set(".folio-scene", { y: 75, scale: .9, rotateX: 11, opacity: 0, transformPerspective: 1500 });
    window.gsap.set(".invitation-sheet", { y: 115, opacity: 0 });
    window.gsap.set(".envelope-top-flap", { rotateX: 0, transformPerspective: 1200 });
    window.gsap.set("#waxSeal", { opacity: 1, scale: 1 });
    window.gsap.set(".sheet-overline,.sheet-intro,.sheet-divider,.sheet-date,.sheet-venue,.sheet-choice-label,.entry-choices,.sheet-bottom,.intro-topline,.intro-bottomline,.skip-intro", { opacity: 0 });
    window.gsap.set(".seal-mark", { opacity: 0, scale: .2, rotate: -35 });
    window.gsap.set([...introGroomChars, ...introBrideChars], { opacity: 0, y: 24, rotateX: 70, filter: "blur(5px)" });
    window.gsap.set(".intro-names i", { opacity: 0, scale: .4, rotate: -30 });
    window.gsap.to(".folio-scene", { y: 0, scale: 1, rotateX: 0, opacity: 1, duration: 1.35, ease: "power3.out", delay: .2 });
    window.gsap.to(".invitation-sheet", { y: 0, opacity: 1, duration: 1.05, ease: "power3.out", delay: .55 });
    window.gsap.delayedCall(1.05, () => {
      window.gsap.to(".envelope-top-flap", { rotateX: -176, duration: 1.05, ease: "power3.inOut" });
      window.gsap.to(".envelope-front", { yPercent: 112, opacity: 0, duration: .7, ease: "power3.inOut", delay: .85 });
      window.gsap.to("#waxSeal", { scale: .45, opacity: 0, duration: .35, ease: "power2.in", delay: .82 });
    });
    const revealTL = window.gsap.timeline({ delay: 1.8 });
    revealTL.to(".sheet-overline", { opacity: 1, y: 0, duration: .4 })
      .to(".seal-mark", { opacity: 1, scale: 1, rotate: 0, duration: .68, ease: "back.out(1.7)" }, "-=.05")
      .to(".sheet-intro", { opacity: 1, duration: .38 }, "-=.12")
      .to([...introGroomChars, ...introBrideChars], { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: .7, stagger: .035, ease: "power3.out" }, "-=.03")
      .to(".intro-names i", { opacity: 1, scale: 1, rotate: 0, duration: .48, ease: "back.out(2)" }, "-=.2")
      .to(".sheet-divider,.sheet-date,.sheet-venue", { opacity: 1, duration: .42, stagger: .1 }, "-=.05")
      .to(".sheet-choice-label", { opacity: 1, duration: .35 }, "-=.05")
      .to(".entry-choices", { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, "-=.03")
      .to(".sheet-bottom", { opacity: 1, duration: .35 }, "-=.12")
      .to(".intro-topline,.intro-bottomline", { opacity: 1, duration: .5, stagger: .1 }, 0)
      .to(".skip-intro", { opacity: .8, duration: .3 }, 1.1);
  } else {
    finishIntro();
  }

  $("#skipIntro")?.addEventListener("click", () => {
    if (window.gsap && !reduceMotion) {
      window.gsap.globalTimeline.clear();
      window.gsap.killTweensOf("*");
      window.gsap.set(".envelope-top-flap", { rotateX: -176 });
      window.gsap.set(".envelope-front,#waxSeal", { yPercent: 112, opacity: 0 });
      window.gsap.set(".invitation-sheet,.folio-scene", { y: 0, scale: 1, rotateX: 0, opacity: 1 });
      window.gsap.set(".sheet-overline,.seal-mark,.sheet-intro,.sheet-divider,.sheet-date,.sheet-venue,.sheet-choice-label,.entry-choices,.sheet-bottom,.intro-topline,.intro-bottomline", { opacity: 1, clearProps: "transform,filter" });
      window.gsap.set(".name-char,.intro-names i", { opacity: 1, y: 0, rotateX: 0, scale: 1, rotate: 0, filter: "blur(0px)" });
      $("#skipIntro").style.opacity = ".35";
    } else {
      finishIntro();
    }
  });

  // Warm metallic petal transition after the family journey is selected.
  const launchPetals = () => {
    if (reduceMotion) return;
    const host = $("#entryParticles");
    if (!host) return;
    const colors = ["petal-gold", "petal-ruby", "petal-champagne"];
    const count = window.innerWidth < 600 ? 18 : 30;
    for (let i = 0; i < count; i++) {
      const node = document.createElement("i");
      node.className = `entry-petal ${colors[i % colors.length]}`;
      const drift = Math.round(Math.random() * 150 - 75);
      const spin = Math.round(Math.random() * 520 + 280);
      node.style.setProperty("--x", `${Math.random() * 100}%`);
      node.style.setProperty("--size", `${7 + Math.random() * 10}px`);
      node.style.setProperty("--duration", `${3.7 + Math.random() * 2.5}s`);
      node.style.setProperty("--delay", `${Math.random() * .75}s`);
      node.style.setProperty("--drift", `${drift}px`);
      node.style.setProperty("--drift-end", `${-drift * .55}px`);
      node.style.setProperty("--spin", `${spin}deg`);
      node.style.setProperty("--spin-end", `${spin * 1.5}deg`);
      host.appendChild(node);
      window.setTimeout(() => node.remove(), 7200);
    }
  };

  const setFamilyFlow = (flow) => {
    const isBride = flow === "bride";
    const family = isBride ? "the Bagh family" : "the Sahoo family";
    text("#flowWelcome", `A warm welcome from ${family}`);
    config.whatsappFamilyLabel = family;
    document.body.dataset.invitationFlow = flow;
    const phone = String(config.whatsappNumber || "").replace(/\D/g, "");
    const yes = $("#rsvpYes");
    if (yes && phone.length >= 10) {
      const message = `Hello ${family}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`;
      yes.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
  };

  let hasEntered = false;
  const enterInvitation = (flow) => {
    if (hasEntered) return;
    hasEntered = true;
    setFamilyFlow(flow);
    launchPetals();
    document.body.classList.remove("site-locked");
    if (window.gsap && !reduceMotion) {
      const exit = window.gsap.timeline({ onComplete: () => { intro?.remove(); } });
      exit.to(".folio-scene", { scale: 1.055, y: -18, duration: .55, ease: "power2.in" }, 0)
        .to(".intro-topline,.intro-bottomline,.skip-intro", { opacity: 0, duration: .24 }, 0)
        .to(".intro", { clipPath: "circle(145% at 50% 50%)", opacity: 0, duration: 1.15, ease: "power3.inOut" }, .16);
    } else {
      intro?.classList.add("is-leaving");
      window.setTimeout(() => intro?.remove(), 900);
    }
    revealHero();
  };

  $$(".entry-choice").forEach((button) => {
    button.addEventListener("click", () => enterInvitation(button.dataset.flow));
  });

  // Main site content and family-dependent RSVP
  function revealHero() {
    if (window.gsap && !reduceMotion) {
      const hero = window.gsap.timeline({ delay: .35 });
      hero.fromTo(".hero-copy .eyebrow", { opacity: 0, y: 16, letterSpacing: ".4em" }, { opacity: 1, y: 0, letterSpacing: ".29em", duration: .7 })
        .fromTo(".hero-script", { opacity: 0, y: 18, filter: "blur(4px)" }, { opacity: 1, y: 0, filter: "blur(0)", duration: .7 }, "-=.4")
        .fromTo(".hero-title-line", { opacity: 0, yPercent: 110, rotateX: 35 }, { opacity: 1, yPercent: 0, rotateX: 0, duration: .85, stagger: .15, ease: "power3.out" }, "-=.2")
        .fromTo(".hero-art-frame", { scale: .9, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" }, "-=.65")
        .fromTo(".couple-art", { y: 45, opacity: 0, scale: .95 }, { y: 0, opacity: 1, scale: 1, duration: 1.25, ease: "power3.out" }, "-=.9")
        .fromTo(".hero-date,.hero-place,.discover-link", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .12 }, "-=.55");
    } else {
      $$(".hero .reveal,.couple-art").forEach((el) => el.classList.add("is-visible"));
      const art = $(".couple-art"); if (art) art.style.opacity = "1";
    }
  }

  // Countdown to the ceremony start specified by the invitation: 7 Feb 2027, 8 PM IST.
  const targetTime = config.weddingDateTime ? new Date(config.weddingDateTime).getTime() : NaN;
  const updateCountdown = () => {
    if (!Number.isFinite(targetTime)) return;
    const remaining = targetTime - Date.now();
    if (remaining <= 0) {
      text("#days", "000"); text("#hours", "00"); text("#minutes", "00"); text("#seconds", "00");
      text("#countdownMessage", "Today is the day. Let the celebrations begin.");
      return;
    }
    text("#days", String(Math.floor(remaining / 86400000)).padStart(3, "0"));
    text("#hours", String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0"));
    text("#minutes", String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0"));
    text("#seconds", String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0"));
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Event art is deliberately restrained: one consistent medallion system with function-specific motion.
  const eventGlyphs = {
    ritual: "◉", haldi: "✺", baraat: "≋", vivah: "♨", welcome: "⌂", reception: "✧", sangeet: "♫"
  };
  const inferKind = (event) => {
    const name = `${event.name || ""} ${event.kind || ""}`.toLowerCase();
    if (name.includes("haldi")) return "haldi";
    if (name.includes("barat") || name.includes("baraat")) return "baraat";
    if (name.includes("vivah") || name.includes("panigrahan")) return "vivah";
    if (name.includes("reception")) return "reception";
    if (name.includes("barabadhu") || name.includes("pratya")) return "welcome";
    if (name.includes("sangeet")) return "sangeet";
    return event.kind || "ritual";
  };
  const timeline = $("#eventTimeline");
  const venueList = $("#venueList");
  const venues = Array.isArray(config.venues) ? config.venues : [];
  const venueMap = new Map(venues.map((v) => [v.id, v]));
  const events = [...(Array.isArray(config.events) ? config.events : [])].sort((a,b) => (a.date || "").localeCompare(b.date || ""));

  if (timeline) {
    timeline.replaceChildren();
    events.forEach((event, index) => {
      const kind = inferKind(event);
      const venue = event.venueId ? venueMap.get(event.venueId) : null;
      const article = document.createElement("article");
      article.className = "event-card";
      article.dataset.kind = kind;
      const eventDate = formatDate(event.date, { day: "2-digit", month: "short" }).toUpperCase();
      const eventDay = event.day || formatDate(event.date, { weekday: "long" }).toUpperCase();
      article.innerHTML = `
        <div class="event-art" aria-hidden="true">
          <span class="art-glint g1"></span><span class="art-glint g2"></span>
          <span class="event-glyph">${eventGlyphs[kind] || "✦"}</span>
        </div>
        <div class="event-content">
          <div class="event-meta"><span>${eventDate}</span><i></i><span>${eventDay}</span><i></i><span>FUNCTION 0${index + 1}</span></div>
          <h3></h3><p class="event-time"></p><p class="event-description"></p><p class="event-venue"></p>
        </div>`;
      $("h3", article).textContent = event.name || "Wedding Function";
      $(".event-time", article).textContent = event.time || "Time to be announced";
      $(".event-description", article).textContent = event.description || "We look forward to celebrating this special moment with you.";
      $(".event-venue", article).textContent = venue ? `VENUE · ${venue.name}` : "";
      timeline.appendChild(article);
    });
  }

  if (venueList) {
    venueList.replaceChildren();
    venues.forEach((venue) => {
      const card = document.createElement("article");
      card.className = "venue-card";
      const photo = venue.photo || "";
      card.innerHTML = `
        <div class="venue-art" ${photo ? `style="background-image:linear-gradient(0deg,rgba(39,20,26,.42),rgba(39,20,26,.12)),url('${photo}')"` : ""}>
          <div class="venue-monogram">C<span>&amp;</span>S</div>
          <div class="venue-art-label">THE CELEBRATION</div>
        </div>
        <div class="venue-info">
          <span class="venue-label">THE WEDDING VENUE</span>
          <h3></h3><p class="venue-address"></p>
          <a class="map-link" target="_blank" rel="noopener noreferrer">OPEN IN GOOGLE MAPS <span>↗</span></a>
        </div>`;
      $("h3", card).textContent = venue.name || "Wedding Venue";
      $(".venue-address", card).textContent = venue.address || "";
      const mapUrl = venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery || venue.address || venue.name)}`;
      $(".map-link", card).href = mapUrl;
      venueList.appendChild(card);
    });
  }

  // RSVP: affirmative opens WhatsApp; decline is intentionally evasive on mouse, touch and keyboard.
  const phone = String(config.whatsappNumber || "").replace(/\D/g, "");
  const yes = $("#rsvpYes");
  const no = $("#rsvpNo");
  const actions = $("#rsvpActions");
  const setYesLink = (familyLabel) => {
    if (yes && phone.length >= 10) {
      const message = `Hello ${familyLabel}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`;
      yes.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
  };
  if (yes) {
    if (phone.length >= 10) {
      setYesLink("the Sahoo family");
      yes.target = "_blank"; yes.rel = "noopener noreferrer";
    } else {
      yes.addEventListener("click", (event) => {
        event.preventDefault();
        window.alert("The family WhatsApp number will be added before the website goes live.");
      });
    }
  }

  let dodgeCount = 0;
  let dodgeActive = false;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const moveDecline = (event) => {
    if (!actions || !no) return;
    if (event?.cancelable) event.preventDefault();
    const area = actions.getBoundingClientRect();
    const yesRect = yes?.getBoundingClientRect();
    const buttonWidth = no.offsetWidth || 220;
    const buttonHeight = no.offsetHeight || 54;
    const pad = 4;
    const maxX = Math.max(pad, area.width - buttonWidth - pad);
    const maxY = Math.max(pad, area.height - buttonHeight - pad);
    let x = pad, y = pad;
    for (let attempt = 0; attempt < 60; attempt++) {
      x = pad + Math.random() * Math.max(1, maxX - pad);
      y = pad + Math.random() * Math.max(1, maxY - pad);
      const candidate = { left: area.left + x, right: area.left + x + buttonWidth, top: area.top + y, bottom: area.top + y + buttonHeight };
      const overlapsYes = yesRect && !(candidate.right < yesRect.left - 12 || candidate.left > yesRect.right + 12 || candidate.bottom < yesRect.top - 12 || candidate.top > yesRect.bottom + 12);
      if (!overlapsYes) break;
    }
    no.classList.add("is-dodging");
    no.style.left = `${clamp(x, pad, maxX)}px`;
    no.style.top = `${clamp(y, pad, maxY)}px`;
    no.style.transform = `rotate(${(Math.random() * 10 - 5).toFixed(1)}deg)`;
    dodgeActive = true;
    dodgeCount++;
    if (dodgeCount === 2) text("#rsvpWhisper", "That button seems a little shy. Try the other one.");
    if (dodgeCount >= 5) text("#rsvpWhisper", "We would really love to see you there.");
  };
  no?.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") moveDecline(event);
  });
  no?.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    moveDecline(event);
  }, { passive: false });
  no?.addEventListener("touchstart", moveDecline, { passive: false });
  no?.addEventListener("click", (event) => { event.preventDefault(); moveDecline(event); }, true);
  no?.addEventListener("focus", moveDecline);
  no?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      moveDecline(event);
    }
  });
  actions?.addEventListener("pointermove", (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || !no) return;
    const rect = no.getBoundingClientRect();
    const distance = Math.hypot(event.clientX - (rect.left + rect.width/2), event.clientY - (rect.top + rect.height/2));
    if (distance < 62) moveDecline(event);
  }, { passive: false });
  window.addEventListener("resize", () => {
    if (!dodgeActive || !no || !actions) return;
    const area = actions.getBoundingClientRect();
    no.style.left = `${Math.max(4, area.width - no.offsetWidth - 4)}px`;
    no.style.top = "4px";
  });

  // Menu
  const navToggle = $("#navToggle");
  const nav = $("#siteNav");
  navToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(Boolean(open)));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  $$("#siteNav a").forEach((link) => link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }));

  // High-quality scroll choreography: short, once-only reveals; no scroll hijacking.
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.utils.toArray(".section-title,.eyebrow,.section-copy,.invitation-detail,.invitation-signoff,.event-card,.venue-card,.family-names,.rsvp-actions").forEach((el, index) => {
      window.gsap.fromTo(el,
        { y: 30, opacity: 0, filter: "blur(5px)" },
        {
          y: 0, opacity: 1, filter: "blur(0px)", duration: .85,
          delay: (index % 3) * .07, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true }
        }
      );
    });
    window.gsap.to(".countdown-section", {
      backgroundPosition: "100% 50%", ease: "none",
      scrollTrigger: { trigger: ".countdown-section", start: "top bottom", end: "bottom top", scrub: .7 }
    });
    window.gsap.fromTo(".couple-art",
      { y: 18, scale: .98 },
      { y: -8, scale: 1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .8 } }
    );
  } else {
    const revealTargets = $$(".reveal,.section-title,.section-copy,.eyebrow,.invitation-detail,.invitation-signoff,.event-card,.venue-card,.family-names,.rsvp-actions");
    if ("IntersectionObserver" in window && !reduceMotion) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: .1 });
      revealTargets.forEach((el) => observer.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Scroll-progress line
  const progress = $("#pageProgress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Small cursor depth for the hero image only on desktop pointers.
  const art = $(".hero-art-wrap");
  if (art && window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduceMotion) {
    art.addEventListener("pointermove", (event) => {
      const bounds = art.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      art.style.setProperty("--rx", `${(-y * 2.5).toFixed(2)}deg`);
      art.style.setProperty("--ry", `${(x * 3.5).toFixed(2)}deg`);
    });
    art.addEventListener("pointerleave", () => {
      art.style.setProperty("--rx", "0deg");
      art.style.setProperty("--ry", "0deg");
    });
  }

})();
