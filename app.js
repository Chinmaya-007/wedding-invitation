(() => {
  "use strict";
  const C = window.WEDDING_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const setText = (selector, value) => { const node = $(selector); if (node) node.textContent = value ?? ""; };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groom = C.groomName || "Chinmaya";
  const bride = C.brideName || "Seema";

  const localDate = (iso) => {
    if (!iso) return null;
    const [y, m, d] = iso.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return Number.isNaN(date.getTime()) ? null : date;
  };
  const formatDate = (iso, opts) => {
    const date = localDate(iso);
    return date ? new Intl.DateTimeFormat("en-IN", opts).format(date) : "Date to be announced";
  };

  // Fill invitation content from one configuration file.
  setText("#groomHero", groom);
  setText("#brideHero", bride);
  setText("#groomCard", groom.toUpperCase());
  setText("#brideCard", bride.toUpperCase());
  setText("#heroDate", (C.dateLine || formatDate(C.weddingDate, { day: "2-digit", month: "long", year: "numeric" })).toUpperCase());
  setText("#heroLocation", "SAMBALPUR, ODISHA");
  setText("#invitationMessage", C.introMessage);
  setText("#brideLine", C.brideFamilyLine);
  setText("#closingMessage", C.closingMessage);
  const regardNodes = ["#familyRegards", "#familyRegardsFooter"];
  regardNodes.forEach((selector) => {
    const node = $(selector);
    if (node) node.replaceChildren(...(C.familyRegards || []).map((name) => {
      const span = document.createElement("span");
      span.textContent = name;
      return span;
    }));
  });

  // Entrance typography: character masks are animated only after the visual stage is ready.
  const splitText = (node) => {
    if (!node) return [];
    const value = node.textContent || "";
    node.setAttribute("aria-label", value);
    node.replaceChildren(...Array.from(value).map((char) => {
      const span = document.createElement("span");
      span.className = "hero-char";
      span.textContent = char === " " ? "\u00a0" : char;
      return span;
    }));
    return $$(".hero-char", node);
  };
  const groomChars = splitText($("#groomHero"));
  const brideChars = splitText($("#brideHero"));

  // Golden motes: sparse and slow, drawn on canvas for low-DOM overhead.
  const canvas = $("#goldDust");
  const ctx = canvas?.getContext("2d", { alpha: true });
  let motes = [];
  let rafId = 0;
  let dpr = 1;
  const resizeCanvas = () => {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    motes = Array.from({ length: window.innerWidth < 600 ? 22 : 44 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: .45 + Math.random() * 1.35,
      alpha: .08 + Math.random() * .38,
      phase: Math.random() * Math.PI * 2,
      speed: .08 + Math.random() * .2,
      drift: -.12 + Math.random() * .24
    }));
  };
  const drawMotes = (time = 0) => {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const t = time * .001;
    motes.forEach((m) => {
      m.y -= m.speed;
      m.x += m.drift + Math.sin(t + m.phase) * .08;
      if (m.y < -4) { m.y = window.innerHeight + 4; m.x = Math.random() * window.innerWidth; }
      if (m.x < -5) m.x = window.innerWidth + 5;
      if (m.x > window.innerWidth + 5) m.x = -5;
      const pulse = .55 + .45 * Math.sin(t * .8 + m.phase);
      ctx.beginPath();
      ctx.fillStyle = `rgba(247,217,160,${m.alpha * pulse})`;
      ctx.shadowColor = "rgba(228,185,112,.6)";
      ctx.shadowBlur = m.r > 1.2 ? 8 : 3;
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;
    rafId = requestAnimationFrame(drawMotes);
  };
  if (canvas && ctx && !reduced) {
    resizeCanvas();
    rafId = requestAnimationFrame(drawMotes);
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  // Hero choreography.
  const gsapReady = Boolean(window.gsap && !reduced);
  const heroTimeline = () => {
    if (!gsapReady) {
      $$(".hero-kicker,.hero-intro,.hero-meta,.hero-description,.family-entry,.hero-top,.hero-bottom").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      [...groomChars, ...brideChars].forEach((el) => {
        el.style.opacity = "1"; el.style.transform = "none"; el.style.filter = "none";
      });
      [$(".name-amp"), $(".hero-couple"), $(".couple-aura"), $(".couple-backlight"), $(".couple-caption")].forEach((el) => {
        if (el) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".scene-background", { scale: 1.16, filter: "blur(7px) saturate(.72)" }, { scale: 1.03, filter: "blur(0px) saturate(.98)", duration: 2.6, ease: "power2.out" }, 0)
      .fromTo(".scene-grade", { opacity: .6 }, { opacity: 1, duration: 1.6 }, 0)
      .fromTo(".hero-top", { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, .55)
      .fromTo(".hero-kicker", { x: -25, opacity: 0, letterSpacing: ".55em" }, { x: 0, opacity: 1, letterSpacing: ".3em", duration: .9 }, .78)
      .fromTo(".hero-intro", { y: 22, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: .9 }, 1.0)
      .fromTo(".couple-backlight", { opacity: 0, scale: .7 }, { opacity: .9, scale: 1, duration: 1.5 }, .8)
      .fromTo(".couple-aura", { opacity: 0, scale: .72 }, { opacity: 1, scale: 1, duration: 1.8 }, 1.05)
      .fromTo(".hero-couple", { y: 125, opacity: 0, scale: .91, filter: "blur(8px)" }, { y: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.65, ease: "power4.out" }, 1.0)
      .fromTo(groomChars, { yPercent: 115, opacity: 0, rotateX: 60, filter: "blur(5px)" }, { yPercent: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", duration: .9, stagger: .045, ease: "power4.out" }, 1.35)
      .fromTo(".name-amp", { y: 18, opacity: 0, rotate: -16, scale: .7 }, { y: 0, opacity: 1, rotate: 0, scale: 1, duration: .75, ease: "back.out(1.8)" }, 1.65)
      .fromTo(brideChars, { yPercent: 115, opacity: 0, rotateX: 60, filter: "blur(5px)" }, { yPercent: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", duration: .9, stagger: .045, ease: "power4.out" }, 1.82)
      .fromTo(".hero-meta", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .75 }, 2.55)
      .fromTo(".hero-description", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, 2.75)
      .fromTo(".family-entry", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: "power3.out" }, 2.95)
      .fromTo(".hero-bottom", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .8 }, 3.1)
      .fromTo(".couple-caption", { y: 15, opacity: 0 }, { y: 0, opacity: .9, duration: .7 }, 2.4);
  };
  if (document.readyState === "complete") heroTimeline();
  else window.addEventListener("load", heroTimeline, { once: true });
  if (!gsapReady) heroTimeline();

  // A restrained family selection moment: light ripple, then glide to the invitation.
  let selectedFamily = "sahoo";
  const familyView = () => (C.familyViews || {})[selectedFamily === "bagh" ? "bride" : "groom"] || {};
  const petalsHost = $("#entryParticles");
  const emitPetals = () => {
    if (!petalsHost || reduced) return;
    const palette = ["petal-gold", "petal-ruby", "petal-champagne"];
    for (let i = 0; i < (innerWidth < 600 ? 14 : 24); i++) {
      const el = document.createElement("i");
      const dx = Math.round(Math.random() * 130 - 65);
      const spin = Math.round(300 + Math.random() * 480);
      el.className = `entry-petal ${palette[i % palette.length]}`;
      el.style.setProperty("--x", `${Math.random() * 100}%`);
      el.style.setProperty("--size", `${7 + Math.random() * 9}px`);
      el.style.setProperty("--duration", `${3.3 + Math.random() * 2.4}s`);
      el.style.setProperty("--delay", `${Math.random() * .55}s`);
      el.style.setProperty("--drift", `${dx}px`);
      el.style.setProperty("--drift-end", `${-dx * .5}px`);
      el.style.setProperty("--spin", `${spin}deg`);
      el.style.setProperty("--spin-end", `${spin * 1.7}deg`);
      petalsHost.appendChild(el);
      window.setTimeout(() => el.remove(), 6700);
    }
  };
  const chooseFamily = (family, button) => {
    selectedFamily = family === "bride" ? "bagh" : "sahoo";
    document.documentElement.classList.add("invitation-entered");
    document.body.dataset.family = selectedFamily;
    $$(".family-button").forEach((el) => el.classList.toggle("is-selected", el === button));
    if (gsapReady) {
      gsap.fromTo(button, { scale: .96, backgroundColor: "rgba(234,198,133,.34)" }, { scale: 1, backgroundColor: "rgba(255,250,237,.14)", duration: .7, ease: "power3.out" });
      gsap.to(".hero-copy", { y: -12, duration: .65, ease: "power2.inOut" });
      gsap.to(".hero-couple", { y: -16, scale: 1.025, duration: .85, ease: "power2.inOut" });
    }
    const view = familyView();
    const familyLabel = view.label || (selectedFamily === "bagh" ? "the Bagh family" : "the Sahoo family");
    setText("#heroIntro", view.welcome || `A warm welcome from ${familyLabel}`);
    setText("#invitationMessage", view.invite || C.introMessage);
    setText("#hostLabel", selectedFamily === "bagh" ? "WITH LOVE AND BLESSINGS" : "WITH WARM REGARDS");
    const familyTitleNode=$("#familyTitle");
    if(familyTitleNode) familyTitleNode.innerHTML = view.familyTitle || "The family &amp; relatives.";
    setText("#familyKicker", view.familyKicker || "WITH BEST WISHES FROM");
    setText("#familyFootnote", view.familyFootnote || "YOUR PRESENCE WILL MAKE OUR CELEBRATION COMPLETE.");
    setText("#footerFamily", `MADE WITH LOVE · ${selectedFamily === "bagh" ? "THE BAGH FAMILY" : "THE SAHOO FAMILY"}`);
    setText("#programmeIntro", selectedFamily === "bagh" ? "The Bagh family warmly invites you to join these special celebrations on 7 February." : "From the first family ritual to the evening reception, we would love to celebrate every moment with you.");
    renderEvents(selectedFamily === "bagh" ? (C.brideEvents || []) : (C.events || []));
    const names = view.regards || (selectedFamily === "bagh" ? ["Smt. Baidehi Bagh", "Sri. Dhirendra Bagh"] : (C.familyRegards || []));
    ["#familyRegards", "#familyRegardsFooter"].forEach((selector) => { const node=$(selector); if(node) node.replaceChildren(...names.map((name)=>{const span=document.createElement("span");span.textContent=name;return span;})); });
    setText("#rsvpWhisper", `Your reply will be shared with ${familyLabel}.`);
    updateYesLink();
    emitPetals();
    window.setTimeout(() => {
      $("#invitation").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (gsapReady) {
        gsap.to(".hero-copy", { y: 0, duration: .6, delay: .15, ease: "power2.out" });
        gsap.to(".hero-couple", { y: 0, scale: 1, duration: .6, delay: .15, ease: "power2.out" });
      }
    }, reduced ? 0 : 700);
  };
  $$(".family-button").forEach((button) => {
    button.addEventListener("click", () => chooseFamily(button.dataset.family, button));
  });

  // Ceremony countdown: 7 February 2027 at 8:00 PM IST, as printed in the invitation programme.
  const target = C.ceremonyDateTime ? new Date(C.ceremonyDateTime).getTime() : NaN;
  const updateCountdown = () => {
    if (!Number.isFinite(target)) return;
    const remaining = target - Date.now();
    if (remaining <= 0) {
      setText("#days", "000"); setText("#hours", "00"); setText("#minutes", "00"); setText("#seconds", "00");
      setText("#countdownMessage", "The day has arrived. Let the celebrations begin.");
      return;
    }
    setText("#days", String(Math.floor(remaining / 86400000)).padStart(3, "0"));
    setText("#hours", String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0"));
    setText("#minutes", String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0"));
    setText("#seconds", String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0"));
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Ceremony illustration system: custom inline SVG, one motif per function, one consistent visual language.
  const eventVisuals = {
    ritual: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <path class="kalash-shape" d="M31 39Q50 28 69 39L65 70Q50 82 35 70Z"/>
      <path class="kalash-band" d="M34 49Q50 55 66 49M35 60Q50 66 65 60"/>
      <path class="kalash-shape" d="M37 35L34 26H66L63 35Z"/>
      <path class="kalash-leaf" d="M50 29Q31 18 34 8Q48 9 50 29M50 29Q69 18 66 8Q52 9 50 29"/>
      <path d="M44 43Q50 47 56 43" fill="none" stroke="#fff0c9" stroke-width="1.6"/>
    </svg>`,
    haldi: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <path class="haldi-bowl" d="M23 54Q50 72 77 54L69 78Q50 89 31 78Z"/>
      <ellipse cx="50" cy="55" rx="27" ry="8" fill="#f5c74a" stroke="#bd8b30" stroke-width="1.5"/>
      <path class="haldi-droplet" d="M50 12C40 26 40 32 50 37 60 32 60 26 50 12ZM26 25C20 34 21 39 27 42 34 38 33 33 26 25ZM74 24C67 34 68 39 74 42 81 38 81 33 74 24Z"/>
      <path class="haldi-powder" d="M17 44Q28 27 38 43Q50 22 62 42Q76 24 85 46Q68 59 51 54Q32 60 17 44Z"/>
      <path class="haldi-ripple" d="M35 53Q50 45 65 53"/>
    </svg>`,
    baraat: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <g class="dhol-group">
        <path class="dhol-body" d="M30 29Q50 20 70 29L65 70Q50 80 35 70Z"/>
        <path class="dhol-line" d="M30 29L35 70M70 29L65 70M33 42Q50 49 67 42M34 58Q50 65 66 58"/>
        <path class="dhol-line" d="M27 27L73 73M73 27L27 73" opacity=".55"/>
      </g>
      <path class="dhol-stick stick-one" d="M17 20L42 42"/><path class="dhol-stick stick-two" d="M83 17L59 41"/>
      <path d="M13 59L17 49L21 59L31 63L21 67L17 77L13 67L3 63Z" fill="#c7a15e" opacity=".8"/>
      <path d="M80 70L83 62L86 70L94 73L86 76L83 84L80 76L72 73Z" fill="#c7a15e" opacity=".8"/>
    </svg>`,
    vivah: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <path class="fire-base" d="M21 77H79M30 84H70"/>
      <path class="vivah-flame" d="M50 14Q71 39 58 57Q70 48 69 37Q87 62 66 78Q50 90 34 78Q15 61 35 40Q36 56 44 59Q33 34 50 14Z"/>
      <path class="vivah-flame-core" d="M51 42Q62 58 53 72Q40 70 42 59Q43 51 51 42Z"/>
    </svg>`,
    welcome: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <path class="diya-bowl" d="M22 59Q50 78 78 59Q72 83 50 84Q28 83 22 59Z"/>
      <path class="diya-flame" d="M50 17Q67 42 50 60Q33 42 50 17Z"/>
      <path d="M50 43Q58 54 50 63Q42 55 50 43Z" fill="#fff1bd"/>
      <path d="M28 55Q50 66 72 55" fill="none" stroke="#f4dba9" stroke-width="2"/>
    </svg>`,
    reception: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <path class="chandelier-line" d="M50 10V29M28 31H72M33 31L24 57M50 31V64M67 31L76 57M19 58H30M70 58H81M35 68Q50 80 65 68"/>
      <path class="chandelier-crystal" d="M21 60L25 75L29 60ZM46 65L50 83L54 65ZM71 60L75 75L79 60Z"/>
      <circle class="light-orb" cx="24" cy="52" r="3"/><circle class="light-orb" cx="50" cy="62" r="3.5"/><circle class="light-orb" cx="76" cy="52" r="3"/>
      <path d="M13 22L16 29L23 32L16 35L13 42L10 35L3 32L10 29Z" fill="#d4b16c"/>
      <path d="M88 20L91 27L98 30L91 33L88 40L85 33L78 30L85 27Z" fill="#d4b16c"/>
    </svg>`,
    sangeet: `<svg class="event-svg" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="art-ring" cx="50" cy="50" r="43"/>
      <g class="sangeet-dancer dancer-a"><circle cx="34" cy="29" r="7" fill="#c59b5e"/><path d="M34 38L31 57L18 72M32 49L48 65M32 45L18 39M32 45L47 33"/></g>
      <g class="sangeet-dancer dancer-b"><circle cx="69" cy="26" r="7" fill="#b65a58"/><path d="M69 35L74 55L87 70M73 47L57 65M73 43L87 36M73 43L58 31"/></g>
      <path d="M15 83Q50 91 85 83" fill="none" stroke="#ba985f" stroke-width="2"/>
    </svg>`
  };

  const kindFor = (event) => {
    const raw = `${event.kind || ""} ${event.name || ""}`.toLowerCase();
    if (raw.includes("haldi")) return "haldi";
    if (raw.includes("barat") || raw.includes("baraat")) return "baraat";
    if (raw.includes("vivah") || raw.includes("panigrahan")) return "vivah";
    if (raw.includes("reception")) return "reception";
    if (raw.includes("barabadhu") || raw.includes("pratya")) return "welcome";
    if (raw.includes("sangeet")) return "sangeet";
    return "ritual";
  };
  const venues = Array.isArray(C.venues) ? C.venues : [];
  const venueMap = new Map(venues.map((venue) => [venue.id, venue]));
  const grid = $("#eventGrid");
  const renderEvents = (source) => {
    if (!grid) return;
    grid.replaceChildren();
    const events = [...(Array.isArray(source) ? source : [])].sort((a,b) => (a.date || "").localeCompare(b.date || ""));
    events.forEach((event, index) => {
      const kind = kindFor(event);
      const venue = event.venueId ? venueMap.get(event.venueId) : null;
      const article = document.createElement("article");
      article.className = "event-card reveal";
      article.dataset.kind = kind;
      article.innerHTML = `
        <span class="event-index-watermark" aria-hidden="true">0${index + 1}</span>
        <div class="event-art" aria-hidden="true">${eventVisuals[kind] || eventVisuals.ritual}</div>
        <div class="event-info">
          <div class="event-meta">${formatDate(event.date,{day:"2-digit",month:"short"}).toUpperCase()} <span>·</span> ${event.day || formatDate(event.date,{weekday:"long"}).toUpperCase()}</div>
          <h3></h3><div class="event-time"></div><p class="event-description"></p><div class="event-venue"></div>
        </div>`;
      $("h3",article).textContent = event.name || "Wedding Function";
      $(".event-time",article).textContent = event.time || "Time to be announced";
      $(".event-description",article).textContent = event.description || "";
      $(".event-venue",article).textContent = venue ? `VENUE · ${venue.name}` : "";
      grid.appendChild(article);
    });
    if (window.gsap && window.ScrollTrigger && !reduced) {
      gsap.fromTo(".event-card",{y:24,opacity:0},{y:0,opacity:1,duration:.55,stagger:.08,ease:"power2.out"});
    }
  };
  renderEvents(C.events || []);

  // Ten sample snapshots create a playful, swipeable scrapbook until real photos are added.
  const memoryItems = [
    ["A LITTLE BEGINNING","A moment worth keeping"],["SIDE BY SIDE","The best kind of days"],["LITTLE ADVENTURES","Everywhere with you"],
    ["THE LAUGHING DAYS","A favourite memory"],["OUR KIND OF MAGIC","Made of little things"],["GOLDEN HOURS","A day to remember"],
    ["THE HAPPY DETAILS","Collected with love"],["ANOTHER CHAPTER","More stories ahead"],["JUST US","A frame full of joy"],["FOREVER STARTS HERE","To all that is coming"]
  ];
  const memoryTrack=$("#memoryTrack");
  memoryItems.forEach(([title,caption],i)=>{
    const card=document.createElement("article");card.className="memory-card";card.style.setProperty("--tilt",`${[-5,3,-2,5,-4,2,-3,4,-1,3][i]}deg`);
    const img=document.createElement("img");img.src=`https://picsum.photos/seed/chinmaya-seema-memory-${i+1}/640/800`;img.alt=`Sample memory photograph ${i+1}`;img.loading="lazy";img.addEventListener("error",()=>{img.src="assets/palace-at-dusk.webp";},{once:true});
    const note=document.createElement("div");note.className="memory-note";note.innerHTML=`<span>MEMORY 0${i+1}</span><strong></strong><small></small>`;$("strong",note).textContent=title;$("small",note).textContent=caption;
    card.append(img,note);memoryTrack?.appendChild(card);
  });
  const memoryViewport=$("#memoryViewport");
  $("#memoryPrev")?.addEventListener("click",()=>memoryViewport?.scrollBy({left:-Math.max(260,memoryViewport.clientWidth*.72),behavior:"smooth"}));
  $("#memoryNext")?.addEventListener("click",()=>memoryViewport?.scrollBy({left:Math.max(260,memoryViewport.clientWidth*.72),behavior:"smooth"}));
  memoryViewport?.addEventListener("keydown",(e)=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();memoryViewport.scrollBy({left:(e.key==="ArrowRight"?1:-1)*280,behavior:"smooth"});}});

  // Venue address and external map action.
  const firstVenue = venues[0];
  if (firstVenue) {
    setText("#venueAddress", firstVenue.address || "");
    const mapLink = $("#mapLink");
    if (mapLink) mapLink.href = firstVenue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firstVenue.mapQuery || firstVenue.address || firstVenue.name)}`;
  }

  // WhatsApp RSVP uses the selected family. Number remains blank until the family configures it.
  const phone = String(C.whatsappNumber || "").replace(/\D/g, "");
  const yes = $("#rsvpYes");
  const updateYesLink = () => {
    if (!yes || phone.length < 10) return;
    const family = selectedFamily === "bagh" ? "the Bagh family" : "the Sahoo family";
    const message = `Hello ${family}, we are delighted to confirm that we will be attending the wedding of ${groom} and ${bride}. Looking forward to celebrating with you!`;
    yes.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    yes.target = "_blank"; yes.rel = "noopener noreferrer";
  };
  if (yes && phone.length < 10) {
    yes.addEventListener("click", (event) => {
      event.preventDefault();
      window.alert("The family WhatsApp number will be added before the website goes live.");
    });
  }
  updateYesLink();

  // Playful decline button: it evades proximity, touch and keyboard activation.
  const no = $("#rsvpNo");
  const actions = $("#rsvpActions");
  let dodges = 0;
  let dodgeActive = false;
  const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
  const dodgeNo = (event) => {
    if (!no || !actions) return;
    if (event?.cancelable) event.preventDefault();
    const box = actions.getBoundingClientRect();
    const yesBox = yes?.getBoundingClientRect();
    const width = no.offsetWidth || 220;
    const height = no.offsetHeight || 54;
    const pad = 4;
    const maxX = Math.max(pad,box.width-width-pad);
    const maxY = Math.max(pad,box.height-height-pad);
    let x=pad,y=pad;
    for(let i=0;i<45;i++){
      x=pad+Math.random()*Math.max(1,maxX-pad);
      y=pad+Math.random()*Math.max(1,maxY-pad);
      const candidate={left:box.left+x,right:box.left+x+width,top:box.top+y,bottom:box.top+y+height};
      const overlaps=yesBox && !(candidate.right<yesBox.left-10 || candidate.left>yesBox.right+10 || candidate.bottom<yesBox.top-10 || candidate.top>yesBox.bottom+10);
      if(!overlaps) break;
    }
    no.classList.add("is-dodging");
    no.style.left=`${clamp(x,pad,maxX)}px`;
    no.style.top=`${clamp(y,pad,maxY)}px`;
    no.style.transform=`rotate(${(Math.random()*10-5).toFixed(1)}deg)`;
    dodgeActive=true; dodges++;
    if(dodges===2) setText("#rsvpWhisper","That little button seems a bit shy.");
    if(dodges>=5) setText("#rsvpWhisper","We would really love to see you there.");
  };
  no?.addEventListener("pointerenter",(event)=>{if(event.pointerType!=="touch") dodgeNo(event)});
  no?.addEventListener("pointerdown",(event)=>{event.preventDefault();dodgeNo(event)},{passive:false});
  no?.addEventListener("touchstart",dodgeNo,{passive:false});
  no?.addEventListener("click",(event)=>{event.preventDefault();dodgeNo(event)},true);
  no?.addEventListener("focus",dodgeNo);
  no?.addEventListener("keydown",(event)=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();dodgeNo(event)}});
  actions?.addEventListener("pointermove",(event)=>{
    if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches || !no) return;
    const b=no.getBoundingClientRect();
    if(Math.hypot(event.clientX-(b.left+b.width/2),event.clientY-(b.top+b.height/2))<65) dodgeNo(event);
  },{passive:false});
  window.addEventListener("resize",()=>{
    if(!dodgeActive||!no||!actions) return;
    const r=actions.getBoundingClientRect();
    no.style.left=`${Math.max(4,r.width-no.offsetWidth-4)}px`;no.style.top="4px";
  });

  // Mobile navigation.
  const toggle=$("#menuToggle"), nav=$("#mainNav");
  toggle?.addEventListener("click",()=>{
    const open=nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  $$("#mainNav a").forEach((link)=>link.addEventListener("click",()=>{
    nav.classList.remove("is-open");toggle?.setAttribute("aria-expanded","false");
  }));

  // Scroll choreo. Content remains ordinary scroll; only reveals and background drift are animated.
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".reveal:not(.invitation-card):not(.countdown-title):not(.event-card)").forEach((el,index)=>{
      gsap.fromTo(el,{y:34,opacity:0,filter:"blur(5px)"},{
        y:0,opacity:1,filter:"blur(0px)",duration:.9,delay:(index%3)*.08,ease:"power3.out",
        scrollTrigger:{trigger:el,start:"top 87%",once:true}
      });
    });
    gsap.to(".scene-background",{yPercent:8,ease:"none",scrollTrigger:{trigger:".grand-hero",start:"top top",end:"bottom top",scrub:.8}});
    gsap.fromTo(".invitation-card",{y:50,rotateY:5,opacity:0,filter:"blur(8px)"},{y:0,rotateY:0,opacity:1,filter:"blur(0px)",duration:1.2,ease:"power3.out",scrollTrigger:{trigger:".invitation-card",start:"top 82%",once:true}});
    gsap.fromTo(".countdown-title",{y:26,opacity:0,filter:"blur(6px)"},{y:0,opacity:1,filter:"blur(0px)",duration:.9,scrollTrigger:{trigger:".countdown-section",start:"top 80%",once:true}});
    gsap.fromTo(".time-unit strong",{y:34,opacity:0},{y:0,opacity:1,duration:.8,stagger:.12,ease:"back.out(1.3)",scrollTrigger:{trigger:".countdown-clock",start:"top 86%",once:true}});
    gsap.fromTo(".event-card",{y:42,opacity:0,scale:.98,filter:"blur(6px)"},{y:0,opacity:1,scale:1,filter:"blur(0px)",duration:.85,stagger:.13,ease:"power3.out",scrollTrigger:{trigger:".event-grid",start:"top 82%",once:true}});
    gsap.fromTo(".venue-panel",{x:-30,opacity:0},{x:0,opacity:1,duration:1,scrollTrigger:{trigger:".venue-section",start:"top 72%",once:true}});
    gsap.fromTo(".couple-caption",{x:20,opacity:0},{x:0,opacity:1,duration:.8,scrollTrigger:{trigger:".grand-hero",start:"top top",once:true}});
  } else {
    const targets=$$(".reveal");
    if ("IntersectionObserver" in window && !reduced) {
      const observer=new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}});
      },{threshold:.12});
      targets.forEach((el)=>observer.observe(el));
    } else targets.forEach((el)=>el.classList.add("is-visible"));
  }

  // Subtle pointer depth on desktop only.
  const hero=$("#home");
  if(hero && window.matchMedia("(hover:hover) and (pointer:fine)").matches && !reduced){
    hero.addEventListener("pointermove",(event)=>{
      const x=event.clientX/window.innerWidth-.5;
      const y=event.clientY/window.innerHeight-.5;
      const couple=$(".couple-stage");
      if(couple){
        couple.style.setProperty("--px",`${(x*8).toFixed(1)}px`);
        couple.style.setProperty("--py",`${(y*8).toFixed(1)}px`);
      }
    });
    hero.addEventListener("pointerleave",()=>{
      const couple=$(".couple-stage");
      if(couple){couple.style.removeProperty("--px");couple.style.removeProperty("--py");}
    });
  }

  // Keep the page from starting half-hidden when external libraries are blocked.
  if (!window.gsap || reduced) {
    [".hero-kicker",".hero-intro",".hero-meta",".hero-description",".family-entry",".hero-top",".hero-bottom"].forEach((selector)=>{
      const node=$(selector);if(node){node.style.opacity="1";node.style.transform="none";}
    });
    [...groomChars,...brideChars].forEach((el)=>{el.style.opacity="1";el.style.transform="none";});
    [".name-amp",".hero-couple",".couple-aura",".couple-backlight",".couple-caption"].forEach((selector)=>{
      const node=$(selector);if(node){node.style.opacity="1";node.style.transform="none";}
    });
  }
})();
