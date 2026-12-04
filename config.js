/**
 * V BRO'S — Multi-Branch QR Landing Page Configuration
 * Supports 2 locations from ONE website using URL query parameters:
 *   - Branch 1 (Default): ?branch=bhathubasti
 *   - Branch 2:           ?branch=junglighat
 */
(function () {
  "use strict";

  const SHARED_CHIPS = [
    { id: "kids", label: "Kids collection", phrase: "the kids' collection" },
    { id: "men", label: "Men’s wear", phrase: "the men's wear" },
    { id: "family", label: "Family collection", phrase: "the family collection" },
    { id: "arrivals", label: "New arrivals", phrase: "the new arrivals" },
    { id: "staff", label: "Friendly staff", phrase: "the friendly staff" },
    { id: "prices", label: "Fair prices", phrase: "the fair prices" },
    { id: "quality", label: "Quality clothes", phrase: "the quality of clothes" },
    { id: "sizes", label: "Right sizes", phrase: "finding the right sizes" }
  ];

  function buildTemplates(storeLabel, areaLabel, landmarkLabel) {
    return [
      {
        base: "Happy customer of " + storeLabel + ". Shopping was quick and easy. Worth a visit.",
        withChips: "Happy customer of " + storeLabel + ". Impressed with {chips}. Worth a visit."
      },
      {
        base: "Great shopping experience at " + storeLabel + " in " + areaLabel + ". Will definitely come back!",
        withChips: "Great shopping experience at " + storeLabel + " in " + areaLabel + " — loved {chips}. Will definitely come back!"
      },
      {
        base: "One of the best clothing stores in " + areaLabel + " for the whole family. Highly recommended!",
        withChips: "One of the best clothing stores in " + areaLabel + "! Really liked {chips}. Highly recommended!"
      },
      {
        base: "Visited " + storeLabel + " today and had a wonderful experience. Great variety under one roof.",
        withChips: "Visited " + storeLabel + " today and had a wonderful experience — especially {chips}."
      },
      {
        base: "My go-to store in " + areaLabel + " for men, kids, and family clothing. Always a pleasant visit.",
        withChips: "My go-to store in " + areaLabel + "! Always appreciate {chips} at " + storeLabel + "."
      },
      {
        base: "Clean showroom, great collection, and smooth shopping experience at " + storeLabel + ".",
        withChips: "Clean showroom and smooth shopping experience at " + storeLabel + ". Standouts were {chips}."
      },
      {
        base: "Stopped by " + storeLabel + " at " + landmarkLabel + " — really happy with my purchase!",
        withChips: "Stopped by " + storeLabel + " at " + landmarkLabel + " — really happy with {chips}!"
      },
      {
        base: "Awesome all-in-one clothing store in " + areaLabel + ". Found everything we needed easily.",
        withChips: "Awesome all-in-one clothing store in " + areaLabel + "! Loved {chips}."
      },
      {
        base: "Five stars to " + storeLabel + "! Great styles and comfortable fits for every generation.",
        withChips: "Five stars to " + storeLabel + "! Impressed by {chips} — great styles for every generation."
      },
      {
        base: "Always a great experience shopping at " + storeLabel + ". Definitely recommend visiting.",
        withChips: "Always a great experience shopping at " + storeLabel + " — big thumbs up for {chips}!"
      }
    ];
  }

  function buildCollections(storeLabel) {
    return {
      men: {
        title: "MEN",
        subtitle: "Explore Men's Wear",
        badge: "Signature Collection",
        description:
          "Refined silhouettes crafted for everyday confidence — from tailored luxury shirts and streetwear crews to versatile utility cargos and smart-casual essentials.",
        highlights: [
          "Tailored Cotton & Linen Shirts",
          "Oversized Graphic Tees & Polos",
          "Structured Cargo & Chino Trousers",
          "Festive & Evening Smart Casuals"
        ],
        sizes: "S • M • L • XL • XXL",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Men's Wear sizes, stock & prices."
      },
      kids: {
        title: "KIDS",
        subtitle: "Explore Kids Wear",
        badge: "Playful Luxury",
        description:
          "Ultra-soft, breathable fabrics designed for unstoppable energy and effortless style — keeping young trendsetters comfortable from playtime to celebrations.",
        highlights: [
          "Soft Combed-Cotton Emblem Polos",
          "Play-Ready Denim & Cargo Sets",
          "Mini Festive & Party Ensembles",
          "Skin-Friendly Everyday Essentials"
        ],
        sizes: "2Y – 14Y",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Kids Wear sizes, stock & prices."
      },
      family: {
        title: "FAMILY",
        subtitle: "Style Together",
        badge: "Coordinated Sets",
        description:
          "Timeless matching palettes and coordinated outfits tailored for every generation — perfect for vacations, celebrations, and unforgettable family portraits.",
        highlights: [
          "Matching Champagne & Earth-Tone Sets",
          "Festive & Occasion Family Combos",
          "Resort & Holiday Matching Tees",
          "Custom Size Pairing In-Store"
        ],
        sizes: "All Men, Women & Kids Sizes",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Family Wear sizes, stock & prices."
      }
    };
  }

  const BRANCHES = {
    bhathubasti: {
      id: "bhathubasti",
      pageTitle: "V BRO’S Bhathu Basti — Wear Your Confidence | Men • Kids • Family",
      brand: {
        name: "V BRO'S",
        storeName: "V BRO'S — BHATHU BASTI",
        tagline: "WEAR YOUR CONFIDENCE.",
        instagramHandle: "@v_bro_s_bathu_basti_bambooflat",
        shortAddress: "ATR Main Road, Bhathu Basti · Port Blair – 744105",
        callSub: "+91 89009 41410 · Bhathu Basti, Port Blair",
        justdialSub: "V Bro’s · Bhathu Basti, Port Blair",
        footerCopy: "© 2026 V BRO’S · BHATHU BASTI, PORT BLAIR (744105)"
      },
      contact: {
        whatsappNumber: "918900941410",
        phoneDisplay: "+91 89009 41410",
        phoneHref: "tel:+918900941410"
      },
      links: {
        whatsapp:
          "https://wa.me/918900941410?text=Hi%20V%20BRO%27S%20Bhathu%20Basti%2C%20I%20found%20you%20via%20your%20QR%20page.%20",
        waCatalogue: "https://wa.me/c/918900941410",
        website: "https://vbros.in",
        facebook: "",
        instagram: "https://www.instagram.com/v_bro_s_bathu_basti_bambooflat/",
        justdial:
          "https://www.justdial.com/Port-Blair/V-Bros-Opposite-Port-Blair-Bhathu-Basti/9999P3192-3192-200205222428-N3H6_BZDET",
        googleReviews:
          "https://www.google.com/maps/search/?api=1&query=V+Bros+Bhathu+Basti+Port+Blair+744105",
        showroomMaps:
          "https://www.google.com/maps/search/?api=1&query=V+Bros+Bhathu+Basti+Port+Blair+744105"
      },
      showroom: {
        title: "V BRO'S — Bhathu Basti",
        address:
          "V BRO'S, ATR Main Road, Bhathu Basti, Port Blair (Sri Vijaya Puram), Andaman & Nicobar Islands – 744105",
        hours: "Open Daily: 8:30 AM – 9:30 PM",
        phone: "+91 89009 41410",
        phoneHref: "tel:+918900941410",
        note: "Men, Kids & Family Clothing Store on ATR Main Road, Bhathu Basti, Port Blair."
      },
      reviewHelper: {
        chips: SHARED_CHIPS,
        templates: buildTemplates("V BRO'S Bhathu Basti", "Bhathu Basti, Port Blair", "ATR Main Road, Bhathu Basti")
      },
      collections: buildCollections("V BRO'S Bhathu Basti")
    },

    bambooflat: {
      id: "bambooflat",
      pageTitle: "V BRO’S Bambooflat — Wear Your Confidence | Men • Kids • Family",
      brand: {
        name: "V BRO'S",
        storeName: "V BRO'S MENS WEAR — BAMBOOFLAT",
        tagline: "WEAR YOUR CONFIDENCE.",
        instagramHandle: "@v_bro_s_bathu_basti_bambooflat",
        shortAddress: "Near APWD Site Office, Bambooflat · Andaman – 744107",
        callSub: "+91 89009 41410 · Bambooflat, Andaman",
        justdialSub: "V BRO’S · Bambooflat",
        footerCopy: "© 2026 V BRO’S MENS WEAR · BAMBOOFLAT, ANDAMAN (744107)"
      },
      contact: {
        whatsappNumber: "918900941410",
        phoneDisplay: "+91 89009 41410",
        phoneHref: "tel:+918900941410"
      },
      links: {
        whatsapp:
          "https://wa.me/918900941410?text=Hi%20V%20BRO%27S%20Bambooflat%2C%20I%20found%20you%20via%20your%20QR%20page.%20",
        waCatalogue: "https://wa.me/c/918900941410",
        website: "https://vbros.in",
        facebook: "",
        instagram: "https://www.instagram.com/v_bro_s_bathu_basti_bambooflat/",
        justdial: "",
        googleReviews:
          "https://www.google.com/maps/search/?api=1&query=V+BRO%27S+mens+wear+near+APWD+SITE+OFFICE+Bombooflat+Andaman+and+Nicobar+Islands+744107",
        showroomMaps:
          "https://www.google.com/maps/dir//V+BRO'S+mens+wear,+near+APWD+SITE+OFFICE,+Bombooflat,+Andaman+and+Nicobar+Islands+744107/@11.7288266,92.7102943,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3088bffba80e3003:0x1355c85c5061455a!2m2!1d92.7172169!2d11.7096669"
      },
      showroom: {
        title: "V BRO'S Mens Wear — Bambooflat",
        address:
          "V BRO'S Mens Wear, Near APWD Site Office, Bambooflat, Andaman & Nicobar Islands – 744107",
        hours: "Open Daily: 8:30 AM – 9:30 PM",
        phone: "+91 89009 41410",
        phoneHref: "tel:+918900941410",
        note: "Men, Kids & Family Clothing Store near APWD Site Office, Bambooflat."
      },
      reviewHelper: {
        chips: SHARED_CHIPS,
        templates: buildTemplates("V BRO'S Bambooflat", "Bambooflat, Andaman", "Near APWD Site Office, Bambooflat")
      },
      collections: buildCollections("V BRO'S Bambooflat")
    },

    junglighat: {
      id: "junglighat",
      pageTitle: "V BRO’S Junglighat — Wear Your Confidence | Men • Kids • Family",
      brand: {
        name: "V BRO'S",
        storeName: "V BRO'S FAMILY STORE — JUNGLIGHAT",
        tagline: "WEAR YOUR CONFIDENCE.",
        instagramHandle: "@vbros_familystore",
        shortAddress: "Opp. HDFC Bank, Junglighat · Sri Vijaya Puram – 744103",
        callSub: "+91 95972 02416 · Junglighat, Sri Vijaya Puram",
        justdialSub: "V BRO'S Family Store · Junglighat",
        footerCopy: "© 2026 V BRO’S FAMILY STORE · JUNGLIGHAT, SRI VIJAYA PURAM (744103)"
      },
      contact: {
        whatsappNumber: "919597202416",
        phoneDisplay: "+91 95972 02416",
        phoneHref: "tel:+919597202416"
      },
      links: {
        whatsapp:
          "https://wa.me/919597202416?text=Hi%20V%20BRO%27S%20Junglighat%2C%20I%20found%20you%20via%20your%20QR%20page.%20",
        waCatalogue: "https://wa.me/c/919597202416",
        website: "https://vbros.in",
        facebook: "",
        instagram: "https://www.instagram.com/vbros_familystore/",
        justdial: "",
        googleReviews:
          "https://search.google.com/local/writereview?placeid=ChIJYcZRBgCViDARUzdmYx5DckI",
        showroomMaps:
          "https://www.google.com/maps/search/?api=1&query=V%20BRO%27S%20FAMILY%20STORE&query_place_id=ChIJYcZRBgCViDARUzdmYx5DckI"
      },
      showroom: {
        title: "V BRO'S Family Store — Junglighat",
        address:
          "V BRO'S Family Store, Opp. HDFC Bank, Junglighat, Sri Vijaya Puram, Andaman & Nicobar Islands – 744103",
        hours: "Open Daily: 9:30 AM – 9:30 PM",
        phone: "+91 95972 02416",
        phoneHref: "tel:+919597202416",
        note: "All-in-one clothing store for Men, Family & Kids in Junglighat, Sri Vijaya Puram."
      },
      reviewHelper: {
        chips: SHARED_CHIPS,
        templates: buildTemplates("V BRO'S Family Store", "Junglighat, Sri Vijaya Puram", "Opp. HDFC Bank, Junglighat")
      },
      collections: buildCollections("V BRO'S Junglighat")
    }
  };

  // Detect active branch from URL query (?branch=junglighat or ?branch=bhathubasti)
  const params = new URLSearchParams(window.location.search);
  const rawBranch = (params.get("branch") || params.get("loc") || "bhathubasti").toLowerCase().trim();
  const activeBranch = BRANCHES[rawBranch] || BRANCHES.bhathubasti;

  window.VBROS_BRANCHES = BRANCHES;
  window.VBROS_CONFIG = activeBranch;
})();
