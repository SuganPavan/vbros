/**
 * V BRO'S FAMILY STORE — Existing Luxury Design + Auto-Scrolling Home Runway
 * Auto-scroll & auto-image-change real outfit showcase in Home section
 * + Collection Modals, Google Review Helper, Private Feedback & Showroom Modal
 */
(function () {
  "use strict";

  const cfg = window.VBROS_CONFIG || {};
  const links = cfg.links || {};
  const contact = cfg.contact || {};
  const collections = cfg.collections || {};
  const waNumber = contact.whatsappNumber || "918900941410";

  // Confirmed real studio outfit photos (zero 404 probes, instant render)
  const HOME_SLIDES = [
    { src: "assets/looks/look-01.jpg", caption: "Olive Vertical Pinstripe Shirt + Cream Wide-Leg Trousers" },
    { src: "assets/looks/look-02.jpg", caption: "Black '1995' Boxy Oversized Tee + Light-Wash Baggy Denim" },
    { src: "assets/looks/look-03.jpg", caption: "Black White-Pinstripe Shirt + Charcoal Utility Cargo Pants" },
    { src: "assets/looks/look-04.jpg", caption: "Black & White Gingham Half-Sleeve + Jet Black Denim" },
    { src: "assets/looks/look-05.jpg", caption: "Charcoal-Brown Flannel Overshirt + Stone Beige Chinos" },
    { src: "assets/looks/look-11.jpg", caption: "Rust-Brown Earth-Tone Shirt + Sand Beige Cargo Pants" },
    { src: "assets/hero_men.png", caption: "Navy Rolled-Sleeve Shirt + Light-Wash Slim Denim" }
  ];

  const stageEl = document.getElementById("homeCatwalkStage");
  const captionEl = document.getElementById("homeLookCaption");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const toastEl = document.getElementById("toast");

  let activeSlides = [];
  let activeIndex = 0;
  let toastTimer = null;
  let lastFocusedEl = null;

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(message);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        toastEl.hidden = true;
      }, 240);
    }, 2400);
  }

  function probeImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
  }

  // =========================================================================
  // 1. HOME SECTION: AUTO-SCROLL & AUTO-IMAGE-CHANGE
  // =========================================================================
  function getSlot(idx, current, total) {
    if (total <= 1) return "0";
    const diff = (idx - current + total) % total;
    if (diff === 0) return "0";
    if (diff === 1) return "1";
    if (diff === total - 1) return "prev";
    if (total >= 5 && diff === 2) return "2";
    if (total >= 5 && diff === total - 2) return "prev2";
    return "hidden";
  }

  function renderHomeSlots() {
    if (!stageEl || activeSlides.length === 0) return;
    const total = activeSlides.length;
    const nodes = stageEl.querySelectorAll(".home-slide");
    nodes.forEach((node) => {
      const idx = Number(node.dataset.index);
      node.dataset.slot = getSlot(idx, activeIndex, total);
    });

    if (captionEl) {
      const lookNum = String(activeIndex + 1).padStart(2, "0");
      captionEl.textContent = "LOOK " + lookNum + " · " + activeSlides[activeIndex].caption;
    }
  }

  function buildHomeSlidesDOM() {
    if (!stageEl) return;
    stageEl.innerHTML = "";

    activeSlides.forEach((slide, idx) => {
      const card = document.createElement("div");
      card.className = "home-slide";
      card.dataset.index = String(idx);
      card.dataset.slot = getSlot(idx, activeIndex, activeSlides.length);

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption + " — V BRO'S";
      img.decoding = "async";
      img.loading = idx < 3 ? "eager" : "lazy";
      if (idx === 0) img.setAttribute("fetchpriority", "high");

      // Gracefully remove a slide if an image fails to load
      img.addEventListener("error", () => {
        const removeIdx = activeSlides.indexOf(slide);
        if (removeIdx !== -1 && activeSlides.length > 1) {
          activeSlides.splice(removeIdx, 1);
          card.remove();
          stageEl.querySelectorAll(".home-slide").forEach((el, newIdx) => {
            el.dataset.index = String(newIdx);
          });
          activeIndex = activeIndex % activeSlides.length;
          renderHomeSlots();
        }
      });

      card.appendChild(img);
      stageEl.appendChild(card);
    });

    renderHomeSlots();
  }

  function initHomeAutoScroll() {
    if (!stageEl) return;

    activeSlides = HOME_SLIDES.slice();
    buildHomeSlidesDOM();

    // Silently load newly uploaded shirts + any hidden defaults from Vercel Blob (/api/looks)
    fetch("/api/looks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const hiddenSet = new Set(Array.isArray(data.hiddenDefaults) ? data.hiddenDefaults : []);
        const visibleDefaults = HOME_SLIDES.filter((s) => !hiddenSet.has(s.src));
        const uploadedSlides = Array.isArray(data.looks)
          ? data.looks.map((item) => ({
              src: item.url,
              caption: item.caption || "New Arrival — V BRO'S Men's Wear"
            }))
          : [];

        const combined = uploadedSlides.concat(visibleDefaults);
        if (combined.length > 0 && (uploadedSlides.length > 0 || hiddenSet.size > 0)) {
          activeSlides = combined;
          activeIndex = 0;
          buildHomeSlidesDOM();
        }
      })
      .catch(() => {
        // Running locally or offline: built-in studio looks continue smoothly
      });

    // Pause auto-scroll when browser tab is hidden to save battery & CPU
    let timerId = null;
    const startLoop = () => {
      clearInterval(timerId);
      if (activeSlides.length > 1 && !document.hidden) {
        timerId = setInterval(() => {
          activeIndex = (activeIndex + 1) % activeSlides.length;
          renderHomeSlots();
        }, 2800);
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearInterval(timerId);
      } else {
        startLoop();
      }
    });

    startLoop();
  }

  // =========================================================================
  // 2. HYDRATE BRANCH DETAILS & LINKS (Supports ?branch=bhathubasti / ?branch=junglighat)
  // =========================================================================
  function hydrateBranchDetails() {
    const brand = cfg.brand || {};
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    const instagramSub = document.getElementById("instagramSub");
    if (instagramSub && brand.instagramHandle) {
      instagramSub.textContent = brand.instagramHandle + " · New arrivals & reels";
    }

    const justdialRow = document.getElementById("justdialRow");
    const justdialSub = document.getElementById("justdialSub");
    if (justdialRow) {
      if (!links.justdial) {
        justdialRow.style.display = "none";
      } else if (justdialSub && brand.justdialSub) {
        justdialSub.textContent = brand.justdialSub;
      }
    }

    const callStoreLink = document.getElementById("callStoreLink");
    const callStoreSub = document.getElementById("callStoreSub");
    if (callStoreLink && contact.phoneHref) {
      callStoreLink.setAttribute("href", contact.phoneHref);
    }
    if (callStoreSub && brand.callSub) {
      callStoreSub.textContent = brand.callSub;
    }

    const showroomCtaSub = document.getElementById("showroomCtaSub");
    if (showroomCtaSub && brand.shortAddress) {
      showroomCtaSub.textContent = brand.shortAddress;
    }

    const footerCopy = document.getElementById("footerCopy");
    if (footerCopy && brand.footerCopy) {
      footerCopy.textContent = brand.footerCopy;
    }
  }

  function hydrateLinks() {
    hydrateBranchDetails();
    document.querySelectorAll("[data-link]").forEach((el) => {
      const key = el.getAttribute("data-link");
      const url = links[key];
      if (url) {
        el.setAttribute("href", url);
        if (el.id !== "googleReviewsBtn") {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        }
      } else {
        el.setAttribute("href", "#coming-soon");
        el.addEventListener("click", (e) => {
          e.preventDefault();
          const label = el.getAttribute("data-pending") || "Link";
          showToast(label + " link coming soon");
        });
      }
    });
  }

  // =========================================================================
  // 3. MODAL ENGINE
  // =========================================================================
  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modalBackdrop.classList.add("is-open"));
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
      modalBackdrop.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, 220);
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // =========================================================================
  // 4. COLLECTION, REVIEW HELPER, FEEDBACK & SHOWROOM MODALS
  // =========================================================================
  function openCollectionModal(key) {
    const col = collections[key];
    if (!col) return;

    const highlightsHtml = (col.highlights || [])
      .map((item) => "<li>" + escapeHtml(item) + "</li>")
      .join("");

    openModal(
      '<span class="modal-badge">' +
        escapeHtml(col.badge || "V BRO'S COLLECTION") +
        "</span>" +
        '<h3 class="modal-title" id="modalTitle">' +
        escapeHtml(col.title) +
        "</h3>" +
        '<p class="modal-subtitle">' +
        escapeHtml(col.description || "") +
        "</p>" +
        '<ul class="modal-list">' +
        highlightsHtml +
        "</ul>" +
        '<p class="modal-meta"><strong>Available Sizes:</strong> ' +
        escapeHtml(col.sizes || "") +
        "</p>" +
        '<div class="modal-actions">' +
        '  <a class="modal-btn modal-btn-primary" href="' +
        escapeHtml(buildWhatsAppUrl(col.whatsappText || "Hi V BRO'S, I want to know more.")) +
        '" target="_blank" rel="noopener noreferrer">ASK ON WHATSAPP</a>' +
        '  <a class="modal-btn modal-btn-secondary" href="' +
        escapeHtml(links.waCatalogue || "#") +
        '" target="_blank" rel="noopener noreferrer">VIEW WA CATALOGUE</a>' +
        "</div>"
    );
  }

  function openReviewHelperModal() {
    const helper = cfg.reviewHelper || { chips: [], templates: [] };
    const selectedChips = new Set();
    let templateIdx = 0;

    function formatChipList(phrases) {
      if (phrases.length === 1) return phrases[0];
      if (phrases.length === 2) return phrases[0] + " and " + phrases[1];
      return phrases.slice(0, -1).join(", ") + ", and " + phrases[phrases.length - 1];
    }

    function buildReviewText() {
      const tpl = helper.templates[templateIdx] || {
        base: "Great shopping experience at V BRO'S Family Store!",
        withChips: "Great shopping experience at V BRO'S Family Store — loved {chips}!"
      };
      if (selectedChips.size === 0) return tpl.base;
      const phrases = helper.chips
        .filter((c) => selectedChips.has(c.id))
        .map((c) => c.phrase);
      return tpl.withChips.replace("{chips}", formatChipList(phrases));
    }

    const chipsHtml = helper.chips
      .map(
        (chip) =>
          '<button type="button" class="review-chip" data-chip-id="' +
          escapeHtml(chip.id) +
          '">' +
          escapeHtml(chip.label) +
          "</button>"
      )
      .join("");

    openModal(
      '<span class="modal-badge">GOOGLE REVIEWS ★</span>' +
        '<h3 class="modal-title" id="modalTitle">10-Second Review Helper</h3>' +
        '<p class="modal-subtitle">Tap what you liked, copy your review, and paste it on Google.</p>' +
        '<div class="review-chips">' +
        chipsHtml +
        "</div>" +
        '<div class="modal-field-label">' +
        "  <span>Your review draft</span>" +
        '  <button type="button" class="modal-shuffle-btn" id="shuffleReviewBtn">↻ Another idea</button>' +
        "</div>" +
        '<textarea class="modal-textarea" id="reviewDraftText" rows="3"></textarea>' +
        '<div class="modal-actions">' +
        '  <button type="button" class="modal-btn modal-btn-primary" id="copyAndOpenReviewBtn">COPY &amp; OPEN GOOGLE</button>' +
        '  <button type="button" class="modal-btn modal-btn-secondary" id="copyOnlyReviewBtn">COPY TEXT</button>' +
        "</div>" +
        '<a class="modal-skip-link" href="' +
        escapeHtml(links.googleReviews || "#") +
        '" target="_blank" rel="noopener noreferrer">Skip and go straight to Google Reviews</a>'
    );

    const textarea = document.getElementById("reviewDraftText");
    const shuffleBtn = document.getElementById("shuffleReviewBtn");
    const copyAndOpenBtn = document.getElementById("copyAndOpenReviewBtn");
    const copyOnlyBtn = document.getElementById("copyOnlyReviewBtn");

    if (textarea) textarea.value = buildReviewText();

    modalBody.querySelectorAll("[data-chip-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-chip-id");
        if (selectedChips.has(id)) {
          selectedChips.delete(id);
          btn.classList.remove("is-active");
        } else {
          selectedChips.add(id);
          btn.classList.add("is-active");
        }
        if (textarea) textarea.value = buildReviewText();
      });
    });

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        templateIdx = (templateIdx + 1) % Math.max(helper.templates.length, 1);
        if (textarea) textarea.value = buildReviewText();
      });
    }

    async function copyDraft() {
      const text = textarea ? textarea.value.trim() : "";
      if (!text) return false;
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        if (textarea) {
          textarea.select();
          document.execCommand("copy");
          return true;
        }
        return false;
      }
    }

    if (copyOnlyBtn) {
      copyOnlyBtn.addEventListener("click", async () => {
        await copyDraft();
        showToast("Review copied to clipboard");
      });
    }

    if (copyAndOpenBtn) {
      copyAndOpenBtn.addEventListener("click", async () => {
        await copyDraft();
        showToast("Copied! Opening Google Reviews…");
        if (links.googleReviews) {
          window.open(links.googleReviews, "_blank", "noopener,noreferrer");
        }
      });
    }
  }

  function openFeedbackModal() {
    let rating = 0;

    openModal(
      '<span class="modal-badge">DIRECT TO STORE</span>' +
        '<h3 class="modal-title" id="modalTitle">Share Private Feedback</h3>' +
        '<p class="modal-subtitle">Your note goes privately to the V BRO’S team on WhatsApp.</p>' +
        '<div class="modal-field-label"><span>How was your visit?</span></div>' +
        '<div class="star-row" id="feedbackStars">' +
        [1, 2, 3, 4, 5]
          .map(
            (n) =>
              '<button type="button" class="star-btn" data-star="' +
              n +
              '" aria-label="' +
              n +
              ' star">★</button>'
          )
          .join("") +
        "</div>" +
        '<label class="modal-field-label" for="fbName"><span>Your name (optional)</span></label>' +
        '<input type="text" class="modal-input" id="fbName" placeholder="e.g. Rahul" />' +
        '<label class="modal-field-label" for="fbMessage"><span>Your feedback</span></label>' +
        '<textarea class="modal-textarea" id="fbMessage" rows="3" placeholder="Tell us what we did well or how we can improve…"></textarea>' +
        '<p class="modal-error" id="fbError"></p>' +
        '<div class="modal-actions">' +
        '  <button type="button" class="modal-btn modal-btn-primary" id="sendFeedbackBtn">SEND ON WHATSAPP</button>' +
        '  <button type="button" class="modal-btn modal-btn-secondary" id="cancelFeedbackBtn">CANCEL</button>' +
        "</div>"
    );

    const starBtns = modalBody.querySelectorAll("[data-star]");
    starBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        rating = Number(btn.getAttribute("data-star"));
        starBtns.forEach((s) => {
          s.classList.toggle("is-filled", Number(s.getAttribute("data-star")) <= rating);
        });
      });
    });

    const cancelBtn = document.getElementById("cancelFeedbackBtn");
    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

    const sendBtn = document.getElementById("sendFeedbackBtn");
    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        const name = (document.getElementById("fbName")?.value || "").trim();
        const message = (document.getElementById("fbMessage")?.value || "").trim();
        const errEl = document.getElementById("fbError");

        if (!rating && !message) {
          if (errEl) errEl.textContent = "Please select a star rating or enter a short note.";
          return;
        }
        if (errEl) errEl.textContent = "";

        const lines = ["Hi V BRO'S, sharing private feedback:"];
        if (rating) lines.push("Rating: " + "★".repeat(rating) + " (" + rating + "/5)");
        if (name) lines.push("Name: " + name);
        if (message) lines.push("Feedback: " + message);

        window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
        closeModal();
        showToast("Opening WhatsApp…");
      });
    }
  }

  function openShowroomModal() {
    const sr = cfg.showroom || {};
    openModal(
      '<span class="modal-badge">VISIT IN PERSON</span>' +
        '<h3 class="modal-title" id="modalTitle">' +
        escapeHtml(sr.title || "V BRO'S Men's Wear — Bhathu Basti") +
        "</h3>" +
        '<p class="modal-subtitle">' +
        escapeHtml(sr.note || "Exclusive Men's Wear Store") +
        "</p>" +
        '<ul class="modal-list">' +
        "  <li><strong>Address:</strong> " +
        escapeHtml(
          sr.address ||
            "ATR Main Road, Bhathu Basti, Port Blair (Sri Vijaya Puram), Andaman & Nicobar Islands – 744105"
        ) +
        "</li>" +
        "  <li><strong>Timings:</strong> " +
        escapeHtml(sr.hours || "Open Daily: 8:30 AM – 9:30 PM") +
        "</li>" +
        "  <li><strong>Phone / WhatsApp:</strong> " +
        escapeHtml(sr.phone || "+91 89009 41410") +
        "</li>" +
        "</ul>" +
        '<div class="modal-actions">' +
        '  <a class="modal-btn modal-btn-primary" href="' +
        escapeHtml(links.showroomMaps || "#") +
        '" target="_blank" rel="noopener noreferrer">GET DIRECTIONS</a>' +
        '  <a class="modal-btn modal-btn-secondary" href="' +
        escapeHtml(sr.phoneHref || "tel:+918900941410") +
        '">CALL STORE</a>' +
        "</div>"
    );
  }

  // =========================================================================
  // 5. BOOTSTRAP
  // =========================================================================
  function wireInteractions() {
    document.querySelectorAll("[data-collection]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openCollectionModal(btn.getAttribute("data-collection"));
      });
    });

    const googleReviewsBtn = document.getElementById("googleReviewsBtn");
    if (googleReviewsBtn) {
      googleReviewsBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openReviewHelperModal();
      });
    }

    const showroomBtn = document.getElementById("showroomBtn");
    if (showroomBtn) showroomBtn.addEventListener("click", openShowroomModal);

    const feedbackBtn = document.getElementById("feedbackBtn");
    if (feedbackBtn) feedbackBtn.addEventListener("click", openFeedbackModal);
  }

  // =========================================================================
  // 5A. NATTAMAI-STYLE MUSTACHE TWIRL SOUND (Web Audio API — zero external MP3)
  // =========================================================================
  let audioCtx = null;

  function ensureAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMustacheTwirlCue(offsetSec, baseFreq) {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime + offsetSec;

    // 1. Classic cinema rising "Vrrrup!" resonant sweep (mustache curl)
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.45, now + 0.24);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.34);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(baseFreq * 2.2, now);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * 5.2, now + 0.25);
    filter.Q.setValueAtTime(4.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);

    // 2. Crisp metallic "Ting!" sparkle at the peak of the twirl
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = "triangle";
    chime.frequency.setValueAtTime(baseFreq * 6.2, now + 0.2);
    chime.frequency.exponentialRampToValueAtTime(baseFreq * 7.8, now + 0.36);

    chimeGain.gain.setValueAtTime(0.0001, now + 0.2);
    chimeGain.gain.linearRampToValueAtTime(0.14, now + 0.23);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.56);

    chime.connect(chimeGain);
    chimeGain.connect(ctx.destination);
    chime.start(now + 0.2);
    chime.stop(now + 0.58);
  }

  function playNattamaiDoubleTwirl() {
    // Left mustache twirl -> Right mustache twirl (higher swagger pitch)
    playMustacheTwirlCue(0.05, 195);
    playMustacheTwirlCue(0.52, 235);
  }

  // =========================================================================
  // 5B. YAHOO!-STYLE ELASTIC BOUNCING DOT -> LETTER-BY-LETTER V BRO'S POP -> MASCOT MORPH
  // =========================================================================
  function runYahooKineticReveal(canvas, introRing, onLogoReveal, onComplete) {
    const charEls = Array.from(document.querySelectorAll(".intro-brand-name .brand-char"));
    if (!canvas || !canvas.getContext || charEls.length === 0) {
      charEls.forEach((el) => el.classList.add("is-popped"));
      if (onLogoReveal) onLogoReveal();
      if (onComplete) onComplete();
      return;
    }

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = window.innerWidth || document.documentElement.clientWidth || 390;
    const H = window.innerHeight || document.documentElement.clientHeight || 844;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Measure exact target coordinates for each visible letter (V, B, R, O, ', S) + mascot ring
    const letterTargets = charEls
      .filter((el) => !el.classList.contains("brand-space"))
      .map((el, idx, arr) => {
        const r = el.getBoundingClientRect();
        const fallbackX = W / 2 + (idx - (arr.length - 1) / 2) * 34;
        const fallbackY = H / 2 + 54;
        return {
          el,
          x: r.width > 0 && r.left > 0 ? r.left + r.width / 2 : fallbackX,
          y: r.height > 0 && r.top > 0 ? r.top + r.height * 0.72 : fallbackY,
          popped: false
        };
      });

    const ringRect = introRing ? introRing.getBoundingClientRect() : null;
    const hasRingBox = ringRect && ringRect.width > 0 && ringRect.height > 0;
    const ringCenter = {
      x: hasRingBox ? ringRect.left + ringRect.width / 2 : W / 2,
      y: hasRingBox ? ringRect.top + ringRect.height / 2 : H / 2 - 44,
      r: introRing && introRing.offsetWidth > 0 ? introRing.offsetWidth / 2 : 63
    };

    // Waypoints: start above left -> bounce onto V -> B -> R -> O -> ' -> S -> leap into Mascot Ring!
    const waypoints = [
      { x: letterTargets[0].x - 70, y: letterTargets[0].y - 160, hopHeight: 0, letterIdx: -1 }
    ];
    letterTargets.forEach((lt, idx) => {
      waypoints.push({
        x: lt.x,
        y: lt.y,
        hopHeight: idx === 0 ? 45 : 78,
        letterIdx: idx
      });
    });
    // Final big heroic leap from 'S' straight into the center of the Mascot Medallion!
    waypoints.push({
      x: ringCenter.x,
      y: ringCenter.y,
      hopHeight: 135,
      letterIdx: -2
    });

    const hopDuration = 235; // Snappy elastic Yahoo bounce cadence
    const finalLeapDuration = 420;
    const burstDuration = 520;
    const totalBounceMs = (waypoints.length - 2) * hopDuration + finalLeapDuration;

    const sparks = [];
    const trail = [];
    let logoRevealed = false;
    let startTime = null; // Set on the FIRST painted frame so cold-load pauses never skip the animation

    function spawnSparks(x, y, count, speed) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const v = speed * (0.65 + Math.random() * 0.55);
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * v,
          vy: Math.sin(ang) * v,
          life: 1,
          size: 2.2 + Math.random() * 2.4
        });
      }
    }

    function drawFrame(now) {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, W, H);

      // Determine current bounce segment
      const letterPhaseMs = (waypoints.length - 2) * hopDuration;
      let dotX = ringCenter.x;
      let dotY = ringCenter.y;
      let scaleX = 1;
      let scaleY = 1;
      let dotRadius = 11;
      let showDot = true;

      if (elapsed < letterPhaseMs) {
        const segIdx = Math.min(Math.floor(elapsed / hopDuration), waypoints.length - 3);
        const segT = (elapsed - segIdx * hopDuration) / hopDuration;
        const from = waypoints[segIdx];
        const to = waypoints[segIdx + 1];

        dotX = from.x + (to.x - from.x) * segT;
        const linearY = from.y + (to.y - from.y) * segT;
        const arcY = -Math.sin(segT * Math.PI) * to.hopHeight;
        dotY = linearY + arcY;

        // Elastic squash at impact, stretch mid-air (classic Yahoo! rubber physics)
        if (segT > 0.84) {
          scaleX = 1.38;
          scaleY = 0.68;
        } else if (segT < 0.16) {
          scaleX = 0.78;
          scaleY = 1.32;
        } else {
          scaleX = 0.94;
          scaleY = 1.08;
        }

        // Pop the letter right as the bouncing dot strikes it!
        if (segT >= 0.85 && to.letterIdx >= 0 && !letterTargets[to.letterIdx].popped) {
          const lt = letterTargets[to.letterIdx];
          lt.popped = true;
          lt.el.classList.add("is-popped");
          spawnSparks(lt.x, lt.y, 7, 3.2);
        }
      } else if (elapsed < totalBounceMs) {
        // Ensure all letters popped
        letterTargets.forEach((lt) => {
          if (!lt.popped) {
            lt.popped = true;
            lt.el.classList.add("is-popped");
          }
        });

        // Heroic final leap from 'S' into the Mascot Medallion center
        const t = (elapsed - letterPhaseMs) / finalLeapDuration;
        const from = waypoints[waypoints.length - 2];
        const to = waypoints[waypoints.length - 1];
        const easeT = 1 - Math.pow(1 - t, 3);

        dotX = from.x + (to.x - from.x) * easeT;
        dotY = from.y + (to.y - from.y) * easeT - Math.sin(t * Math.PI) * to.hopHeight;
        // Morph dot smoothly upward in size as it lands into the gold medallion
        dotRadius = 11 + easeT * (ringCenter.r * 0.78 - 11);
        scaleX = 1 + Math.sin(t * Math.PI) * 0.18;
        scaleY = 1 - Math.sin(t * Math.PI) * 0.12;
      } else {
        // Pop into the real V BRO'S Mascot Medallion + celebratory gold ring burst!
        showDot = false;
        if (!logoRevealed) {
          logoRevealed = true;
          spawnSparks(ringCenter.x, ringCenter.y, 16, 5.4);
          if (onLogoReveal) onLogoReveal();
        }

        const burstT = Math.min((elapsed - totalBounceMs) / burstDuration, 1);
        const ringR = ringCenter.r + burstT * 62;
        ctx.save();
        ctx.beginPath();
        ctx.arc(ringCenter.x, ringCenter.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(242, 212, 136, " + ((1 - burstT) * 0.85).toFixed(3) + ")";
        ctx.lineWidth = Math.max(0.8, 3.5 * (1 - burstT));
        ctx.stroke();
        ctx.restore();
      }

      // Draw smooth golden motion trail behind the bouncing dot
      if (showDot) {
        trail.push({ x: dotX, y: dotY, r: dotRadius });
        if (trail.length > 9) trail.shift();

        for (let i = 0; i < trail.length - 1; i++) {
          const frac = (i + 1) / trail.length;
          ctx.save();
          ctx.beginPath();
          ctx.arc(trail[i].x, trail[i].y, trail[i].r * frac * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(242, 212, 136, " + (frac * 0.28).toFixed(3) + ")";
          ctx.fill();
          ctx.restore();
        }

        // Draw luminous champagne-gold bouncing dot
        ctx.save();
        ctx.translate(dotX, dotY);
        ctx.scale(scaleX, scaleY);
        const grad = ctx.createRadialGradient(-dotRadius * 0.3, -dotRadius * 0.3, 1, 0, 0, dotRadius);
        grad.addColorStop(0, "#fff8e0");
        grad.addColorStop(0.55, "#e7c66d");
        grad.addColorStop(1, "#b88924");
        ctx.fillStyle = grad;
        ctx.shadowColor = "rgba(242, 212, 136, 0.85)";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(0, 0, dotRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw kinetic gold sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.life -= 0.036;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = "#fff1c2";
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (elapsed < totalBounceMs + burstDuration) {
        requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, W, H);
        canvas.remove();
        if (onComplete) onComplete();
      }
    }

    requestAnimationFrame(drawFrame);
  }

  function initIntroCurtain() {
    const curtain = document.getElementById("introCurtain");
    if (!curtain) return;

    const stageCanvas = document.getElementById("introStageCanvas");
    const introRing = document.getElementById("introMascotRing");
    const targetBadge = document.querySelector(".hero-brand .mascot-badge");

    // Wait 2 paint frames so cold-load CSS layout & viewport dimensions are 100% settled
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        runYahooKineticReveal(
          stageCanvas,
          introRing,
          () => {
            curtain.classList.add("is-unveiled");
            setTimeout(() => {
              curtain.classList.add("is-twirling");
              playNattamaiDoubleTwirl();
            }, 200);
          },
          () => {
            // 2. Hold briefly so V BRO'S + MEN'S WEAR + mustache twirl shine, then slowly glide logo to top-center
            setTimeout(() => {
              if (introRing && targetBadge) {
                const fromRect = introRing.getBoundingClientRect();
                const toRect = targetBadge.getBoundingClientRect();
                const scale = toRect.width / Math.max(fromRect.width, 1);

                const fromCenterY = fromRect.top + fromRect.height / 2;
                const toCenterY = toRect.top + toRect.height / 2;
                const deltaY = toCenterY - fromCenterY;

                curtain.classList.add("is-docking");
                requestAnimationFrame(() => {
                  introRing.style.transform =
                    "translate3d(0, " +
                    Math.round(deltaY) +
                    "px, 0) scale(" +
                    scale.toFixed(3) +
                    ")";
                });
              } else {
                curtain.classList.add("is-docking");
              }

              // 3. Seamlessly hand off to the animated top-center logo once docked
              setTimeout(() => {
                curtain.classList.add("is-hidden");
                setTimeout(() => {
                  curtain.remove();
                }, 600);
              }, 2220);
            }, 1250);
          }
        );
      });
    });
  }

  // =========================================================================
  // 5C. LIQUID WATER RIPPLE EFFECT ON CLICK / TOUCH
  // =========================================================================
  function initWaterRippleEffect() {
    const canvas = document.getElementById("waterRippleCanvas");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const ripples = [];
    let animId = null;
    let lastTrailTime = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function spawnWaterRipple(x, y, intensity) {
      const now = performance.now();
      const baseMaxR = intensity === "micro" ? 58 : 135;

      // Primary + 2 concentric liquid echo rings (like touching calm water)
      const ringCount = intensity === "micro" ? 1 : 3;
      for (let i = 0; i < ringCount; i++) {
        ripples.push({
          x,
          y,
          start: now + i * 95,
          duration: (intensity === "micro" ? 620 : 980) + i * 160,
          maxRadius: baseMaxR + i * 38,
          maxAlpha: (intensity === "micro" ? 0.32 : 0.62) - i * 0.14,
          lineWidth: (intensity === "micro" ? 1.6 : 2.8) - i * 0.65
        });
      }

      if (!animId) {
        animId = requestAnimationFrame(renderRipples);
      }
    }

    function renderRipples(now) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        if (now < r.start) continue;

        const progress = (now - r.start) / r.duration;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Smooth fluid deceleration
        const ease = 1 - Math.pow(1 - progress, 3);
        const radius = 6 + ease * r.maxRadius;
        const alpha = r.maxAlpha * Math.pow(1 - progress, 1.7);

        // Soft glowing water ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(242, 212, 136, " + alpha.toFixed(3) + ")";
        ctx.lineWidth = Math.max(0.5, r.lineWidth * (1 - progress * 0.7));
        ctx.shadowColor = "rgba(255, 240, 195, " + (alpha * 0.85).toFixed(3) + ")";
        ctx.shadowBlur = 10;
        ctx.stroke();

        // Subtle liquid surface highlight inside the leading wave
        if (progress < 0.55) {
          const fillAlpha = alpha * 0.16;
          const grad = ctx.createRadialGradient(r.x, r.y, radius * 0.55, r.x, r.y, radius);
          grad.addColorStop(0, "rgba(242, 212, 136, 0)");
          grad.addColorStop(0.82, "rgba(255, 246, 220, " + fillAlpha.toFixed(3) + ")");
          grad.addColorStop(1, "rgba(242, 212, 136, 0)");
          ctx.fillStyle = grad;
          ctx.fill();
        }
        ctx.restore();
      }

      if (ripples.length > 0) {
        animId = requestAnimationFrame(renderRipples);
      } else {
        animId = null;
      }
    }

    // Trigger water ripple on any click or touch anywhere on screen
    document.addEventListener(
      "pointerdown",
      (e) => {
        spawnWaterRipple(e.clientX, e.clientY, "full");

        // Also trigger an inner liquid wave inside tapped cards & buttons
        const target = e.target.closest(
          ".concierge-row, .collection-card, .showroom-cta, .feedback-btn"
        );
        if (target) {
          const rect = target.getBoundingClientRect();
          const wave = document.createElement("span");
          wave.className = "btn-water-wave";
          const size = Math.max(rect.width, rect.height) * 0.85;
          wave.style.width = size + "px";
          wave.style.height = size + "px";
          wave.style.left = e.clientX - rect.left + "px";
          wave.style.top = e.clientY - rect.top + "px";
          target.appendChild(wave);
          setTimeout(() => wave.remove(), 820);
        }
      },
      { passive: true }
    );

    // Gentle trailing water ripples while sliding/dragging finger or pressed mouse
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.buttons === 0 && e.pointerType === "mouse") return;
        const now = performance.now();
        if (now - lastTrailTime > 65) {
          lastTrailTime = now;
          spawnWaterRipple(e.clientX, e.clientY, "micro");
        }
      },
      { passive: true }
    );
  }

  // =========================================================================
  // 5D. AUTOMATIC FESTIVAL LOGO & THEME ENGINE (Christmas, Diwali, Pongal, Ramzan, New Year)
  //     Auto-detects today's date, or preview anytime with ?festival=christmas|diwali|pongal|ramzan|newyear
  // =========================================================================
  function initFestivalTheme() {
    const hatSlot = document.getElementById("festivalHatSlot");
    const bannerEl = document.getElementById("festivalBanner");
    if (!hatSlot || !bannerEl) return;

    const FESTIVALS = {
      christmas: {
        label: "🎄 MERRY CHRISTMAS · FESTIVE EDITION",
        svg:
          '<svg viewBox="0 0 80 56" fill="none">' +
          '  <path d="M14 42 C18 14, 48 4, 66 20 C58 24, 54 34, 58 42 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>' +
          '  <rect x="10" y="38" width="52" height="11" rx="5.5" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.5"/>' +
          '  <circle cx="66" cy="21" r="7" fill="#ffffff" stroke="#e5e7eb" stroke-width="1.5"/>' +
          "</svg>"
      },
      newyear: {
        label: "✨ HAPPY NEW YEAR · NEW ARRIVALS",
        svg:
          '<svg viewBox="0 0 80 50" fill="none">' +
          '  <path d="M16 40 L22 14 L34 28 L40 8 L46 28 L58 14 L64 40 Z" fill="#facc15" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
          '  <circle cx="40" cy="7" r="3.5" fill="#fffbeb"/>' +
          '  <circle cx="22" cy="13" r="3" fill="#fffbeb"/>' +
          '  <circle cx="58" cy="13" r="3" fill="#fffbeb"/>' +
          "</svg>"
      },
      pongal: {
        label: "🌾 HAPPY PONGAL · FESTIVE WEAR",
        svg:
          '<svg viewBox="0 0 80 50" fill="none">' +
          '  <circle cx="40" cy="30" r="14" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>' +
          '  <g stroke="#fde047" stroke-width="2.6" stroke-linecap="round">' +
          '    <line x1="40" y1="6" x2="40" y2="12"/><line x1="20" y1="14" x2="25" y2="18"/>' +
          '    <line x1="60" y1="14" x2="55" y2="18"/><line x1="14" y1="30" x2="20" y2="30"/>' +
          '    <line x1="60" y1="30" x2="66" y2="30"/>' +
          "  </g>" +
          "</svg>"
      },
      ramzan: {
        label: "🌙 EID MUBARAK · FESTIVE COLLECTION",
        svg:
          '<svg viewBox="0 0 80 50" fill="none">' +
          '  <path d="M44 10 A16 16 0 1 0 56 36 A12 12 0 1 1 44 10 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>' +
          '  <polygon points="56,12 58,17 63,17 59,20 60.5,25 56,22 51.5,25 53,20 49,17 54,17" fill="#fef08a"/>' +
          "</svg>"
      },
      diwali: {
        label: "🪔 HAPPY DIWALI · FESTIVE EDITION",
        svg:
          '<svg viewBox="0 0 80 52" fill="none">' +
          '  <path d="M40 8 C46 18, 47 24, 40 30 C33 24, 34 18, 40 8 Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.5"/>' +
          '  <path d="M18 32 Q40 48 62 32 Q50 38 40 38 Q30 38 18 32 Z" fill="#d97706" stroke="#fef3c7" stroke-width="1.6"/>' +
          "</svg>"
      }
    };

    function detectFestivalByDate(now) {
      const m = now.getMonth() + 1; // 1–12
      const d = now.getDate();
      const y = now.getFullYear();
      const mmdd = m * 100 + d;

      // Fixed-date annual festivals
      if (mmdd >= 1220 && mmdd <= 1226) return "christmas";
      if (mmdd >= 1230 || mmdd <= 102) return "newyear";
      if (mmdd >= 113 && mmdd <= 117) return "pongal";

      // Lunar festivals (Diwali & Ramzan/Eid windows for 2026–2028)
      const lunarWindows = {
        2026: [
          { id: "ramzan", start: 318, end: 322 }, // Eid-ul-Fitr 2026
          { id: "ramzan", start: 525, end: 529 }, // Eid-ul-Adha 2026
          { id: "diwali", start: 1105, end: 1110 } // Diwali 2026 (Nov 8)
        ],
        2027: [
          { id: "ramzan", start: 307, end: 311 },
          { id: "ramzan", start: 514, end: 518 },
          { id: "diwali", start: 1026, end: 1031 } // Diwali 2027 (Oct 29)
        ],
        2028: [
          { id: "ramzan", start: 224, end: 228 },
          { id: "ramzan", start: 503, end: 507 },
          { id: "diwali", start: 1014, end: 1019 } // Diwali 2028 (Oct 17)
        ]
      };

      const yearEvents = lunarWindows[y] || [];
      for (let i = 0; i < yearEvents.length; i++) {
        if (mmdd >= yearEvents[i].start && mmdd <= yearEvents[i].end) {
          return yearEvents[i].id;
        }
      }
      return null;
    }

    const params = new URLSearchParams(window.location.search);
    const forced = (params.get("festival") || "").toLowerCase().trim();
    const activeId = FESTIVALS[forced] ? forced : detectFestivalByDate(new Date());

    if (!activeId || !FESTIVALS[activeId]) return;

    const fest = FESTIVALS[activeId];
    document.body.setAttribute("data-festival", activeId);
    hatSlot.innerHTML = fest.svg;
    bannerEl.textContent = fest.label;
    bannerEl.hidden = false;
  }

  initFestivalTheme();
  initIntroCurtain();
  initWaterRippleEffect();
  hydrateLinks();
  wireInteractions();
  initHomeAutoScroll();
})();
