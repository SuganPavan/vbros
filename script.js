/**
 * V BRO'S MEN'S WEAR — Existing Luxury Design + Auto-Scrolling Home Runway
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

  // Curated Matching Pants Pool (paired dynamically when a customer selects any shirt)
  const MATCHING_PANTS_POOL = {
    charcoalTrousers: {
      id: "charcoalTrousers",
      name: "Charcoal Trousers",
      tag: "Tailored Fit",
      tint: "",
      grad: "linear-gradient(155deg, #4b4d52 0%, #26282c 100%)"
    },
    lightDenim: {
      id: "lightDenim",
      name: "Indigo Wash Denim",
      tag: "Baggy / Slim Fit",
      tint: "#2e5c99",
      grad: "linear-gradient(155deg, #6b8eb8 0%, #3d5d85 100%)"
    },
    stoneChinos: {
      id: "stoneChinos",
      name: "Stone Beige Chinos",
      tag: "Smart Casual",
      tint: "#b89f78",
      grad: "linear-gradient(155deg, #cbbca4 0%, #9b8a70 100%)"
    },
    oliveCargo: {
      id: "oliveCargo",
      name: "Olive Utility Cargo",
      tag: "6-Pocket Street",
      tint: "#4f6142",
      grad: "linear-gradient(155deg, #627354 0%, #3a4730 100%)"
    },
    jetBlackDenim: {
      id: "jetBlackDenim",
      name: "Jet Black Denim",
      tag: "Tapered Stretch",
      tint: "#111114",
      grad: "linear-gradient(155deg, #2d2d30 0%, #111113 100%)"
    }
  };

  const DEFAULT_COLORS = [
    { name: "Original", hex: "#5a6845", filter: "none" },
    { name: "Obsidian", hex: "#232428", filter: "saturate(0.15) brightness(0.75) contrast(1.12)" },
    { name: "Deep Navy", hex: "#1f3554", filter: "hue-rotate(140deg) saturate(1.25) brightness(0.86)" },
    { name: "Burgundy", hex: "#6a2030", filter: "hue-rotate(-85deg) saturate(1.35) brightness(0.85)" }
  ];

  // 8 Clean SINGLE-SHIRT-ONLY Studio Versions of Real @v_bro_s_bathu_basti_bambooflat Instagram Stock
  // Every color dot strictly matches the actual colorways shown in that exact Instagram carousel post!
  const HOME_SLIDES = [
    {
      // Post DgmqIXUjXuQ: Olive green, sage-grey pinstripe, deep maroon/plum, taupe/khaki
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918736/vbros/fitting/shirt-01.jpg",
      baseFilter: "none",
      caption: "Olive Vertical Pinstripe Shirt",
      shortName: "Olive Pinstripe",
      colors: [
        { name: "Olive", hex: "#646d4c", filter: "none" },
        { name: "Sage Grey", hex: "#8e948c", filter: "saturate(0.28) brightness(1.12)" },
        { name: "Maroon Plum", hex: "#632132", filter: "hue-rotate(-95deg) saturate(1.4) brightness(0.82)" },
        { name: "Taupe Khaki", hex: "#8c7b65", filter: "hue-rotate(-32deg) saturate(0.75) brightness(1.04)" }
      ]
    },
    {
      // Post Dgmq1MADa-G: Black/off-white, red/black, rust-orange/navy, dark green/navy
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918746/vbros/fitting/shirt-03-rugby.jpg",
      baseFilter: "none",
      caption: "Horizontal-Striped Rugby Collared Shirt",
      shortName: "Rugby Striped",
      colors: [
        { name: "Black / Ivory", hex: "#1f1f22", filter: "none" },
        { name: "Red / Black", hex: "#8f1d24", filter: "sepia(0.65) hue-rotate(-35deg) saturate(2.1) brightness(0.88)" },
        { name: "Rust / Navy", hex: "#9c4627", filter: "sepia(0.6) hue-rotate(-18deg) saturate(1.6) brightness(0.92)" },
        { name: "Dark Green / Navy", hex: "#234232", filter: "sepia(0.5) hue-rotate(85deg) saturate(1.35) brightness(0.9)" }
      ]
    },
    {
      // Post DgkaPFVEgGN: ONLY 2 real colors in post — Light washed blue denim & Solid black
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918751/vbros/fitting/shirt-04-daisy.jpg",
      baseFilter: "none",
      caption: "Embroidered Daisy Washed Denim Shirt",
      shortName: "Daisy Denim",
      colors: [
        { name: "Washed Blue", hex: "#6b8fb3", filter: "none" },
        { name: "Solid Black", hex: "#1c1d21", filter: "saturate(0.15) brightness(0.48) contrast(1.28)" }
      ]
    },
    {
      // Post Dghw5TljTF7: Charcoal/black, maroon, brown, beige/cream, dark navy
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918756/vbros/fitting/shirt-05-starcheck.jpg",
      baseFilter: "none",
      caption: "IMP STAR CHECK Semi-Drop Fit Shirt",
      shortName: "IMP Star Check",
      colors: [
        { name: "Charcoal Black", hex: "#242529", filter: "none" },
        { name: "Maroon", hex: "#6b2333", filter: "sepia(0.65) hue-rotate(-38deg) saturate(1.8) brightness(0.88)" },
        { name: "Brown", hex: "#4a3529", filter: "sepia(0.7) hue-rotate(-10deg) saturate(1.25) brightness(0.92)" },
        { name: "Beige Cream", hex: "#c9baa2", filter: "sepia(0.35) brightness(1.85) contrast(0.88)" },
        { name: "Dark Navy", hex: "#1f324d", filter: "sepia(0.5) hue-rotate(175deg) saturate(1.8) brightness(0.9)" }
      ]
    },
    {
      // Post DghlKV6Elo1: Maroon/plum, dark brown, cream/off-white, navy
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918762/vbros/fitting/shirt-06-maroon-stripe.jpg",
      baseFilter: "none",
      caption: "Maroon Vertical Pinstripe Shirt",
      shortName: "Maroon Pinstripe",
      colors: [
        { name: "Maroon", hex: "#681f2e", filter: "none" },
        { name: "Dark Brown", hex: "#473329", filter: "hue-rotate(28deg) saturate(0.78) brightness(0.9)" },
        { name: "Cream Stripe", hex: "#dfd7c5", filter: "saturate(0.22) brightness(1.88) contrast(0.88)" },
        { name: "Navy Stripe", hex: "#1f3554", filter: "hue-rotate(-140deg) saturate(1.15) brightness(0.92)" }
      ]
    },
    {
      // Post DgJpj81Ena0: Charcoal/black plaid, navy/white plaid, brown/rust plaid
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918769/vbros/fitting/shirt-07-plaid-flannel.jpg",
      baseFilter: "none",
      caption: "CULTSTUDIOS Plaid Flannel Overshirt",
      shortName: "Plaid Flannel",
      colors: [
        { name: "Brown / Rust Plaid", hex: "#5a3d2e", filter: "none" },
        { name: "Charcoal Plaid", hex: "#2b2d32", filter: "saturate(0.14) brightness(0.84) contrast(1.12)" },
        { name: "Navy Plaid", hex: "#22344d", filter: "hue-rotate(175deg) saturate(1.2) brightness(0.92)" }
      ]
    },
    {
      // Post DgMtwArldpz: Black/white gingham, yellow/white check, rust plaid, dark green plaid
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918774/vbros/fitting/shirt-08-gingham.jpg",
      baseFilter: "none",
      caption: "Black & White Gingham Check Shirt",
      shortName: "Gingham Check",
      colors: [
        { name: "Black / White", hex: "#262629", filter: "none" },
        { name: "Yellow Check", hex: "#c79e3b", filter: "sepia(0.75) hue-rotate(8deg) saturate(1.85) brightness(1.05)" },
        { name: "Rust Plaid", hex: "#8c462e", filter: "sepia(0.6) hue-rotate(-18deg) saturate(1.65) brightness(0.94)" },
        { name: "Dark Green Plaid", hex: "#254031", filter: "sepia(0.55) hue-rotate(85deg) saturate(1.45) brightness(0.88)" }
      ]
    },
    {
      // Post DgHIMHztnNj: Indigo blue wash, charcoal/black wash, burgundy/plum wash, light grey wash
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918741/vbros/fitting/shirt-02.jpg",
      baseFilter: "none",
      caption: "Indigo Acid-Wash Denim Shirt",
      shortName: "Acid-Wash Denim",
      colors: [
        { name: "Indigo Wash", hex: "#334f73", filter: "none" },
        { name: "Charcoal Wash", hex: "#2d3036", filter: "saturate(0.14) brightness(0.82) contrast(1.12)" },
        { name: "Burgundy Wash", hex: "#5f2636", filter: "hue-rotate(132deg) saturate(1.15) brightness(0.88)" },
        { name: "Light Grey Wash", hex: "#8d9298", filter: "saturate(0.1) brightness(1.24) contrast(0.95)" }
      ]
    }
  ];

  // 6 Verified SINGLE-PANT-ONLY Studio Versions of Real @v_bro_s_bathu_basti_bambooflat Instagram Posts
  const HOME_PANTS = [
    {
      // Post Dgo1JxkElSU — "LINEN PANTS" (Mocha/Taupe, White, Black, Dark Chocolate, Sand Beige, Cream)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918779/vbros/fitting/vb-pant-01-linen.jpg",
      baseFilter: "none",
      caption: "Relaxed Straight Linen Pants",
      shortName: "Linen Pants",
      colors: [
        { name: "Mocha Taupe", hex: "#7d6858", filter: "none" },
        { name: "Sand Beige", hex: "#c8b598", filter: "brightness(1.26) saturate(0.85)" },
        { name: "Dark Chocolate", hex: "#3d2b22", filter: "brightness(0.62) contrast(1.1)" },
        { name: "Crisp White", hex: "#eceae4", filter: "saturate(0.12) brightness(1.58)" },
        { name: "Jet Black", hex: "#1b1c1f", filter: "saturate(0.1) brightness(0.32) contrast(1.25)" }
      ]
    },
    {
      // Post DggpAoxkvzj — Side-Tab Metal Buckle Pleated Wide-Leg Trousers (Rusty Chestnut, Cream, Dark Chocolate, Beige, Black)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918783/vbros/fitting/vb-pant-02-sidetab.jpg",
      baseFilter: "none",
      caption: "Side-Tab Pleated Tailored Trousers",
      shortName: "Side-Tab Pleated",
      colors: [
        { name: "Rusty Chestnut", hex: "#7a442d", filter: "none" },
        { name: "Dark Chocolate", hex: "#3c2820", filter: "saturate(0.75) brightness(0.64) contrast(1.1)" },
        { name: "Oatmeal Beige", hex: "#cbb99f", filter: "saturate(0.45) brightness(1.42)" },
        { name: "Jet Black", hex: "#1c1c1f", filter: "saturate(0.08) brightness(0.34) contrast(1.25)" }
      ]
    },
    {
      // Post DgseHIdEko5 — "BOXY FIT & BAGGY JEANS" (ONLY 1 real color in post: Light-Blue Washed Denim)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918791/vbros/fitting/vb-pant-03-baggy-jeans.jpg",
      baseFilter: "none",
      caption: "Light-Wash Loose Baggy Denim Jeans",
      shortName: "Baggy Jeans",
      colors: [
        { name: "Light Blue Wash", hex: "#7aa0c4", filter: "none" }
      ]
    },
    {
      // Post DgC-JVbEtx6 — CULT Elastic-Waist Drawstring Cotton-Twill Pants (Cream, Dark Chocolate, Black, Crisp White)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918795/vbros/fitting/vb-pant-04-drawstring.jpg",
      baseFilter: "none",
      caption: "CULT Drawstring Cotton-Twill Pants",
      shortName: "CULT Drawstring",
      colors: [
        { name: "Off-White Cream", hex: "#e5decb", filter: "none" },
        { name: "Crisp White", hex: "#f2f1ed", filter: "saturate(0.2) brightness(1.08)" },
        { name: "Dark Chocolate", hex: "#433025", filter: "sepia(0.65) hue-rotate(-14deg) saturate(1.5) brightness(0.38) contrast(1.15)" },
        { name: "Jet Black", hex: "#1b1c1f", filter: "saturate(0.1) brightness(0.24) contrast(1.3)" }
      ]
    },
    {
      // Post Df1zZJjkgwF — "IMP Pants" Ribbed Wide-Wale Corduroy Drawstring Pants (Camel Tan, Black, Cream)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918800/vbros/fitting/vb-pant-05-corduroy.jpg",
      baseFilter: "none",
      caption: "IMP Ribbed Corduroy Drawstring Pants",
      shortName: "IMP Corduroy",
      colors: [
        { name: "Camel Tan", hex: "#a87e53", filter: "none" },
        { name: "Cream Corduroy", hex: "#dfd5c2", filter: "saturate(0.45) brightness(1.32)" },
        { name: "Jet Black", hex: "#1d1e22", filter: "saturate(0.1) brightness(0.3) contrast(1.26)" }
      ]
    },
    {
      // Post DfrZkO4jYX8 — "korean fit" CULT Wide-Leg Pleated Suiting Trousers (Ash Grey, Dark Brown, Black)
      src: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_640,c_limit/v1796918804/vbros/fitting/vb-pant-06-korean.jpg",
      baseFilter: "none",
      caption: "Korean-Fit Wide-Leg Pleated Trousers",
      shortName: "Korean-Fit Pleated",
      colors: [
        { name: "Ash Grey", hex: "#9ea1a6", filter: "none" },
        { name: "Dark Brown", hex: "#453329", filter: "sepia(0.65) hue-rotate(-14deg) saturate(1.4) brightness(0.48) contrast(1.12)" },
        { name: "Jet Black", hex: "#1b1c20", filter: "brightness(0.26) contrast(1.28)" }
      ]
    }
  ];

  // Interactive Fitting Room (Left = Plain Male Mannequin) + Center 3D Rotating SHIRTS / PANTS
  const fittingStageEl = document.getElementById("fittingRoomStage");
  const fittingModelImg = document.getElementById("fittingModelImg");
  const fittingShirtOverlay = document.getElementById("fittingShirtOverlay");
  const fittingPantOverlay = document.getElementById("fittingPantOverlay");
  const fittingStatusPill = document.getElementById("fittingStatusPill");
  const fittingContactBtn = document.getElementById("fittingContactBtn");
  const fittingCallBtn = document.getElementById("fittingCallBtn");

  const fittingShowcaseEl = document.getElementById("fittingShowcase");
  const tabShirtsBtn = document.getElementById("tabShirtsBtn");
  const tabPantsBtn = document.getElementById("tabPantsBtn");
  const shirtOrbitStage = document.getElementById("shirtOrbitStage");
  const shirtPrevBtn = document.getElementById("shirtPrevBtn");
  const shirtNextBtn = document.getElementById("shirtNextBtn");
  const activeShirtTitle = document.getElementById("activeShirtTitle");
  const minimalColorDots = document.getElementById("minimalColorDots");
  const mobileSendLookBtn = document.getElementById("mobileSendLookBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const toastEl = document.getElementById("toast");

  let activeMode = "shirts"; // "shirts" | "pants"
  let shirtSlides = [];
  let pantSlides = HOME_PANTS.slice();
  let activeSlides = [];
  let activeIndex = 0;
  let activeColorFilter = "none";
  let activeColorName = "";
  let wornShirt = null; // { caption, colorName, src }
  let wornPant = null;  // { caption, colorName, src }
  let stopAutoRotate = function () {};
  let dressingTimer = null;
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

  // =========================================================================
  // 1. HOME SECTION: LEFT MALE FITTING ROOM + RIGHT SHIRT & MATCHING PANTS
  // =========================================================================
  function getShortName(caption) {
    const clean = String(caption || "V BRO'S Shirt").split("+")[0].trim();
    return clean.length > 20 ? clean.slice(0, 19) + "…" : clean;
  }

  function updateWhatsAppComboLink() {
    const currentSlide = activeSlides[activeIndex];
    if (!askPriceBtn || !currentSlide) return;
    const storeName = (cfg.brand && cfg.brand.storeName) || "V BRO'S Men's Wear";
    const waMsg =
      "Hi " +
      storeName +
      '! I styled this combo in your Fitting Room:\n' +
      "• Shirt: " + currentSlide.caption + "\n" +
      "• Matching Pant: " + (activePant ? activePant.name : "Recommended Pant") + "\n" +
      "• Color: " + (activeColor ? activeColor.name : "Default") + " | Size: " + activeSize + "\n" +
      "Please share available stock & price.";
    askPriceBtn.setAttribute("href", buildWhatsAppUrl(waMsg));
  }

  function getOrbitSlot(idx, current, total) {
    if (total <= 1) return "0";
    const diff = (idx - current + total) % total;
    if (diff === 0) return "0";
    if (diff === 1) return "1";
    if (diff === total - 1) return "prev";
    if (total >= 5 && diff === 2) return "2";
    if (total >= 5 && diff === total - 2) return "prev2";
    return "hidden";
  }

  function flyGarmentToModel(garmentSrc, filterCss, sourceEl, mode) {
    if (!fittingStageEl || !garmentSrc) return;
    const originNode = sourceEl || (shirtOrbitStage && shirtOrbitStage.querySelector('[data-slot="0"]'));
    if (!originNode) return;

    const fromRect = originNode.getBoundingClientRect();
    const toRect = fittingStageEl.getBoundingClientRect();
    if (!fromRect.width || !toRect.width) return;

    const ghost = document.createElement("div");
    ghost.className = "flying-garment-ghost";
    ghost.style.left = fromRect.left + "px";
    ghost.style.top = fromRect.top + "px";
    ghost.style.width = fromRect.width + "px";
    ghost.style.height = fromRect.height + "px";
    ghost.style.opacity = "0.96";
    ghost.style.transform = "perspective(900px) translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)";

    const img = document.createElement("img");
    img.src = garmentSrc;
    if (filterCss && filterCss !== "none") img.style.filter = filterCss;
    ghost.appendChild(img);
    document.body.appendChild(ghost);

    const targetYRatio = mode === "pants" ? 0.66 : 0.34;
    const dx = (toRect.left + toRect.width * 0.5) - (fromRect.left + fromRect.width * 0.5);
    const dy = (toRect.top + toRect.height * targetYRatio) - (fromRect.top + fromRect.height * 0.5);

    requestAnimationFrame(() => {
      ghost.style.transform =
        "perspective(900px) translate3d(" + dx + "px, " + dy + "px, 0) rotateY(360deg) scale(0.34)";
      ghost.style.opacity = "0";
    });

    setTimeout(() => {
      ghost.remove();
    }, 540);
  }

  function toAbsolutePhotoUrl(src) {
    if (!src) return "";
    if (/^https?:\/\//i.test(src)) return src;
    if (window.location && /^https?:$/i.test(window.location.protocol)) {
      return window.location.origin + "/" + String(src).replace(/^\/+/, "");
    }
    return "";
  }

  let adminAutoRotateEnabled = true;
  let adminShowFittingRoom = true;
  let restartOrbitFn = function () {};

  function applyDisplaySettings(cfgObj) {
    if (cfgObj && typeof cfgObj === "object") {
      adminShowFittingRoom = cfgObj.showFittingRoom !== false;
      adminAutoRotateEnabled = cfgObj.autoRotate !== false;
    } else {
      adminShowFittingRoom = true;
      adminAutoRotateEnabled = true;
    }
    document.body.classList.toggle("no-fitting-room", !adminShowFittingRoom);
    updateOwnerContactLink();
    if (!adminAutoRotateEnabled) {
      stopAutoRotate();
    } else {
      restartOrbitFn();
    }
  }

  function updateOwnerContactLink() {
    const storeName = (cfg.brand && cfg.brand.storeName) || "V BRO'S Men's Wear";
    if (fittingCallBtn && cfg.showroom && cfg.showroom.phoneHref) {
      fittingCallBtn.setAttribute("href", cfg.showroom.phoneHref);
    }

    const noFittingMode = !adminShowFittingRoom;
    const currentSlide = activeSlides[activeIndex];
    const hasFitted = Boolean(wornShirt || wornPant);
    const parts = ["Hi " + storeName + "!"];

    if (hasFitted) {
      parts.push("I liked this fitted look on your website:");
      if (wornShirt) {
        parts.push(
          "• Shirt: " + wornShirt.caption + (wornShirt.colorName ? " (Color: " + wornShirt.colorName + ")" : "")
        );
      }
      if (wornPant) {
        parts.push(
          "• Pant: " + wornPant.caption + (wornPant.colorName ? " (Color: " + wornPant.colorName + ")" : "")
        );
      }
      const shirtUrl = wornShirt ? toAbsolutePhotoUrl(wornShirt.src) : "";
      const pantUrl = wornPant ? toAbsolutePhotoUrl(wornPant.src) : "";
      if (shirtUrl) parts.push("Shirt Photo: " + shirtUrl);
      if (pantUrl) parts.push("Pant Photo: " + pantUrl);
      parts.push("Please share available sizes & price.");
    } else if (noFittingMode && currentSlide) {
      parts.push("I liked this " + (activeMode === "pants" ? "pant" : "shirt") + " on your website:");
      parts.push("• " + currentSlide.caption + (activeColorName ? " (Color: " + activeColorName + ")" : ""));
      const photoUrl = toAbsolutePhotoUrl(currentSlide.src);
      if (photoUrl) parts.push("Photo: " + photoUrl);
      parts.push("Please share available sizes & price.");
    } else {
      parts.push("I visited your website and would like to enquire about your latest Men's Wear collection.");
    }

    const waHref = buildWhatsAppUrl(parts.join("\n"));
    if (fittingContactBtn) fittingContactBtn.setAttribute("href", waHref);

    if (mobileSendLookBtn) {
      mobileSendLookBtn.setAttribute("href", waHref);
      mobileSendLookBtn.hidden = !(hasFitted || (noFittingMode && currentSlide));
    }

    // Also sync the main WhatsApp Chat row in CONNECT WITH US once the customer has fitted a dress!
    if (hasFitted || noFittingMode) {
      document.querySelectorAll('[data-link="whatsapp"]').forEach((el) => {
        el.setAttribute("href", waHref);
      });
    }
  }

  const autoCroppedCache = {};

  function getAutoFittedSrc(src, mode, cb) {
    if (!src) {
      cb(src);
      return;
    }
    const cacheKey = (mode === "pants" ? "pants:" : "shirts:") + src;
    if (autoCroppedCache[cacheKey]) {
      cb(autoCroppedCache[cacheKey]);
      return;
    }
    const probe = new Image();
    if (/^https?:\/\//i.test(src)) probe.crossOrigin = "anonymous";
    probe.onerror = () => cb(src);
    probe.onload = () => {
      try {
        const sw = Math.min(180, probe.naturalWidth || probe.width);
        const sh = Math.max(1, Math.round(((probe.naturalHeight || probe.height) * sw) / Math.max(1, probe.naturalWidth || probe.width)));
        const tmp = document.createElement("canvas");
        tmp.width = sw;
        tmp.height = sh;
        const tctx = tmp.getContext("2d", { willReadFrequently: true });
        tctx.drawImage(probe, 0, 0, sw, sh);
        const data = tctx.getImageData(0, 0, sw, sh).data;
        const px = (x, y) => {
          const i = (y * sw + x) * 4;
          return [data[i], data[i + 1], data[i + 2]];
        };
        const rowCounts = new Int32Array(sh);
        const colCounts = new Int32Array(sw);
        for (let y = 0; y < sh; y++) {
          const v = y / Math.max(1, sh - 1);
          const L = px(1, y);
          const R = px(sw - 2, y);
          for (let x = 0; x < sw; x++) {
            const u = x / Math.max(1, sw - 1);
            const T = px(x, 1);
            const B = px(x, sh - 2);
            const i = (y * sw + x) * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const dRow =
              Math.abs(r - (L[0] * (1 - u) + R[0] * u)) +
              Math.abs(g - (L[1] * (1 - u) + R[1] * u)) +
              Math.abs(b - (L[2] * (1 - u) + R[2] * u));
            const dCol =
              Math.abs(r - (T[0] * (1 - v) + B[0] * v)) +
              Math.abs(g - (T[1] * (1 - v) + B[1] * v)) +
              Math.abs(b - (T[2] * (1 - v) + B[2] * v));
            if (Math.min(dRow, dCol) > 88) {
              rowCounts[y]++;
              colCounts[x]++;
            }
          }
        }
        const minRowFg = Math.max(3, Math.round(sw * 0.05));
        const minColFg = Math.max(3, Math.round(sh * 0.045));
        let minY = 0, maxY = sh - 1, minX = 0, maxX = sw - 1;
        while (minY < sh && rowCounts[minY] < minRowFg) minY++;
        while (maxY > minY && rowCounts[maxY] < minRowFg) maxY--;
        while (minX < sw && colCounts[minX] < minColFg) minX++;
        while (maxX > minX && colCounts[maxX] < minColFg) maxX--;

        const boxW = maxX - minX + 1;
        const boxH = maxY - minY + 1;
        const iw = probe.naturalWidth || probe.width;
        const ih = probe.naturalHeight || probe.height;

        // Works for ANY size (even small far-away dress >= 10% OR tight close-up photo)
        const hasValidBox = boxW >= sw * 0.1 && boxH >= sh * 0.1;
        const sx = hasValidBox ? Math.max(0, Math.floor((minX / sw) * iw)) : 0;
        const sy = hasValidBox ? Math.max(0, Math.floor((minY / sh) * ih)) : 0;
        const cw = hasValidBox ? Math.min(iw - sx, Math.ceil((boxW / sw) * iw)) : iw;
        const ch = hasValidBox ? Math.min(ih - sy, Math.ceil((boxH / sh) * ih)) : ih;

        const out = document.createElement("canvas");
        out.width = 480;
        out.height = 640;
        const octx = out.getContext("2d");
        octx.fillStyle = "#e6e6e8";
        octx.fillRect(0, 0, 480, 640);

        if (mode === "pants") {
          // Exact .fitting-pant-overlay zone: x 25%..75% (120..360), y 6.5%..93.5% (42..598)
          octx.drawImage(probe, sx, sy, cw, ch, 120, 42, 240, 556);
        } else {
          // Exact .fitting-shirt-overlay zone: x 6%..94% (28..452), y 7%..93% (44..596)
          octx.drawImage(probe, sx, sy, cw, ch, 28, 44, 424, 552);
        }

        const fittedUrl = out.toDataURL("image/jpeg", 0.9);
        autoCroppedCache[cacheKey] = fittedUrl;
        cb(fittedUrl);
      } catch (_) {
        cb(src);
      }
    };
    probe.src = src;
  }

  function dressFittingRoom(slide, mode, filterCssOverride, animate, colorNameOverride) {
    if (!fittingStageEl || !slide) return;
    const filterCss = filterCssOverride !== undefined ? filterCssOverride : (slide.baseFilter || "none");
    const isPant = mode === "pants";
    const targetImg = isPant ? fittingPantOverlay : fittingShirtOverlay;
    const stageClass = isPant ? "has-pant" : "has-shirt";
    if (!targetImg) return;

    const firstColName = Array.isArray(slide.colors) && slide.colors[0] ? slide.colors[0].name : "";
    const chosenColName = colorNameOverride !== undefined ? colorNameOverride : firstColName;

    if (isPant) {
      wornPant = {
        caption: slide.caption || slide.shortName || "Pant",
        colorName: chosenColName,
        src: slide.src
      };
    } else {
      wornShirt = {
        caption: slide.caption || slide.shortName || "Shirt",
        colorName: chosenColName,
        src: slide.src
      };
    }
    updateOwnerContactLink();

    const applyFittedSrc = (finalSrc) => {
      if (!animate) {
        targetImg.src = finalSrc;
        targetImg.style.filter = filterCss;
        fittingStageEl.classList.add(stageClass);
        if (fittingStatusPill) fittingStatusPill.textContent = "FITTED ✓";
        return;
      }

      clearTimeout(dressingTimer);
      fittingStageEl.classList.remove("is-fitted");
      fittingStageEl.classList.add("is-dressing");
      if (fittingStatusPill) fittingStatusPill.textContent = "FITTING…";

      dressingTimer = setTimeout(() => {
        targetImg.src = finalSrc;
        targetImg.style.filter = filterCss;
        fittingStageEl.classList.remove("is-dressing");
        fittingStageEl.classList.add(stageClass, "is-fitted");
        if (fittingStatusPill) fittingStatusPill.textContent = "FITTED ✓";
        setTimeout(() => fittingStageEl.classList.remove("is-fitted"), 900);
      }, 360);
    };

    // Use the exact image aligned in /admin Doll Cropper (100% WYSIWYG — never re-distorts user's manual crop)
    applyFittedSrc(slide.src);
  }

  function renderMinimalColorDots() {
    if (!minimalColorDots) return;
    const current = activeSlides[activeIndex];
    if (!current) return;
    const colors = Array.isArray(current.colors) && current.colors.length ? current.colors : DEFAULT_COLORS;
    activeColorFilter = colors[0].filter || current.baseFilter || "none";
    activeColorName = colors[0].name || "";

    minimalColorDots.innerHTML = "";
    colors.forEach((col, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "minimal-color-dot" + (idx === 0 ? " is-active" : "");
      dot.style.background = col.hex;
      dot.title = col.name;
      dot.setAttribute("aria-label", "Color " + col.name);

      dot.addEventListener("click", () => {
        // Lock the current shirt/pant so it NEVER auto-moves to another image while choosing colors!
        stopAutoRotate();

        activeColorFilter = col.filter || "none";
        activeColorName = col.name || "";
        minimalColorDots.querySelectorAll(".minimal-color-dot").forEach((el) => el.classList.remove("is-active"));
        dot.classList.add("is-active");

        // Update active card color in the Center 3D Carousel
        const activeCardImg = shirtOrbitStage && shirtOrbitStage.querySelector('[data-slot="0"] img');
        if (activeCardImg) activeCardImg.style.filter = activeColorFilter;

        // Also update the fitted garment + color on the Left Mannequin live!
        if (activeMode === "pants" && fittingStageEl && fittingStageEl.classList.contains("has-pant") && fittingPantOverlay) {
          fittingPantOverlay.src = current.src;
          fittingPantOverlay.style.filter = activeColorFilter;
          wornPant = {
            caption: current.caption || current.shortName || "Pant",
            colorName: activeColorName,
            src: current.src
          };
          updateOwnerContactLink();
        } else if (activeMode === "shirts" && fittingStageEl && fittingStageEl.classList.contains("has-shirt") && fittingShirtOverlay) {
          fittingShirtOverlay.src = current.src;
          fittingShirtOverlay.style.filter = activeColorFilter;
          wornShirt = {
            caption: current.caption || current.shortName || "Shirt",
            colorName: activeColorName,
            src: current.src
          };
          updateOwnerContactLink();
        }
      });

      minimalColorDots.appendChild(dot);
    });
  }

  function renderOrbitSlots() {
    if (!shirtOrbitStage || activeSlides.length === 0) return;
    const total = activeSlides.length;
    shirtOrbitStage.querySelectorAll(".orbit-shirt-card").forEach((node) => {
      const idx = Number(node.dataset.index);
      node.dataset.slot = getOrbitSlot(idx, activeIndex, total);
    });
    const current = activeSlides[activeIndex];
    if (activeShirtTitle && current) {
      activeShirtTitle.textContent = current.caption + " · Tap to Wear";
    }
    renderMinimalColorDots();
  }

  function buildOrbitDOM() {
    if (!shirtOrbitStage) return;
    shirtOrbitStage.innerHTML = "";

    activeSlides.forEach((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "orbit-shirt-card";
      btn.dataset.index = String(idx);
      btn.dataset.slot = getOrbitSlot(idx, activeIndex, activeSlides.length);
      btn.setAttribute("aria-label", "Wear " + slide.caption);

      const badge = document.createElement("span");
      badge.className = slide.isNew ? "orbit-shirt-badge is-new-arrival" : "orbit-shirt-badge";
      badge.textContent = slide.isNew ? "★ NEW ARRIVAL" : "TAP TO WEAR";
      btn.appendChild(badge);

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption + " — V BRO'S";
      img.decoding = "async";
      img.loading = idx === 0 ? "eager" : "lazy";
      if (idx === 0) img.setAttribute("fetchpriority", "high");
      if (slide.baseFilter && slide.baseFilter !== "none") {
        img.style.filter = slide.baseFilter;
      }
      btn.appendChild(img);

      // Clicking ANY specific shirt or pant rotates it to center AND flexibly spins it onto the Left Mannequin!
      btn.addEventListener("click", () => {
        // Stop auto-rotation as soon as customer picks a shirt or pant to try on!
        stopAutoRotate();

        const wasAlreadyCenter = idx === activeIndex;
        const chosenFilter = wasAlreadyCenter ? activeColorFilter : (slide.baseFilter || "none");
        const firstColName = Array.isArray(slide.colors) && slide.colors[0] ? slide.colors[0].name : "";
        const chosenColorName = wasAlreadyCenter ? (activeColorName || firstColName) : firstColName;
        activeIndex = idx;
        renderOrbitSlots();
        // Keep the chosen color dot highlighted if they already picked a color before tapping to wear
        if (wasAlreadyCenter && activeColorName && minimalColorDots) {
          const colors = Array.isArray(slide.colors) && slide.colors.length ? slide.colors : DEFAULT_COLORS;
          const matchIdx = colors.findIndex((c) => c.name === activeColorName);
          if (matchIdx > 0) {
            activeColorFilter = chosenFilter;
            activeColorName = chosenColorName;
            minimalColorDots.querySelectorAll(".minimal-color-dot").forEach((el, i) => {
              el.classList.toggle("is-active", i === matchIdx);
            });
            const activeCardImg = shirtOrbitStage.querySelector('[data-slot="0"] img');
            if (activeCardImg) activeCardImg.style.filter = chosenFilter;
          }
        }
        flyGarmentToModel(slide.src, chosenFilter, btn, activeMode);
        dressFittingRoom(slide, activeMode, chosenFilter, true, chosenColorName);
        showToast("Wearing " + (slide.shortName || getShortName(slide.caption)) + " ✓");
      });

      shirtOrbitStage.appendChild(btn);
    });

    renderOrbitSlots();
  }

  function switchOrbitMode(mode) {
    activeMode = mode === "pants" ? "pants" : "shirts";
    activeSlides = activeMode === "pants" ? pantSlides : shirtSlides;
    activeIndex = 0;

    if (tabShirtsBtn) {
      tabShirtsBtn.classList.toggle("is-active", activeMode === "shirts");
      tabShirtsBtn.setAttribute("aria-selected", String(activeMode === "shirts"));
    }
    if (tabPantsBtn) {
      tabPantsBtn.classList.toggle("is-active", activeMode === "pants");
      tabPantsBtn.setAttribute("aria-selected", String(activeMode === "pants"));
    }

    buildOrbitDOM();
  }

  function initHomeAutoScroll() {
    if (!shirtOrbitStage || !fittingModelImg) return;

    shirtSlides = HOME_SLIDES.slice();
    pantSlides = HOME_PANTS.slice();
    activeSlides = shirtSlides;
    activeIndex = 0;
    buildOrbitDOM();

    // Start with Plain White Mannequin on Left (zero shirt/pant fitted until customer clicks!)
    if (fittingStageEl) fittingStageEl.classList.remove("has-shirt", "has-pant");
    if (fittingStatusPill) fittingStatusPill.textContent = "PLAIN";
    updateOwnerContactLink();

    let userManuallySwitchedTab = false;
    if (tabShirtsBtn) {
      tabShirtsBtn.addEventListener("click", () => {
        userManuallySwitchedTab = true;
        switchOrbitMode("shirts");
      });
    }
    if (tabPantsBtn) {
      tabPantsBtn.addEventListener("click", () => {
        userManuallySwitchedTab = true;
        switchOrbitMode("pants");
      });
    }

    let orbitTimer = null;
    let isPaused = false;
    let userLockedSelection = false;

    const startOrbit = () => {
      clearInterval(orbitTimer);
      if (adminAutoRotateEnabled && activeSlides.length > 1 && !document.hidden && !isPaused && !userLockedSelection) {
        orbitTimer = setInterval(() => {
          activeIndex = (activeIndex + 1) % activeSlides.length;
          renderOrbitSlots();
        }, 3600);
      }
    };

    restartOrbitFn = startOrbit;
    stopAutoRotate = () => {
      userLockedSelection = true;
      clearInterval(orbitTimer);
    };

    const hoverTarget = fittingShowcaseEl || shirtOrbitStage;
    hoverTarget.addEventListener("mouseenter", () => {
      isPaused = true;
      clearInterval(orbitTimer);
    });
    hoverTarget.addEventListener("mouseleave", () => {
      isPaused = false;
      startOrbit();
    });

    if (shirtPrevBtn) {
      shirtPrevBtn.addEventListener("click", () => {
        stopAutoRotate();
        activeIndex = (activeIndex - 1 + activeSlides.length) % activeSlides.length;
        renderOrbitSlots();
      });
    }

    if (shirtNextBtn) {
      shirtNextBtn.addEventListener("click", () => {
        stopAutoRotate();
        activeIndex = (activeIndex + 1) % activeSlides.length;
        renderOrbitSlots();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInterval(orbitTimer);
      else startOrbit();
    });

    startOrbit();

    function hydrateUploadedLooks(allUploads, hiddenList) {
      const hiddenSet = new Set(Array.isArray(hiddenList) ? hiddenList : []);
      const visibleDefaultShirts = HOME_SLIDES.filter((s) => !hiddenSet.has(s.src));
      const visibleDefaultPants = HOME_PANTS.filter((p) => !hiddenSet.has(p.src));

      const COLOR_PRESET_MAP = {
        black: { name: "Jet Black", hex: "#1b1c1f", filter: "saturate(0.1) brightness(0.32) contrast(1.26)" },
        navy: { name: "Navy Blue", hex: "#1e324d", filter: "hue-rotate(155deg) saturate(1.15) brightness(0.84)" },
        olive: { name: "Olive Green", hex: "#55644a", filter: "hue-rotate(48deg) saturate(0.95) brightness(0.92)" },
        maroon: { name: "Maroon", hex: "#64262e", filter: "hue-rotate(-45deg) saturate(1.25) brightness(0.84)" },
        brown: { name: "Dark Brown", hex: "#4a3326", filter: "sepia(0.6) hue-rotate(-14deg) saturate(1.35) brightness(0.54)" },
        beige: { name: "Sand Beige", hex: "#c8b598", filter: "saturate(0.45) brightness(1.32)" },
        white: { name: "Crisp White", hex: "#eceae4", filter: "saturate(0.12) brightness(1.48)" },
        grey: { name: "Charcoal Grey", hex: "#585c63", filter: "saturate(0.12) brightness(0.9) contrast(1.08)" },
        sky: { name: "Sky Blue", hex: "#6892b8", filter: "hue-rotate(140deg) saturate(1.05) brightness(1.14)" }
      };

      function resolveUploadColors(rawColors) {
        if (!Array.isArray(rawColors) || rawColors.length === 0) {
          return [{ name: "Original", hex: "#d4af37", filter: "none" }];
        }
        const out = [];
        rawColors.forEach((c) => {
          if (c && c.key === "original") {
            out.push({ name: c.name || "Original", hex: c.hex || "#d4af37", filter: "none" });
          } else if (c && c.key && COLOR_PRESET_MAP[c.key]) {
            out.push(COLOR_PRESET_MAP[c.key]);
          } else if (c && c.name && c.hex) {
            out.push({ name: c.name, hex: c.hex, filter: c.filter || "none" });
          }
        });
        return out.length ? out : [{ name: "Original", hex: "#d4af37", filter: "none" }];
      }

      const safeUploads = Array.isArray(allUploads) ? allUploads : [];
      const uploadedShirts = safeUploads
        .filter((item) => String(item.category || "").toLowerCase().trim() !== "pants")
        .map((item) => ({
          src: item.url,
          caption: item.caption || "New Shirt — V BRO'S Men's Wear",
          shortName: getShortName(item.caption || "New Shirt"),
          isNew: true,
          baseFilter: "none",
          colors: resolveUploadColors(item.colors)
        }));

      const uploadedPants = safeUploads
        .filter((item) => String(item.category || "").toLowerCase().trim() === "pants")
        .map((item) => ({
          src: item.url,
          caption: item.caption || "New Pant — V BRO'S Men's Wear",
          shortName: getShortName(item.caption || "New Pant"),
          isNew: true,
          baseFilter: "none",
          colors: resolveUploadColors(item.colors)
        }));

      const combinedShirts = uploadedShirts.concat(visibleDefaultShirts);
      const combinedPants = uploadedPants.concat(visibleDefaultPants);

      if (combinedShirts.length > 0) shirtSlides = combinedShirts;
      if (combinedPants.length > 0) pantSlides = combinedPants;

      if (tabPantsBtn) {
        tabPantsBtn.textContent = uploadedPants.length > 0 ? "PANTS · NEW" : "PANTS";
      }
      if (tabShirtsBtn) {
        tabShirtsBtn.textContent = uploadedShirts.length > 0 ? "SHIRTS · NEW" : "SHIRTS";
      }

      if (safeUploads.length > 0 || hiddenSet.size > 0) {
        if (safeUploads.length > 0 && !userManuallySwitchedTab) {
          const newestCat =
            String(safeUploads[0].category || "").toLowerCase().trim() === "pants"
              ? "pants"
              : "shirts";
          switchOrbitMode(newestCat);
        } else {
          activeSlides = activeMode === "pants" ? pantSlides : shirtSlides;
          activeIndex = 0;
          buildOrbitDOM();
        }
        startOrbit();
      }
    }

    // If the owner JUST uploaded a new shirt/pant in /admin on this device, show it FIRST instantly!
    let forceFreshApi = false;
    try {
      const freshUntil = Number(localStorage.getItem("vbros_force_fresh_until") || "0");
      if (Date.now() < freshUntil) forceFreshApi = true;
      const recentRaw = localStorage.getItem("vbros_recent_upload");
      if (recentRaw) {
        const recent = JSON.parse(recentRaw);
        if (recent && recent.url && Date.now() - (recent.savedAt || 0) < 180000) {
          hydrateUploadedLooks([recent], []);
        } else {
          localStorage.removeItem("vbros_recent_upload");
        }
      }
    } catch (_) {}

    // Silently load newly uploaded shirts & pants + any hidden defaults from Cloudinary (/api/looks)
    const apiEndpoint = forceFreshApi ? "/api/looks?fresh=1&_t=" + Date.now() : "/api/looks";
    fetch(apiEndpoint, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) {
          throw new Error("no-api");
        }
        hydrateUploadedLooks(data.looks || [], data.hiddenDefaults || []);

        if (data.functionTheme && typeof applyFunctionTheme === "function") {
          try {
            localStorage.setItem("vbros_function_theme", JSON.stringify(data.functionTheme));
          } catch (_) {}
          applyFunctionTheme(data.functionTheme);
          applyDisplaySettings(data.functionTheme);
        }
      })
      .catch(() => {
        // Localhost preview fallback: read local admin uploads saved in localStorage
        try {
          const localUploads = JSON.parse(localStorage.getItem("vbros_local_uploads") || "[]");
          if (Array.isArray(localUploads) && localUploads.length > 0) {
            hydrateUploadedLooks(localUploads, []);
          }
        } catch (_) {}
      });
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

    const waGroupSub = document.getElementById("waGroupSub");
    if (waGroupSub && brand.waGroupSub) {
      waGroupSub.textContent = brand.waGroupSub;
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
        base: "Great shopping experience at V BRO'S Men's Wear!",
        withChips: "Great shopping experience at V BRO'S Men's Wear — loved {chips}!"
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

    // Allow impatient/repeat visitors to tap anywhere on the curtain to skip straight to Home
    curtain.addEventListener(
      "click",
      () => {
        curtain.classList.add("is-hidden");
        document.body.classList.add("intro-done");
        setTimeout(() => {
          if (curtain.parentNode) curtain.remove();
        }, 450);
      },
      { once: true }
    );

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
            // 2. Hold briefly so V BRO'S + Function Message shine, then glide smoothly to top-center
            const introBanner = document.getElementById("introFunctionBanner");
            const holdMs = introBanner && !introBanner.hidden ? 1500 : 850;
            setTimeout(() => {
              if (!document.body.contains(curtain) || curtain.classList.contains("is-hidden")) return;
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
                document.body.classList.add("intro-done");
                setTimeout(() => {
                  if (curtain.parentNode) curtain.remove();
                }, 480);
              }, 1180);
            }, holdMs);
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
  // 5D. EDITABLE FUNCTION LOGO & FUNCTION MESSAGE ENGINE
  //     Supports /admin live editing (presets + custom uploaded logo + custom message),
  //     URL preview (?festival=christmas|diwali|pongal|ramzan|newyear|onam|independence|anniversary),
  //     and automatic calendar fallback.
  // =========================================================================
  const FUNCTION_PRESETS = {
    christmas: {
      label: "🎄 MERRY CHRISTMAS · FESTIVE EDITION",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918815/vbros/logos/logo-christmas.jpg"
    },
    newyear: {
      label: "✨ HAPPY NEW YEAR · NEW ARRIVALS",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918828/vbros/logos/logo-newyear.jpg"
    },
    pongal: {
      label: "🌾 HAPPY PONGAL · FESTIVE WEAR",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796920298/vbros/logos/logo-pongal.jpg"
    },
    ramzan: {
      label: "🌙 EID MUBARAK · FESTIVE COLLECTION",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918841/vbros/logos/logo-ramzan.jpg"
    },
    diwali: {
      label: "🪔 HAPPY DIWALI · FESTIVE EDITION",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918819/vbros/logos/logo-diwali.jpg"
    },
    onam: {
      label: "🌸 HAPPY ONAM · FESTIVE COLLECTION",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918833/vbros/logos/logo-onam.jpg"
    },
    independence: {
      label: "🇮🇳 PROUDLY INDIAN · FESTIVE SPECIAL",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918823/vbros/logos/logo-independence.jpg"
    },
    anniversary: {
      label: "👑 SPECIAL CELEBRATION · GRAND OFFER IN STORE",
      imgSrc: "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto,w_360,c_limit/v1796918810/vbros/logos/logo-anniversary.png"
    }
  };

  function detectFestivalByDate(now) {
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const y = now.getFullYear();
    const mmdd = m * 100 + d;

    if (mmdd >= 1220 && mmdd <= 1226) return "christmas";
    if (mmdd >= 1230 || mmdd <= 102) return "newyear";
    if (mmdd >= 113 && mmdd <= 117) return "pongal";
    if (mmdd === 815 || mmdd === 126) return "independence";

    const lunarWindows = {
      2026: [
        { id: "ramzan", start: 318, end: 322 },
        { id: "ramzan", start: 525, end: 529 },
        { id: "onam", start: 824, end: 829 },
        { id: "diwali", start: 1105, end: 1110 }
      ],
      2027: [
        { id: "ramzan", start: 307, end: 311 },
        { id: "ramzan", start: 514, end: 518 },
        { id: "onam", start: 910, end: 915 },
        { id: "diwali", start: 1026, end: 1031 }
      ],
      2028: [
        { id: "ramzan", start: 224, end: 228 },
        { id: "ramzan", start: 503, end: 507 },
        { id: "diwali", start: 1014, end: 1019 }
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

  function applyFunctionTheme(savedConfig) {
    const badgeEl = document.getElementById("heroMascotBadge");
    const hatSlot = document.getElementById("festivalHatSlot");
    const bannerEl = document.getElementById("festivalBanner");
    const introRingEl = document.getElementById("introMascotRing");
    const introHatSlot = document.getElementById("introFestivalHatSlot");
    const introBannerEl = document.getElementById("introFunctionBanner");
    const topRibbonEl = document.getElementById("festivalTopRibbon");
    const topRibbonTextEl = document.getElementById("festivalTopRibbonText");
    const topRibbonCloseBtn = document.getElementById("festivalTopRibbonClose");
    if (!hatSlot) return;

    if (topRibbonCloseBtn && !topRibbonCloseBtn.dataset.wired) {
      topRibbonCloseBtn.dataset.wired = "1";
      topRibbonCloseBtn.addEventListener("click", () => {
        if (topRibbonEl) {
          topRibbonEl.classList.remove("is-ready");
          setTimeout(() => {
            topRibbonEl.hidden = true;
          }, 350);
        }
      });
    }

    // Reset prior custom logo / hat / festival attributes on BOTH Opening Logo & Main Header Logo
    document.body.removeAttribute("data-festival");
    hatSlot.innerHTML = "";
    if (introHatSlot) introHatSlot.innerHTML = "";
    // Keep inline hero banner hidden so Fitting Room alignment NEVER shifts
    if (bannerEl) {
      bannerEl.hidden = true;
      bannerEl.textContent = "";
    }
    if (introBannerEl) {
      introBannerEl.hidden = true;
      introBannerEl.textContent = "";
    }
    if (topRibbonEl && topRibbonTextEl) {
      topRibbonEl.classList.remove("is-ready");
      topRibbonEl.hidden = true;
      topRibbonTextEl.textContent = "";
    }
    [badgeEl, introRingEl].forEach((ring) => {
      if (!ring) return;
      ring.classList.remove("has-custom-logo", "is-full-emblem");
      const oldImg = ring.querySelector(".custom-function-logo");
      if (oldImg) oldImg.remove();
    });

    const params = new URLSearchParams(window.location.search);
    const forcedUrl = (params.get("festival") || "").toLowerCase().trim();

    let themeId = "auto";
    let customMessage = "";
    let customLogoUrl = "";

    if (forcedUrl && FUNCTION_PRESETS[forcedUrl]) {
      themeId = forcedUrl;
    } else if (savedConfig && typeof savedConfig === "object") {
      themeId = savedConfig.themeId || "auto";
      customMessage = String(savedConfig.message || "").trim();
      customLogoUrl = String(savedConfig.customLogoUrl || "").trim();
    }

    function showIntroAndRibbonMessage(msgText) {
      if (!msgText) return;
      if (introBannerEl) {
        introBannerEl.textContent = msgText;
        introBannerEl.hidden = false;
      }
      if (topRibbonEl && topRibbonTextEl) {
        topRibbonTextEl.textContent = msgText;
        topRibbonEl.hidden = false;
        requestAnimationFrame(() => topRibbonEl.classList.add("is-ready"));
        if (!document.getElementById("introCurtain")) {
          document.body.classList.add("intro-done");
        }
      }
    }

    if (themeId === "none") {
      showIntroAndRibbonMessage(customMessage);
      return;
    }

    if (themeId === "custom") {
      document.body.setAttribute("data-festival", "anniversary");
      if (customLogoUrl) {
        [badgeEl, introRingEl].forEach((ring) => {
          if (!ring) return;
          const img = document.createElement("img");
          img.className = "custom-function-logo";
          img.src = customLogoUrl;
          img.alt = "V BRO'S Special Function Logo";
          ring.classList.add("has-custom-logo");
          ring.appendChild(img);
        });
      }
      showIntroAndRibbonMessage(customMessage);
      return;
    }

    const resolvedId = themeId === "auto" ? detectFestivalByDate(new Date()) : themeId;
    if (!resolvedId || !FUNCTION_PRESETS[resolvedId]) {
      showIntroAndRibbonMessage(customMessage);
      return;
    }

    const preset = FUNCTION_PRESETS[resolvedId];
    document.body.setAttribute("data-festival", resolvedId);

    // Apply exact same Function Logo design to BOTH Opening Intro Logo AND Top Header Logo!
    if (preset.imgSrc) {
      [badgeEl, introRingEl].forEach((ring) => {
        if (!ring) return;
        const img = document.createElement("img");
        img.className = "custom-function-logo";
        img.src = preset.imgSrc;
        img.alt = "V BRO'S " + resolvedId + " Logo";
        img.setAttribute("data-emblem", resolvedId);
        ring.classList.add("has-custom-logo", "is-full-emblem");
        ring.appendChild(img);
      });
    } else if (preset.svg) {
      hatSlot.innerHTML = preset.svg;
      if (introHatSlot) introHatSlot.innerHTML = preset.svg;
    }

    // Show Function Message during opening logo reveal AND in slim floating top offer ribbon (0px layout shift)
    showIntroAndRibbonMessage(customMessage || preset.label);
  }

  // =========================================================================
  // 5E. FESTIVAL BACKGROUND EFFECTS DURING THE OPENING LOGO REVEAL
  //     diwali: light crackers + diyas | newyear: fireworks + gifts
  //     christmas: snow + gifts | pongal: sugarcane + rice stalks
  //     ramzan: crescent moon + lanterns + stars | onam: flower petals
  //     independence: tricolor trails + confetti | anniversary: gold confetti
  // =========================================================================
  function initFestivalFx() {
    const curtain = document.getElementById("introCurtain");
    const canvas = document.getElementById("festivalFxCanvas");
    if (!curtain || !canvas || !canvas.getContext) return;

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    const EMOJI_FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
    const TAU = Math.PI * 2;
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    let W = 0;
    let H = 0;
    let isSmall = false;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      isSmall = W < 640;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Pre-render emoji to small sprites (much faster than fillText every frame)
    const spriteCache = {};
    function emojiSprite(ch, size) {
      const key = ch + "|" + size;
      if (spriteCache[key]) return spriteCache[key];
      const s = Math.ceil(size * 1.4);
      const c = document.createElement("canvas");
      c.width = s * 2;
      c.height = s * 2;
      const cx = c.getContext("2d");
      cx.font = size * 2 + "px " + EMOJI_FONT;
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillText(ch, s, s + size * 0.12);
      spriteCache[key] = { c: c, s: s };
      return spriteCache[key];
    }

    // ---------- particle factories ----------
    function base(extra) {
      const p = {
        x: rand(0, W),
        y: -40,
        vx: rand(-12, 12),
        vy: rand(55, 115),
        rot: rand(0, TAU),
        vr: rand(-1.4, 1.4),
        sway: rand(10, 32),
        p: rand(0, TAU)
      };
      for (const k in extra) p[k] = extra[k];
      return p;
    }
    const mkEmoji = (chars, min, max, slow) =>
      base({
        kind: "emoji",
        ch: pick(chars),
        size: Math.round(rand(min, max) * (isSmall ? 0.8 : 1)),
        vy: slow ? rand(28, 55) : rand(60, 110),
        vr: rand(-0.8, 0.8)
      });
    const mkConfetti = (colors) =>
      base({ kind: "confetti", color: pick(colors), w: rand(5, 9), h: rand(9, 15), vy: rand(70, 140) });
    const mkSnow = () =>
      base({ kind: "snow", r: rand(1.2, 3.4), vy: rand(30, 70), sway: rand(8, 22) });
    const mkPetal = (colors) =>
      base({ kind: "petal", color: pick(colors), size: rand(5, 10), vy: rand(45, 90) });
    const mkEmber = () =>
      base({
        kind: "ember",
        y: H + 10,
        vy: -rand(35, 80),
        r: rand(1, 2.6),
        sway: rand(6, 18),
        color: pick(["#ffd166", "#ffb703", "#fff3b0", "#ff9f1c"])
      });

    const SCENES = {
      diwali: {
        rate: 12,
        fireworks: 1150,
        colors: ["#ffd166", "#ff9f1c", "#ff6b6b", "#fff3b0", "#f77f00", "#ff5d8f"],
        make: () => (Math.random() < 0.15 ? mkEmoji(["✨"], 14, 20) : mkEmber())
      },
      newyear: {
        rate: 9,
        fireworks: 1250,
        colors: ["#ffd166", "#7dd3fc", "#c084fc", "#f472b6", "#fde68a", "#86efac"],
        make: () =>
          Math.random() < 0.4
            ? mkEmoji(["🎁", "🎁", "🎉", "🥳", "🎊"], 24, 38)
            : mkConfetti(["#facc15", "#fde68a", "#f472b6", "#7dd3fc", "#ffffff"])
      },
      christmas: {
        rate: 16,
        make: () =>
          Math.random() < 0.26 ? mkEmoji(["🎁", "🎁", "🎁", "🎄", "⭐", "🔔"], 24, 38) : mkSnow()
      },
      pongal: {
        rate: 5,
        make: () => mkEmoji(["🌾", "🌾", "🌼", "🍚"], 20, 30, true)
      },
      ramzan: {
        rate: 2.5,
        make: () => mkEmoji(["✨", "⭐", "🌙"], 12, 20, true)
      },
      onam: {
        rate: 14,
        make: () =>
          Math.random() < 0.2
            ? mkEmoji(["🌼", "🌸", "🌺"], 18, 28, true)
            : mkPetal(["#ff9f1c", "#ffd23f", "#ffffff", "#ff5d8f", "#f77f00"])
      },
      independence: {
        rate: 16,
        make: () => mkConfetti(["#ff9933", "#ff9933", "#ffffff", "#138808", "#138808", "#1d4ed8"])
      },
      anniversary: {
        rate: 13,
        make: () =>
          Math.random() < 0.22
            ? mkEmoji(["✨", "🎉", "🎊"], 18, 28)
            : mkConfetti(["#d4af37", "#f2d488", "#fff3c4", "#b8860b"])
      }
    };

    // ---------- scene state ----------
    let particles = [];
    let rockets = [];
    let sparks = [];
    let stars = [];
    let lanterns = [];
    let canes = [];
    let diyas = [];
    let scene = null;
    let currentId;
    let sceneStart = 0;
    let fallAcc = 0;
    let rocketTimer = 0;
    let fadeStart = 0;
    let lastT = 0;
    let A = 1; // master alpha (fades out while logo docks)

    function setupScene(id, now) {
      scene = SCENES[id] ? id : null;
      sceneStart = now;
      particles = [];
      rockets = [];
      sparks = [];
      stars = [];
      lanterns = [];
      canes = [];
      diyas = [];
      fallAcc = 0;
      rocketTimer = 200;

      if (scene === "ramzan") {
        for (let i = 0; i < (isSmall ? 40 : 80); i++) {
          stars.push({ x: rand(0, W), y: rand(0, H * 0.8), r: rand(0.6, 1.8), p: rand(0, TAU), s: rand(1.5, 3.5) });
        }
        const n = isSmall ? 3 : 5;
        for (let i = 0; i < n; i++) {
          lanterns.push({
            x: (W * (i + 0.5)) / n + rand(-18, 18),
            len: rand(H * 0.06, H * 0.2),
            size: rand(0.85, 1.15) * (isSmall ? 0.8 : 1.1),
            p: rand(0, TAU)
          });
        }
      }
      if (scene === "pongal") {
        const h = H * (isSmall ? 0.4 : 0.55);
        canes = [
          { x: W * 0.035, lean: 0.12, h: h, d: 0 },
          { x: W * 0.085, lean: 0.03, h: h * 0.82, d: 0.15 },
          { x: W * 0.965, lean: -0.12, h: h, d: 0.05 },
          { x: W * 0.915, lean: -0.03, h: h * 0.82, d: 0.2 }
        ];
      }
      if (scene === "diwali") {
        const n = isSmall ? 5 : 9;
        for (let i = 0; i < n; i++) diyas.push({ x: (W * (i + 0.5)) / n, p: rand(0, TAU) });
      }
    }

    // ---------- static / backdrop drawings ----------
    function drawCrescent() {
      const r = isSmall ? 24 : 38;
      const x = W * 0.84;
      const y = H * 0.14;
      ctx.save();
      ctx.globalAlpha = A;
      ctx.shadowColor = "rgba(255, 215, 120, 0.85)";
      ctx.shadowBlur = 26;
      ctx.fillStyle = "#f6d77a";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x + r * 0.42, y - r * 0.2, r * 0.86, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    function drawStars(t) {
      ctx.save();
      ctx.fillStyle = "#fff6d6";
      stars.forEach((s) => {
        ctx.globalAlpha = A * (0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.s + s.p)));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TAU);
        ctx.fill();
      });
      ctx.restore();
    }

    function drawLantern(l, t) {
      ctx.save();
      ctx.globalAlpha = A;
      ctx.translate(l.x, 0);
      ctx.rotate(Math.sin(t * 1.3 + l.p) * 0.1);
      ctx.strokeStyle = "rgba(242, 212, 136, 0.7)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, l.len);
      ctx.stroke();
      ctx.translate(0, l.len);
      ctx.scale(l.size, l.size);

      const flicker = 0.5 + 0.08 * Math.sin(t * 9 + l.p);
      const g = ctx.createRadialGradient(0, 26, 2, 0, 26, 48);
      g.addColorStop(0, "rgba(255, 200, 90, " + flicker + ")");
      g.addColorStop(1, "rgba(255, 200, 90, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 26, 48, 0, TAU);
      ctx.fill();

      ctx.fillStyle = "#d4af37";
      ctx.beginPath();
      ctx.moveTo(-5, 0);
      ctx.lineTo(5, 0);
      ctx.lineTo(13, 9);
      ctx.lineTo(-13, 9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(255, 196, 92, 0.92)";
      ctx.fillRect(-11, 9, 22, 32);
      ctx.strokeStyle = "#a07a1c";
      ctx.lineWidth = 2;
      ctx.strokeRect(-11, 9, 22, 32);
      ctx.beginPath();
      ctx.moveTo(-4, 9);
      ctx.lineTo(-4, 41);
      ctx.moveTo(4, 9);
      ctx.lineTo(4, 41);
      ctx.stroke();

      ctx.fillStyle = "#d4af37";
      ctx.beginPath();
      ctx.moveTo(-13, 41);
      ctx.lineTo(13, 41);
      ctx.lineTo(6, 49);
      ctx.lineTo(-6, 49);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 49);
      ctx.lineTo(0, 57);
      ctx.stroke();
      ctx.restore();
    }

    function drawCane(c, t) {
      const grow = Math.min(1, Math.max(0, (t - c.d) / 1.3));
      if (grow <= 0) return;
      const e = 1 - Math.pow(1 - grow, 3);
      const h = c.h * e;
      const w = isSmall ? 10 : 14;
      ctx.save();
      ctx.globalAlpha = A;
      ctx.translate(c.x, H + 4);
      ctx.rotate(c.lean + Math.sin(t * 1.1 + c.x) * 0.015);

      const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
      g.addColorStop(0, "#3b0f2e");
      g.addColorStop(0.5, "#9a4a7e");
      g.addColorStop(1, "#3b0f2e");
      ctx.fillStyle = g;
      ctx.fillRect(-w / 2, -h, w, h);

      ctx.fillStyle = "rgba(217, 180, 90, 0.85)";
      for (let y = 36; y < h; y += 38) ctx.fillRect(-w / 2 - 1, -y, w + 2, 3);

      const L = (isSmall ? 50 : 72) * e;
      for (let k = 0; k < 5; k++) {
        ctx.save();
        ctx.translate(0, -h);
        ctx.rotate(-Math.PI / 2 + (-1.1 + k * 0.55) + Math.sin(t * 1.6 + k) * 0.08);
        ctx.fillStyle = k % 2 ? "#3f9d3a" : "#2f7d2c";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(L * 0.5, -10, L, 6);
        ctx.quadraticCurveTo(L * 0.5, 3, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    function drawDiyas(t) {
      const size = isSmall ? 20 : 28;
      diyas.forEach((d) => {
        const y = H - size * 0.9;
        const glowA = 0.32 + 0.14 * Math.sin(t * 7 + d.p);
        ctx.save();
        ctx.globalAlpha = A;
        const g = ctx.createRadialGradient(d.x, y - 6, 2, d.x, y - 6, size * 1.6);
        g.addColorStop(0, "rgba(255, 190, 70, " + glowA + ")");
        g.addColorStop(1, "rgba(255, 190, 70, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, y - 6, size * 1.6, 0, TAU);
        ctx.fill();
        const sp = emojiSprite("🪔", size);
        ctx.drawImage(sp.c, d.x - sp.s / 2, y - sp.s / 2, sp.s, sp.s);
        ctx.restore();
      });
    }

    function drawTricolorTrails(t) {
      const prog = Math.min(1, t / 2.2);
      const cols = ["#ff9933", "#ffffff", "#138808"];
      const gap = isSmall ? 6 : 9;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineWidth = isSmall ? 4 : 6;
      cols.forEach((col, i) => {
        const o = i * gap;
        const p0 = { x: -20, y: H * 0.72 + o };
        const p1 = { x: W * 0.45, y: H * 0.02 + o };
        const p2 = { x: W + 20, y: H * 0.32 + o };
        ctx.strokeStyle = col;
        ctx.globalAlpha = A * 0.38;
        ctx.beginPath();
        const steps = 48;
        for (let s = 0; s <= steps * prog; s++) {
          const u = s / steps;
          const x = (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x;
          const y = (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      ctx.restore();
    }

    // ---------- fireworks ----------
    function launchRocket(colors) {
      rockets.push({
        x: rand(W * 0.1, W * 0.9),
        y: H + 10,
        vy: -rand(H * 0.9, H * 1.2),
        ty: rand(H * 0.1, H * 0.4),
        color: pick(colors)
      });
    }
    function explode(r, colors) {
      const n = isSmall ? 32 : 54;
      const c2 = pick(colors);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + rand(-0.05, 0.05);
        const sp = rand(70, 185) * (isSmall ? 0.8 : 1);
        sparks.push({
          x: r.x,
          y: r.y,
          px: r.x,
          py: r.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: rand(0.55, 0.9),
          color: Math.random() < 0.5 ? r.color : c2
        });
      }
    }

    // ---------- moving particles ----------
    function drawParticle(p) {
      ctx.save();
      if (p.kind === "emoji") {
        const sp = emojiSprite(p.ch, p.size);
        ctx.globalAlpha = A * 0.95;
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.sin(p.p) * 0.35);
        ctx.drawImage(sp.c, -sp.s / 2, -sp.s / 2, sp.s, sp.s);
      } else if (p.kind === "confetti") {
        ctx.globalAlpha = A * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.p * 2.2));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.kind === "snow") {
        ctx.globalAlpha = A * 0.85;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      } else if (p.kind === "petal") {
        ctx.globalAlpha = A * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, TAU);
        ctx.fill();
      } else if (p.kind === "ember") {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = A * Math.max(0, Math.min(1, p.y / H + 0.2));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.4, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    function frame(now) {
      if (!document.body.contains(canvas)) {
        window.removeEventListener("resize", resize);
        return;
      }
      const dt = Math.min(0.05, (now - lastT) / 1000 || 0.016);
      lastT = now;

      const fid = document.body.getAttribute("data-festival");
      if (fid !== currentId) {
        currentId = fid;
        setupScene(fid, now);
      }
      ctx.clearRect(0, 0, W, H);
      if (!scene) {
        requestAnimationFrame(frame);
        return;
      }

      const t = (now - sceneStart) / 1000;
      const cfg = SCENES[scene];
      if (curtain.classList.contains("is-docking") || curtain.classList.contains("is-hidden")) {
        if (!fadeStart) fadeStart = now;
        A = Math.max(0, 1 - (now - fadeStart) / 1000);
      } else {
        A = 1;
      }

      // Backdrop decorations
      if (scene === "ramzan") {
        drawCrescent();
        drawStars(t);
        lanterns.forEach((l) => drawLantern(l, t));
      } else if (scene === "pongal") {
        canes.forEach((c) => drawCane(c, t));
      } else if (scene === "independence") {
        drawTricolorTrails(t);
      } else if (scene === "diwali") {
        drawDiyas(t);
      }

      // Spawn new items (stop spawning once the logo starts docking)
      if (!fadeStart) {
        const max = isSmall ? 60 : 110;
        const rate = cfg.rate * (isSmall ? 0.7 : 1) * (reduceMotion ? 0.35 : 1);
        fallAcc += rate * dt;
        while (fallAcc >= 1) {
          if (particles.length < max) particles.push(cfg.make());
          fallAcc -= 1;
        }
        if (cfg.fireworks && !reduceMotion) {
          rocketTimer -= dt * 1000;
          if (rocketTimer <= 0) {
            launchRocket(cfg.colors);
            rocketTimer = cfg.fireworks * rand(0.7, 1.3);
          }
        }
      }

      // Falling / rising items
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.p += dt * 1.6;
        p.x += (p.vx + Math.sin(p.p) * p.sway) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > H + 60 || p.y < -60) {
          particles.splice(i, 1);
          continue;
        }
        drawParticle(p);
      }

      // Rockets
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * dt;
        ctx.globalAlpha = A;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 18);
        ctx.stroke();
        if (r.y <= r.ty) {
          explode(r, cfg.colors || [r.color]);
          rockets.splice(i, 1);
        }
      }
      // Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 90 * dt;
        s.vx *= 0.985;
        s.vy *= 0.985;
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = A * s.life;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.restore();

      requestAnimationFrame(frame);
    }

    let started = false;
    function start() {
      if (started) return;
      started = true;
      currentId = undefined;
      lastT = performance.now();
      requestAnimationFrame(frame);
    }

    // Begin exactly when the logo appears
    if (curtain.classList.contains("is-unveiled")) {
      start();
    } else if (window.MutationObserver) {
      const mo = new MutationObserver(() => {
        if (curtain.classList.contains("is-unveiled")) {
          mo.disconnect();
          start();
        }
      });
      mo.observe(curtain, { attributes: true, attributeFilter: ["class"] });
    } else {
      start();
    }
  }

  function initFestivalTheme() {
    let cachedTheme = null;
    try {
      const raw = localStorage.getItem("vbros_function_theme");
      if (raw) cachedTheme = JSON.parse(raw);
    } catch (_) {}
    applyFunctionTheme(cachedTheme);
    if (typeof applyDisplaySettings === "function") applyDisplaySettings(cachedTheme);
  }

  initFestivalTheme();
  initIntroCurtain();
  initFestivalFx();
  hydrateLinks();
  wireInteractions();
  initHomeAutoScroll();
  // Defer water-ripple canvas allocation until first interaction or after initial paint settles
  let rippleBooted = false;
  const bootRippleOnce = () => {
    if (rippleBooted) return;
    rippleBooted = true;
    initWaterRippleEffect();
  };
  window.addEventListener("pointerdown", bootRippleOnce, { once: true, passive: true });
  setTimeout(bootRippleOnce, 2200);
})();
