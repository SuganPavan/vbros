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

  function initHomeAutoScroll() {
    if (!stageEl) return;

    activeSlides = HOME_SLIDES.slice();
    stageEl.innerHTML = "";

    activeSlides.forEach((slide, idx) => {
      const card = document.createElement("div");
      card.className = "home-slide";
      card.dataset.index = String(idx);
      card.dataset.slot = getSlot(idx, 0, activeSlides.length);

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption + " — V BRO'S";
      img.decoding = "async";
      img.loading = idx < 3 ? "eager" : "lazy";
      if (idx === 0) img.setAttribute("fetchpriority", "high");

      // Gracefully remove a slide if an image hasn't been copied yet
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
        escapeHtml(sr.title || "V BRO'S — Bhathu Basti") +
        "</h3>" +
        '<p class="modal-subtitle">' +
        escapeHtml(sr.note || "Men • Kids • Family Clothing Store") +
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
  // 5B. 5-ACT TAILORED SHIRT -> 4-PIECE PATTERN BURST -> SILK THREAD WHIP -> V BRO'S REVEAL
  //     (Inspired by high-contrast kinetic vector logo animation, tailored for V BRO'S)
  // =========================================================================
  function runShirtToLogoAnimation(canvas, onLogoReveal, onComplete) {
    if (!canvas || !canvas.getContext) {
      if (onLogoReveal) onLogoReveal();
      if (onComplete) onComplete();
      return;
    }

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = W / 2;
    const cy = H / 2 - 28; // Aligned directly over the mascot ring center
    const s = Math.min(W, H) < 520 ? 0.88 : 1.05;

    const startTime = performance.now();
    const T_INVERT = 680;      // Act 1 -> Act 2: Crisp white -> pitch black shatter cut
    const T_WHIP_START = 920;  // Act 3: Silk thread whip curves begin
    const T_LOGO_POP = 1560;   // Act 4: V BRO'S mascot logo snaps in + speed arcs
    const T_END = 2280;        // Canvas finishes & clears cleanly

    let revealed = false;

    function easeOutBack(t) {
      const c1 = 1.7;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // Draw bold high-contrast graphic Tailored Dress Shirt (Act 1)
    function drawGraphicShirt(x, y, scale, rot, fillCol, negCol) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(scale, scale);

      // Main Shirt Silhouette (Crisp collar, broad shoulders, rolled sleeves, tailored waist)
      ctx.fillStyle = fillCol;
      ctx.beginPath();
      ctx.moveTo(-26, -72);  // Left collar base
      ctx.lineTo(-78, -56);  // Left shoulder
      ctx.lineTo(-108, 4);   // Left outer sleeve
      ctx.lineTo(-76, 22);   // Left cuff inner
      ctx.lineTo(-58, -14);  // Left underarm
      ctx.lineTo(-54, 78);   // Left hem
      ctx.quadraticCurveTo(0, 88, 54, 78); // Tailored curved bottom hem
      ctx.lineTo(58, -14);   // Right underarm
      ctx.lineTo(76, 22);    // Right cuff inner
      ctx.lineTo(108, 4);    // Right outer sleeve
      ctx.lineTo(78, -56);   // Right shoulder
      ctx.lineTo(26, -72);   // Right collar base
      ctx.closePath();
      ctx.fill();

      // Negative-space Tailoring Details (Collar wings, V-notch, button placket, pocket, cuffs)
      ctx.strokeStyle = negCol;
      ctx.fillStyle = negCol;
      ctx.lineWidth = 3.2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Sharp V-collar opening
      ctx.beginPath();
      ctx.moveTo(-24, -72);
      ctx.lineTo(0, -40);
      ctx.lineTo(24, -72);
      ctx.closePath();
      ctx.fill();

      // Collar lapels
      ctx.beginPath();
      ctx.moveTo(-26, -70);
      ctx.lineTo(-34, -44);
      ctx.lineTo(-6, -34);
      ctx.moveTo(26, -70);
      ctx.lineTo(34, -44);
      ctx.lineTo(6, -34);
      ctx.stroke();

      // Center button placket line & 4 crisp buttons
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(0, 74);
      ctx.stroke();
      for (let b = 0; b < 4; b++) {
        ctx.beginPath();
        ctx.arc(0, -16 + b * 24, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Tailored chest pocket on left chest
      ctx.beginPath();
      ctx.moveTo(16, -24);
      ctx.lineTo(42, -24);
      ctx.lineTo(42, 4);
      ctx.lineTo(29, 12);
      ctx.lineTo(16, 4);
      ctx.closePath();
      ctx.stroke();

      // Rolled sleeve cuff lines
      ctx.beginPath();
      ctx.moveTo(-101, -2);
      ctx.lineTo(-74, 13);
      ctx.moveTo(101, -2);
      ctx.lineTo(74, 13);
      ctx.stroke();

      ctx.restore();
    }

    // Draw 4 tailor pattern-piece fragments bursting outward (Act 2)
    function drawPatternPiece(pieceIdx, px, py, rot, sc, alpha) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.scale(sc, sc);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pieceIdx % 2 === 0 ? "#FAF8F4" : "#E7C66D";

      ctx.beginPath();
      if (pieceIdx === 0) {
        // Left sleeve pattern panel
        ctx.moveTo(-16, -28);
        ctx.lineTo(-46, 16);
        ctx.lineTo(-14, 34);
        ctx.lineTo(8, -8);
      } else if (pieceIdx === 1) {
        // Right sleeve pattern panel
        ctx.moveTo(16, -28);
        ctx.lineTo(46, 16);
        ctx.lineTo(14, 34);
        ctx.lineTo(-8, -8);
      } else if (pieceIdx === 2) {
        // Collar / yoke top panel
        ctx.moveTo(-42, -12);
        ctx.lineTo(42, -12);
        ctx.lineTo(26, 22);
        ctx.lineTo(0, 6);
        ctx.lineTo(-26, 22);
      } else {
        // Torso / hem pattern panel
        ctx.moveTo(-36, -26);
        ctx.lineTo(36, -26);
        ctx.lineTo(32, 32);
        ctx.quadraticCurveTo(0, 40, -32, 32);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Draw sweeping 2D cel-animated silk thread ribbon (Act 3)
    function drawWhipRibbon(progress, angleOffset, color, width, radiusScale) {
      if (progress <= 0 || progress >= 1) return;
      const head = progress;
      const tail = Math.max(0, progress - 0.36);
      const segments = 26;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;

      for (let i = 0; i < segments; i++) {
        const f0 = tail + ((head - tail) * i) / segments;
        const f1 = tail + ((head - tail) * (i + 1)) / segments;
        const taper = Math.sin((i / segments) * Math.PI);

        const r0 = (1 - easeInOutCubic(f0)) * 220 * radiusScale + 42 * s;
        const r1 = (1 - easeInOutCubic(f1)) * 220 * radiusScale + 42 * s;
        const a0 = angleOffset + f0 * Math.PI * 2.35;
        const a1 = angleOffset + f1 * Math.PI * 2.35;

        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0 * 0.88);
        ctx.lineTo(cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1 * 0.88);
        ctx.lineWidth = Math.max(1, width * taper * (1 - progress * 0.25));
        ctx.globalAlpha = Math.min(1, taper * 1.25) * (1 - Math.max(0, progress - 0.78) * 4.5);
        ctx.stroke();
      }

      // Tiny trailing spark dot
      const dotR = (1 - easeInOutCubic(head)) * 220 * radiusScale + 54 * s;
      const dotA = angleOffset + head * Math.PI * 2.35 - 0.22;
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.85 * (1 - progress);
      ctx.beginPath();
      ctx.arc(cx + Math.cos(dotA) * dotR, cy + Math.sin(dotA) * dotR * 0.88, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, W, H);

      // ---------------- ACT 1: CRISP IVORY WHITE + SHIRT DROP-IN ----------------
      if (elapsed < T_INVERT) {
        ctx.fillStyle = "#FAF8F4";
        ctx.fillRect(0, 0, W, H);

        const dropP = Math.min(elapsed / 420, 1);
        const yPos = -140 + easeOutBack(dropP) * (cy + 140);
        const tilt = (1 - easeOutCubic(dropP)) * -0.18 + Math.sin(dropP * Math.PI) * 0.05;

        // Vertical motion ticks trailing the falling shirt
        if (dropP < 0.82) {
          ctx.save();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 2.4;
          ctx.lineCap = "round";
          const tickAlpha = 1 - dropP / 0.82;
          ctx.globalAlpha = tickAlpha;
          [-56, 0, 56].forEach((dx, idx) => {
            const ty = yPos - 98 * s - idx * 14;
            ctx.beginPath();
            ctx.moveTo(cx + dx * s, ty);
            ctx.lineTo(cx + dx * s, ty - 26 * s);
            ctx.stroke();
          });
          ctx.restore();
        }

        // Anticipation stitch ticks beneath the shirt hem right before invert cut
        if (elapsed > 460) {
          const antP = Math.min((elapsed - 460) / 180, 1);
          ctx.save();
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.globalAlpha = Math.sin(antP * Math.PI);
          [-38, 0, 38].forEach((dx) => {
            ctx.beginPath();
            ctx.moveTo(cx + dx * s, cy + 92 * s);
            ctx.lineTo(cx + dx * s, cy + (104 + antP * 10) * s);
            ctx.stroke();
          });
          ctx.restore();
        }

        drawGraphicShirt(cx, yPos, s * (elapsed > 540 ? 1 + ((elapsed - 540) / 140) * 0.06 : 1), tilt, "#111111", "#FAF8F4");
      }

      // ---------------- ACT 2: INVERT TO BLACK + 4-PIECE PATTERN BURST ----------------
      if (elapsed >= T_INVERT && elapsed < T_LOGO_POP + 120) {
        const burstP = Math.min((elapsed - T_INVERT) / 560, 1);
        const easeB = easeOutCubic(burstP);

        const vectors = [
          { vx: -175 * s, vy: -35 * s, rot: -1.3 },
          { vx: 175 * s, vy: -35 * s, rot: 1.3 },
          { vx: -20 * s, vy: -165 * s, rot: -0.9 },
          { vx: 20 * s, vy: 165 * s, rot: 0.9 }
        ];

        vectors.forEach((v, idx) => {
          const px = cx + v.vx * easeB;
          const py = cy + v.vy * easeB;
          const sc = s * (1 - burstP * 0.72);
          const alpha = Math.max(0, 1 - burstP * 1.15);
          if (alpha > 0.01) {
            drawPatternPiece(idx, px, py, v.rot * easeB, sc, alpha);
          }
        });

        // Radial kinetic stitch dashes on the shatter cut
        if (burstP < 0.7) {
          ctx.save();
          ctx.strokeStyle = "#F2D488";
          ctx.lineWidth = 2.2;
          ctx.lineCap = "round";
          ctx.globalAlpha = 1 - burstP / 0.7;
          for (let d = 0; d < 8; d++) {
            const ang = (d / 8) * Math.PI * 2 + 0.25;
            const r1 = (46 + easeB * 120) * s;
            const r2 = r1 + 22 * s * (1 - burstP);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // ---------------- ACT 3: CEL-ANIMATED SILK THREAD WHIP CURVES ----------------
      if (elapsed >= T_WHIP_START && elapsed < T_LOGO_POP + 340) {
        const wP = (elapsed - T_WHIP_START) / 860;
        drawWhipRibbon(wP, -0.4, "#FAF8F4", 9 * s, 1.0);
        drawWhipRibbon(wP - 0.08, 2.5, "#E7C66D", 7 * s, 0.92);
        drawWhipRibbon(wP - 0.14, 1.1, "#FFF4D2", 4.5 * s, 1.12);
      }

      // ---------------- ACT 4: V BRO'S MASCOT SNAP-IN + 3 SPEED/STITCH ARCS ----------------
      if (elapsed >= T_LOGO_POP) {
        if (!revealed) {
          revealed = true;
          if (onLogoReveal) onLogoReveal();
        }

        const arcP = Math.min((elapsed - T_LOGO_POP) / 620, 1);
        if (arcP < 1) {
          const easeA = easeOutCubic(arcP);
          ctx.save();
          ctx.lineCap = "round";
          const radii = [76, 86, 96];
          radii.forEach((r, idx) => {
            const startAng = -Math.PI * 0.78 + easeA * 1.1 + idx * 0.22;
            const sweep = (1 - arcP) * 1.35;
            ctx.beginPath();
            ctx.arc(cx, cy, r * s, startAng, startAng + sweep);
            ctx.strokeStyle = idx === 1 ? "#F2D488" : "#FAF8F4";
            ctx.lineWidth = (2.8 - idx * 0.6);
            ctx.globalAlpha = (1 - arcP) * 0.9;
            ctx.stroke();

            // Mirror speed arc on opposite side
            ctx.beginPath();
            ctx.arc(cx, cy, r * s, startAng + Math.PI, startAng + Math.PI + sweep);
            ctx.stroke();
          });
          ctx.restore();
        }
      }

      if (elapsed < T_END) {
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

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      curtain.remove();
      return;
    }

    const stageCanvas = document.getElementById("introStageCanvas");
    const introRing = document.getElementById("introMascotRing");
    const targetBadge = document.querySelector(".hero-brand .mascot-badge");

    // 1. Run 5-Act Tailored Shirt -> 4-Piece Pattern Burst -> Silk Thread Whip -> V BRO'S Mascot Reveal
    runShirtToLogoAnimation(
      stageCanvas,
      () => {
        curtain.classList.add("is-unveiled");
        setTimeout(() => {
          curtain.classList.add("is-twirling");
          playNattamaiDoubleTwirl();
        }, 260);
      },
      () => {
        // 2. Hold briefly so V BRO'S + FAMILY STORE + mustache twirl shine, then slowly glide logo to top-center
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

  initIntroCurtain();
  initWaterRippleEffect();
  hydrateLinks();
  wireInteractions();
  initHomeAutoScroll();
})();
