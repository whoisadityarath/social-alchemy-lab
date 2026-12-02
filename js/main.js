(function () {
  const S = window.SITE || {};
  const M = S.media || {};
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];

  /* ---------- Contact details & socials from config ---------- */
  $$("[data-phone]").forEach(a => { a.href = "tel:" + S.phone; const t = $(".txt", a); if (t) t.textContent = S.phone; });
  $$("[data-email-line]").forEach(a => { a.href = "mailto:" + S.email; $(".txt", a).textContent = S.email; });
  // second contact email (hidden if none is set in config.js)
  $$("[data-email2-line]").forEach(a => { if (!S.email2) return a.remove(); a.href = "mailto:" + S.email2; $(".txt", a).textContent = S.email2; });
  $$("[data-social]").forEach(a => { const u = (S.socials || {})[a.dataset.social]; if (u) a.href = u; });
  $$("[data-book]").forEach(a => { if (S.bookingUrl) { a.href = S.bookingUrl; a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));

  /* ---------- Nav date (like the reference: day + date) ---------- */
  const now = new Date();
  const d = $("[data-day]"), dt = $("[data-date]");
  if (d) d.textContent = now.toLocaleDateString("en-GB", { weekday: "long" });
  if (dt) dt.textContent = "Now booking · " + now.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  /* ---------- Menu drawer ---------- */
  const drawer = $("#drawer");
  $$(".menu-btn").forEach(b => b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); drawer.classList.add("open"); }));
  if (drawer) {
    $(".close", drawer).addEventListener("click", () => drawer.classList.remove("open"));
    $$("a", drawer).forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));
  }

  /* ---------- Floating nav: slightly smaller once you scroll ---------- */
  const fnav = $(".fnav");
  if (fnav) {
    const onScroll = () => fnav.classList.toggle("small", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- Brand logo strip (moves horizontally, duplicated for a seamless loop) ---------- */
  const logos = $("#logos");
  if (logos) {
    const list = (S.clientLogos && S.clientLogos.length) ? S.clientLogos : Array.from({ length: 8 }, (_, i) => ({ name: "Brand " + (i + 1), logo: "" }));
    const item = (b, i) => {
      const placeholder = `<span class="lp">${b.name}<small>Logo ${String(i + 1).padStart(2, "0")}</small></span>`;
      return b.logo
        ? `<div class="logo-item has-img" title="${b.name}"><img src="${b.logo}" alt="${b.name}" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.outerHTML='${placeholder.replace(/'/g, "\\'")}'"></div>`
        : `<div class="logo-item">${placeholder}</div>`;
    };
    const tracks = $$(".logo-track", logos);
    tracks.forEach((t, ti) => {
      const order = ti ? [...list].reverse() : list;
      const once = order.map((b) => item(b, list.indexOf(b))).join("");
      t.innerHTML = once + once + (list.length < 6 ? once + once : "");
    });
  }

  /* ---------- Intro: headline lines slide up ---------- */
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("loaded"), 80));

  /* ---------- Split headings into words for a masked reveal ---------- */
  $$(".split").forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = part;
            inner.style.transitionDelay = (i++ * 0.06) + "s";
            w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          if (n.classList.contains("arrow")) {
            const w = document.createElement("span"); w.className = "w";
            n.replaceWith(w); const inner = document.createElement("span"); inner.style.transitionDelay = (i++ * 0.06) + "s";
            inner.appendChild(n); w.appendChild(inner);
          } else walk(n);
        }
      });
    };
    walk(el);
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $$(".reveal, .split").forEach((el, i) => { if (el.classList.contains("reveal")) el.style.transitionDelay = ((i % 4) * 0.08) + "s"; io.observe(el); });

  /* ---------- Media slots ----------
     Every video has a small poster image (images/posters/<brand>-<nn>.jpg) that shows
     instantly, and wheel cards play a light 6-second preview (videos/previews/...)
     instead of the full file, so nothing waits on a big download.               */
  const keyOf = src => src.replace(/^videos\//, "").replace(/\.mp4$/, "").replace(/\//g, "-");
  const posterOf = src => "images/posters/" + keyOf(src) + ".jpg";
  const previewOf = src => "videos/previews/" + keyOf(src) + ".mp4";
  // light 720p web copy of each full video (falls back to the original file)
  const webOf = src => "videos/web/" + keyOf(src) + ".mp4";

  // A video element that tries each source in turn (moving on at once from a
  // missing light copy, retrying the last one briefly on a network hiccup).
  function srcChain(v, sources, onFail) {
    let si = 0, tries = 0;
    v.addEventListener("error", () => {
      const last = si === sources.length - 1;
      if (!last) si++;
      else if (++tries > 2) { if (onFail) onFail(); return; }
      setTimeout(() => { v.src = sources[si] + (tries ? "?retry=" + tries : ""); v.load(); }, tries ? 900 * tries : 0);
    });
    v.src = sources[0];
  }

  // opts.preview: play the light preview first (falls back to the full file)
  // opts.lazy:    don't download anything until play() is called (poster only)
  function fillMedia(el, src, label, opts = {}) {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.innerHTML = `<span class="ph-tag">${label || "Video placeholder"}</span>`;
    el.prepend(ph);
    if (!src) return null;
    const poster = posterOf(src);
    const pre = new Image(); pre.onload = () => { ph.style.display = "none"; }; pre.src = poster;
    const v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.poster = poster;
    v.autoplay = !opts.lazy; v.preload = opts.lazy ? "none" : "auto";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.addEventListener("loadeddata", () => { ph.style.display = "none"; });
    // No poster yet (a newly added video)? Load it and show a frame from inside instead.
    pre.onerror = () => {
      v.removeAttribute("poster");
      if (!opts.lazy) return;
      v.preload = "auto";
      v.addEventListener("loadeddata", () => { v.pause(); v.currentTime = Math.min(opts.thumb ?? 1, (v.duration || 4) / 2); }, { once: true });
      v.load();
    };
    // Try each source (preview, light copy, then the original) before falling back to the placeholder.
    const sources = opts.preview ? [previewOf(src), webOf(src), src] : [webOf(src), src];
    srcChain(v, sources, () => { v.remove(); ph.style.display = ""; });
    el.prepend(v);
    return v;
  }
  // a static poster image only (used for folder previews on the Work page)
  function fillPoster(el, src) {
    const ph = document.createElement("div"); ph.className = "ph"; el.prepend(ph);
    if (!src) return;
    const img = new Image(); img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover";
    img.onload = () => { ph.style.display = "none"; }; img.onerror = () => img.remove();
    img.src = posterOf(src); el.prepend(img);
  }
  // Only play videos while on screen (saves battery / bandwidth)
  const vio = new IntersectionObserver(entries => entries.forEach(e => {
    const v = $("video", e.target); if (!v) return;
    e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }), { threshold: 0.05 });
  function slot(el) {
    const key = el.dataset.slot;
    fillMedia(el, M[key], el.dataset.label || (key + " placeholder"), { preview: /^wheel\d+$/.test(key) });
    vio.observe(el);
  }

  /* ---------- Showreel wheel (rotating fan of cards) ---------- */
  const wheel = $("#wheel");
  if (wheel) {
    const N = 12, styles = ["", "orange", "light", "", "light", "", "orange", "", "light", "", "", "light"];
    for (let i = 0; i < N; i++) {
      const c = document.createElement("div");
      c.className = "wheel-card";
      c.style.setProperty("--a", (i * 360 / N) + "deg");
      c.style.setProperty("--tilt", ((i % 3) - 1) * 4 + "deg");
      c.innerHTML = `<div class="media ${styles[i]}" data-slot="wheel${i + 1}" data-label="Video placeholder"></div>`;
      wheel.appendChild(c);
    }
  }

  $$(".media[data-slot]").forEach(slot);

  /* ---------- Wheel card pop-up: click a rotating card → it flies to the centre ---------- */
  const modal = $("#card-modal");
  if (modal && wheel) {
    const cards = $$(".wheel-card", wheel);
    const cmCard = $(".cm-card", modal), cmMedia = $("#cm-media");
    const pad2 = n => String(n).padStart(2, "0");
    const titleOf = i => (S.wheelTitles && S.wheelTitles[i]) || (S.brands && S.brands[i] && S.brands[i].name) || "Showreel " + pad2(i + 1);
    let idx = 0, lastFocus = null;

    // Full-length videos, warmed up ahead of time (on hover / touch, and quietly
    // in the background on fast connections) so a card opens with no waiting.
    const warmed = {};
    function warm(i) {
      const src = M["wheel" + (i + 1)];
      if (!src || warmed[i]) return warmed[i];
      const f = document.createElement("video");
      f.playsInline = true; f.loop = true; f.preload = "auto"; f.poster = posterOf(src);
      f.setAttribute("playsinline", "");
      srcChain(f, [webOf(src), src]);
      return (warmed[i] = f);
    }
    const net = navigator.connection || {};
    const fastNet = !net.saveData && !/2g|3g/.test(net.effectiveType || "") && !matchMedia("(max-width: 820px)").matches;
    if (fastNet) {
      let wi = 0;
      const next = () => { if (wi >= cards.length) return; const f = warm(wi++); if (!f) return next();
        const go = () => setTimeout(next, 150); f.readyState >= 3 ? go() : (f.addEventListener("canplaythrough", go, { once: true }), f.addEventListener("error", go, { once: true })); };
      addEventListener("load", () => setTimeout(next, 1500), { once: true });
    }

    let swapTimer;
    function show(i, animateSwap) {
      idx = (i + cards.length) % cards.length;
      const src = M["wheel" + (idx + 1)];
      const style = $(".media", cards[idx]).className.replace(/\bmedia\b/, "").trim();
      Object.values(warmed).forEach(f => f.pause());
      cmMedia.innerHTML = ""; cmMedia.className = "media " + style;
      clearInterval(swapTimer);
      // 1) the light preview is already downloaded for the wheel, so it plays instantly
      const pv = fillMedia(cmMedia, src, "Video placeholder", { preview: true });
      if (pv) pv.play().catch(() => {});
      // 2) the full video takes over as soon as it can play, from the start, with sound
      const full = warm(idx);
      if (full) {
        full.controls = true; full.currentTime = 0; full.muted = false;
        full.style.cssText = "z-index:2;opacity:0;transition:opacity .25s";
        cmMedia.append(full);
        const shown = idx;
        const take = () => {
          if (shown !== idx || !modal.classList.contains("open")) return;
          clearInterval(swapTimer);
          full.style.opacity = "1";
          full.play().catch(() => { full.muted = true; full.play().catch(() => {}); });
          setTimeout(() => { if (pv && full.style.opacity === "1") pv.remove(); }, 300);
        };
        if (full.readyState >= 3) take();
        else { swapTimer = setInterval(() => { if (full.readyState >= 3) take(); }, 100); full.addEventListener("canplay", take, { once: true }); }
      }
      $("#cm-title").textContent = titleOf(idx);
      if (animateSwap) { cmCard.classList.remove("swap"); void cmCard.offsetWidth; cmCard.classList.add("swap"); }
    }

    // where (and at what angle) the clicked card currently sits on screen
    function flipFrom(card) {
      const r = card.getBoundingClientRect(), t = cmCard.getBoundingClientRect();
      const m = new DOMMatrix(getComputedStyle(wheel).transform).multiply(new DOMMatrix(getComputedStyle(card).transform));
      const angle = Math.atan2(m.b, m.a) * 180 / Math.PI;
      const s = card.offsetWidth / cmCard.offsetWidth;
      const dx = (r.left + r.width / 2) - (t.left + t.width / 2), dy = (r.top + r.height / 2) - (t.top + t.height / 2);
      return `translate(${dx}px, ${dy}px) rotate(${angle}deg) scale(${s})`;
    }

    function open(i) {
      lastFocus = document.activeElement;
      wheel.style.animationPlayState = "paused";
      show(i, false);
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      cmCard.animate([{ transform: flipFrom(cards[i]) }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.22,1,.36,1)" });
      $(".cm-close", modal).focus({ preventScroll: true });
    }
    function close() {
      if (!modal.classList.contains("open")) return;
      $$("video", cmMedia).forEach(v => v.pause()); clearInterval(swapTimer);
      const anim = cmCard.animate([{ transform: "none" }, { transform: flipFrom(cards[idx]) }], { duration: 550, easing: "cubic-bezier(.65,0,.35,1)" });
      modal.classList.remove("open");
      anim.onfinish = () => { cmMedia.innerHTML = ""; wheel.style.animationPlayState = ""; };
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }

    cards.forEach((c, i) => {
      c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", "Open " + titleOf(i));
      c.addEventListener("click", () => open(i));
      c.addEventListener("pointerenter", () => warm(i));
      c.addEventListener("pointerdown", () => warm(i));
      c.addEventListener("focus", () => warm(i));
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
    });
    $(".cm-close", modal).addEventListener("click", close);
    $(".cm-nav.prev", modal).addEventListener("click", () => show(idx - 1, true));
    $(".cm-nav.next", modal).addEventListener("click", () => show(idx + 1, true));
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(idx + 1, true);
      if (e.key === "ArrowLeft") show(idx - 1, true);
    });
    let sx = null; // swipe on phones
    modal.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    modal.addEventListener("touchend", e => {
      if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1), true);
    });
  }

  /* ---------- Smooth page-to-page transitions ---------- */
  const curtain = $(".curtain");
  if (curtain) {
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.getAttribute("href"), location.href);
      if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
      if (url.pathname === location.pathname) return; // same page (e.g. folder links)
      e.preventDefault();
      if (drawer) drawer.classList.remove("open");
      curtain.classList.add("leave");
      setTimeout(() => { location.href = url.href; }, 480);
    });
    window.addEventListener("pageshow", e => { if (e.persisted) curtain.classList.remove("leave"); });
  }

  /* ---------- Hero slide card: rotating highlight stats ---------- */
  const slides = ["50+ Brands Served<br>3.4x Avg ROAS", "5.2M+ Views<br>35% Avg CTR", "5-Day Delivery<br>80% Lower Cost"];
  const st = $("#slide-text");
  if (st) {
    let si = 0, timer;
    const go = dir => {
      si = (si + dir + slides.length) % slides.length;
      st.classList.add("out");
      setTimeout(() => { st.innerHTML = slides[si]; st.classList.remove("out"); }, 350);
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(1), 3800); };
    $$(".slide-nav button").forEach(b => b.addEventListener("click", () => { go(+b.dataset.dir); auto(); }));
    auto();
  }

  /* ---------- Highlights track ---------- */
  const track = $("#hl-track"), prog = $("#hl-progress");
  if (track) {
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      const w = Math.max(20, (track.clientWidth / track.scrollWidth) * 100);
      prog.style.width = w + "%"; prog.style.left = (p * (100 - w)) + "%";
    };
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    $("#hl-next").addEventListener("click", () => {
      const max = track.scrollWidth - track.clientWidth;
      const card = $(".hl", track).offsetWidth + 22;
      track.scrollTo({ left: track.scrollLeft >= max - 5 ? 0 : track.scrollLeft + card, behavior: "smooth" });
    });
  }

  /* ---------- Accordion ---------- */
  $$(".step").forEach(step => {
    $(".step-head", step).addEventListener("click", () => {
      const wasOpen = step.classList.contains("open");
      $$(".step").forEach(s => { s.classList.remove("open"); $(".step-head", s).setAttribute("aria-expanded", "false"); });
      if (!wasOpen) { step.classList.add("open"); $(".step-head", step).setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const note = $(".form-note", form);
      const data = Object.fromEntries(new FormData(form));
      if (!data.name || !data.email || !data.message) {
        note.className = "form-note err"; note.textContent = "Please fill in your name, email and message."; return;
      }
      if (data._honey) return; // hidden field only bots fill in
      if (S.formEndpoint) {
        const btn = $("button[type=submit]", form);
        btn.disabled = true; note.className = "form-note"; note.textContent = "Sending…";
        try {
          // Sends the enquiry to the studio's inbox (FormSubmit, or any service that accepts JSON)
          const r = await fetch(S.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name: data.name, email: data.email, company: data.company || "-", budget: data.budget || "-", message: data.message,
              _replyto: data.email, _subject: "New enquiry from " + data.name + (data.company ? " (" + data.company + ")" : ""),
              _template: "table", _captcha: "false"
            })
          });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || j.success === false || j.success === "false") throw new Error(j.message || "");
          form.reset(); note.className = "form-note ok"; note.textContent = "Thanks! Your message has been sent. We'll get back to you within 24 hours.";
        } catch {
          note.className = "form-note err"; note.textContent = "Something went wrong. Please email us at " + S.email + ".";
        } finally { btn.disabled = false; }
      } else {
        const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "-"}\nBudget: ${data.budget || "-"}\n\n${data.message}`;
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("New project enquiry: " + data.name)}&body=${encodeURIComponent(body)}`;
        note.className = "form-note ok"; note.textContent = "Opening your email app…";
      }
    });
  }

  /* ---------- Work page: brand folders → brand videos ---------- */
  const folders = $("#folders");
  if (folders) {
    const brands = S.brands || [];
    const view = $("#brand-view"), filters = $("#filters"), search = $("#search"), tools = $(".work-tools");
    const pad = n => String(n).padStart(2, "0");
    const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    // logoBg: badge colour for logos that aren't on white (e.g. a white-on-black logo)
    const logoHTML = (b, cls) => b.logo
      ? '<img src="' + b.logo + '" alt="' + b.name + ' logo"' + (b.logoBg ? ' style="background:' + b.logoBg + '"' : "") + '>'
      : '<span class="' + cls + '">Logo</span>';

    // lightbox
    const lb = $("#lightbox"), lbVideo = $("video", lb), lbTitle = $(".lb-title", lb);
    const closeLb = () => { lb.classList.remove("open"); lbVideo.pause(); lbVideo.removeAttribute("src"); lbVideo.load(); };
    $(".close", lb).onclick = closeLb;
    // light copy missing? fall back to the original file
    lbVideo.addEventListener("error", () => {
      if (lb.classList.contains("open") && lbVideo.dataset.orig && !lbVideo.src.endsWith(lbVideo.dataset.orig)) { lbVideo.src = lbVideo.dataset.orig; lbVideo.play().catch(() => {}); }
    });
    lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

    // category chips
    const cats = [...new Set(brands.map(b => b.category))];
    let activeCat = "All";
    ["All", ...cats].forEach(c => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (c === "All" ? " active" : ""); b.textContent = c;
      b.onclick = () => { activeCat = c; $$(".chip", filters).forEach(x => x.classList.toggle("active", x === b)); renderFolders(); };
      filters.appendChild(b);
    });
    search.addEventListener("input", renderFolders);

    function renderFolders() {
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(w => w.length > 1);
      folders.innerHTML = "";
      let shown = 0;
      brands.forEach((b, i) => {
        if (activeCat !== "All" && b.category !== activeCat) return;
        const hay = (b.name + " " + b.category + " " + (b.tags || "")).toLowerCase();
        if (words.length && !words.some(w => hay.includes(w))) return;
        shown++;
        const f = document.createElement("article");
        f.className = "folder reveal"; f.tabIndex = 0; f.setAttribute("role", "button");
        f.setAttribute("aria-label", "Open " + b.name + " folder");
        f.innerHTML =
          '<div class="folder-box">' +
            '<div class="folder-back"></div>' +
            '<div class="folder-papers">' +
              '<div class="paper p1"><div class="media"></div></div>' +
              '<div class="paper p2"><div class="media orange"></div></div>' +
              '<div class="paper p3"><div class="media light"></div></div>' +
            '</div>' +
            '<div class="folder-front">' +
              '<div class="f-top"><span>' + pad(i + 1) + '</span><span class="open">' + ARROW + '</span></div>' +
              '<div class="f-logo">' + logoHTML(b, "ln") + '</div>' +
              '<h3>' + b.name + '</h3>' +
            '</div>' +
          '</div>' +
          '<div class="folder-meta"><span>' + b.category + '</span><span>' + b.videos.length + ' video' + (b.videos.length === 1 ? "" : "s") + '</span></div>';
        // the first 3 videos peek out of the folder
        $$(".paper .media", f).forEach((m, k) => { const v = b.videos[k]; fillPoster(m, v && v.file); });
        const open = () => { location.hash = b.slug; };
        f.addEventListener("click", open);
        f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
        folders.appendChild(f);
        const delay = 50 * shown;
        requestAnimationFrame(() => setTimeout(() => f.classList.add("in"), delay));
      });
      $("#empty").style.display = shown ? "none" : "block";
    }

    function openBrand(b) {
      folders.classList.add("hide"); tools.style.display = "none"; $("#empty").style.display = "none";
      view.classList.add("open");
      view.innerHTML =
        '<button class="back-btn" type="button"><i>←</i> All brands</button>' +
        '<div class="bv-head"><div><p class="label" style="margin-bottom:14px">/' + b.category + '</p><h2>' + b.name + '</h2></div>' +
        '<div style="display:flex;gap:24px;align-items:flex-end"><p>' + (b.about || "") + '</p><div class="bv-logo">' + logoHTML(b, "") + '</div></div></div>' +
        '<div class="grid"></div>';
      $(".back-btn", view).onclick = () => { history.pushState("", "", location.pathname); route(); };
      const grid = $(".grid", view);
      b.videos.forEach((v, k) => {
        const t = document.createElement("article");
        t.className = "tile";
        t.innerHTML = '<div class="media' + (k % 3 === 1 ? " light" : "") + '"></div><p class="cap"><span>' + v.title + '</span><small>' + pad(k + 1) + '</small></p>';
        const m = $(".media", t);
        // poster shows instantly; the video only downloads when hovered or opened
        fillMedia(m, v.file, b.name + " · video " + pad(k + 1), { lazy: true, thumb: v.thumb });
        t.addEventListener("pointerdown", () => { const x = $("video", m); if (x && x.preload !== "auto") { x.preload = "auto"; x.load(); } });
        m.addEventListener("mouseenter", () => { const x = $("video", m); if (x) { x.preload = "auto"; x.play().catch(() => {}); } });
        m.addEventListener("mouseleave", () => { const x = $("video", m); if (x) x.pause(); });
        t.addEventListener("click", () => {
          if (!$("video", m)) return;
          // same light copy the tile has been buffering, so it starts straight away
          lbVideo.poster = posterOf(v.file); lbVideo.dataset.orig = v.file;
          lbVideo.src = ($("video", m).currentSrc || "").replace(/\?retry=\d+$/, "") || webOf(v.file); lbTitle.textContent = b.name + ": " + v.title;
          lb.classList.add("open"); lbVideo.muted = false; lbVideo.play().catch(() => {});
        });
        grid.appendChild(t);
      });
      const hero = $(".work-hero");
      window.scrollTo({ top: hero.offsetTop + hero.offsetHeight - 140, behavior: "smooth" });
    }

    function route() {
      const slug = decodeURIComponent(location.hash.slice(1));
      const b = brands.find(x => x.slug === slug);
      if (b) { openBrand(b); return; }
      view.classList.remove("open"); view.innerHTML = "";
      folders.classList.remove("hide"); tools.style.display = "";
      renderFolders();
    }
    window.addEventListener("hashchange", route);
    route();
  }
})();
