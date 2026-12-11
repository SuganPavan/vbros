/**
 * V BRO'S MEN'S WEAR — Multi-Branch QR Landing Page Configuration
 * Supports 2 Men's Wear locations from ONE website using URL query parameters:
 *   - Branch 1 (Default): ?branch=bhathubasti
 *   - Branch 2:           ?branch=bambooflat
 */
(function () {
  "use strict";

  const SHARED_CHIPS = [
    { id: "shirts", label: "Shirts & overshirts", phrase: "the shirts and overshirts" },
    { id: "tees", label: "Oversized tees", phrase: "the oversized tees" },
    { id: "bottoms", label: "Cargos & denim", phrase: "the cargos and denim" },
    { id: "arrivals", label: "New arrivals", phrase: "the new arrivals" },
    { id: "staff", label: "Friendly staff", phrase: "the friendly staff" },
    { id: "prices", label: "Fair prices", phrase: "the fair prices" },
    { id: "quality", label: "Quality fabric", phrase: "the fabric quality" },
    { id: "fit", label: "Perfect fit", phrase: "finding the perfect fit" }
  ];

  function buildTemplates(storeLabel, areaLabel, landmarkLabel) {
    return [
      {
        base: "Happy customer of " + storeLabel + ". Shopping for men's wear was quick and easy. Worth a visit.",
        withChips: "Happy customer of " + storeLabel + ". Impressed with {chips}. Worth a visit."
      },
      {
        base: "Great men's wear shopping experience at " + storeLabel + " in " + areaLabel + ". Will definitely come back!",
        withChips: "Great men's wear shopping experience at " + storeLabel + " in " + areaLabel + " — loved {chips}. Will definitely come back!"
      },
      {
        base: "One of the best men's clothing stores in " + areaLabel + ". Stylish collection and great fits!",
        withChips: "One of the best men's clothing stores in " + areaLabel + "! Really liked {chips}. Highly recommended!"
      },
      {
        base: "Visited " + storeLabel + " today and had a wonderful experience. Awesome variety of men's outfits.",
        withChips: "Visited " + storeLabel + " today and had a wonderful experience — especially {chips}."
      },
      {
        base: "My go-to men's wear store in " + areaLabel + " for trendy shirts, tees, and cargos. Always a great visit.",
        withChips: "My go-to men's wear store in " + areaLabel + "! Always appreciate {chips} at " + storeLabel + "."
      },
      {
        base: "Clean showroom, trendy men's collection, and smooth shopping experience at " + storeLabel + ".",
        withChips: "Clean showroom and smooth shopping experience at " + storeLabel + ". Standouts were {chips}."
      },
      {
        base: "Stopped by " + storeLabel + " at " + landmarkLabel + " — really happy with my new outfits!",
        withChips: "Stopped by " + storeLabel + " at " + landmarkLabel + " — really happy with {chips}!"
      },
      {
        base: "Awesome men's fashion store in " + areaLabel + ". Found everything I needed easily.",
        withChips: "Awesome men's fashion store in " + areaLabel + "! Loved {chips}."
      },
      {
        base: "Five stars to " + storeLabel + "! Trendy men's styles and comfortable fits.",
        withChips: "Five stars to " + storeLabel + "! Impressed by {chips} — super trendy men's styles."
      },
      {
        base: "Always a great experience shopping at " + storeLabel + ". Definitely recommend for men's wear.",
        withChips: "Always a great experience shopping at " + storeLabel + " — big thumbs up for {chips}!"
      }
    ];
  }

  function buildCollections(storeLabel) {
    return {
      shirts: {
        title: "SHIRTS",
        subtitle: "Tailored & Casual Shirts",
        badge: "Men's Wear",
        description:
          "Crisp tailored button-downs, vertical pinstripes, gingham checks, and structured flannel & denim overshirts crafted for effortless confidence.",
        highlights: [
          "Vertical Pinstripe & Twill Shirts",
          "Flannel & Acid-Wash Overshirts",
          "Half-Sleeve Checks & Earth Tones",
          "Smart-Casual & Evening Fits"
        ],
        sizes: "S • M • L • XL • XXL",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Men's Shirts & Overshirts (sizes & prices)."
      },
      tees: {
        title: "TEES",
        subtitle: "Oversized & Streetwear",
        badge: "Men's Wear",
        description:
          "Heavyweight boxy oversized t-shirts, motorsport graphics, raglan sleeves, and clean everyday crewnecks with premium breathable cotton.",
        highlights: [
          "Boxy Oversized Graphic Tees",
          "F1 & Motorsport Streetwear Drops",
          "Raglan & Drop-Shoulder Cuts",
          "Soft Heavyweight Cotton Fabrics"
        ],
        sizes: "S • M • L • XL • XXL",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Men's Oversized Tees & Streetwear (sizes & prices)."
      },
      bottoms: {
        title: "BOTTOMS",
        subtitle: "Cargos, Denim & Trousers",
        badge: "Men's Wear",
        description:
          "Utility multi-pocket cargos, relaxed baggy & straight-leg denim, wide-leg pleated trousers, and tailored chinos built for all-day comfort.",
        highlights: [
          "Charcoal & Sand Utility Cargo Pants",
          "Baggy & Straight-Leg Denim Jeans",
          "Cream & Espresso Wide-Leg Trousers",
          "Relaxed Chinos & Track Joggers"
        ],
        sizes: "Waist 28 – 38 (S – XXL)",
        whatsappText:
          "Hi " + storeLabel + ", I found you via your QR page and want to ask about Men's Cargos, Jeans & Trousers (sizes & prices)."
      }
    };
  }

  const BRANCHES = {
    bhathubasti: {
      id: "bhathubasti",
      pageTitle: "V BRO’S Men’s Wear — Bhathu Basti | Wear Your Confidence",
      brand: {
        name: "V BRO'S",
        storeName: "V BRO'S MEN'S WEAR — BHATHU BASTI",
        tagline: "WEAR YOUR CONFIDENCE.",
        instagramHandle: "@v_bro_s_bathu_basti_bambooflat",
        shortAddress: "ATR Main Road, Bhathu Basti · Port Blair – 744105",
        callSub: "+91 89009 41410 · Bhathu Basti, Port Blair",
        waGroupSub: "Bhathu Basti VIP updates & fresh drops",
        justdialSub: "V Bro’s Men’s Wear · Bhathu Basti, Port Blair",
        footerCopy: "© 2026 V BRO’S MEN’S WEAR · BHATHU BASTI, PORT BLAIR (744105)"
      },
      contact: {
        whatsappNumber: "918900941410",
        phoneDisplay: "+91 89009 41410",
        phoneHref: "tel:+918900941410"
      },
      links: {
        waChannel: "https://whatsapp.com/channel/0029VbDghmB90x2xcZxcyh1w",
        waGroup: "https://chat.whatsapp.com/IsnXAUqZhFD1jehAclLaRm?s=cl&p=a&iam=2",
        whatsapp:
          "https://wa.me/918900941410?text=Hi%20V%20BRO%27S%20Bhathu%20Basti%2C%20I%20found%20you%20via%20your%20QR%20page.%20",
        waCatalogue: "https://wa.me/c/918900941410",
        website: "",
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
        title: "V BRO'S Men's Wear — Bhathu Basti",
        address:
          "V BRO'S Men's Wear, ATR Main Road, Bhathu Basti, Port Blair (Sri Vijaya Puram), Andaman & Nicobar Islands – 744105",
        hours: "Open Daily: 8:30 AM – 9:30 PM",
        phone: "+91 89009 41410",
        phoneHref: "tel:+918900941410",
        note: "Exclusive Men's Wear Store on ATR Main Road, Bhathu Basti, Port Blair."
      },
      reviewHelper: {
        chips: SHARED_CHIPS,
        templates: buildTemplates("V BRO'S Men's Wear Bhathu Basti", "Bhathu Basti, Port Blair", "ATR Main Road, Bhathu Basti")
      },
      collections: buildCollections("V BRO'S Bhathu Basti")
    },

    bambooflat: {
      id: "bambooflat",
      pageTitle: "V BRO’S Men’s Wear — Bambooflat | Wear Your Confidence",
      brand: {
        name: "V BRO'S",
        storeName: "V BRO'S MEN'S WEAR — BAMBOOFLAT",
        tagline: "WEAR YOUR CONFIDENCE.",
        instagramHandle: "@v_bro_s_bathu_basti_bambooflat",
        shortAddress: "Near APWD Site Office, Bambooflat · Andaman – 744107",
        callSub: "+91 94760 82906 · Bambooflat, Andaman",
        waGroupSub: "Bambooflat VIP updates & fresh drops",
        justdialSub: "V BRO’S Men’s Wear · Bambooflat",
        footerCopy: "© 2026 V BRO’S MEN’S WEAR · BAMBOOFLAT, ANDAMAN (744107)"
      },
      contact: {
        whatsappNumber: "919476082906",
        phoneDisplay: "+91 94760 82906",
        phoneHref: "tel:+919476082906"
      },
      links: {
        waChannel: "https://whatsapp.com/channel/0029VbDghmB90x2xcZxcyh1w",
        waGroup: "https://chat.whatsapp.com/Hzx8ADEOTzZ7H1NwSKp15o?s=cl&p=a&iam=2",
        whatsapp:
          "https://wa.me/919476082906?text=Hi%20V%20BRO%27S%20Bambooflat%2C%20I%20found%20you%20via%20your%20QR%20page.%20",
        waCatalogue: "https://wa.me/c/919476082906",
        website: "",
        facebook: "",
        instagram: "https://www.instagram.com/v_bro_s_bathu_basti_bambooflat/",
        justdial: "",
        googleReviews:
          "https://www.google.com/maps/search/?api=1&query=V+BRO%27S+mens+wear+near+APWD+SITE+OFFICE+Bombooflat+Andaman+and+Nicobar+Islands+744107",
        showroomMaps:
          "https://www.google.com/maps/dir//V+BRO'S+mens+wear,+near+APWD+SITE+OFFICE,+Bombooflat,+Andaman+and+Nicobar+Islands+744107/@11.7288266,92.7102943,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3088bffba80e3003:0x1355c85c5061455a!2m2!1d92.7172169!2d11.7096669"
      },
      showroom: {
        title: "V BRO'S Men's Wear — Bambooflat",
        address:
          "V BRO'S Men's Wear, Near APWD Site Office, Bambooflat, Andaman & Nicobar Islands – 744107",
        hours: "Open Daily: 8:30 AM – 9:30 PM",
        phone: "+91 94760 82906",
        phoneHref: "tel:+919476082906",
        note: "Exclusive Men's Wear Store near APWD Site Office, Bambooflat."
      },
      reviewHelper: {
        chips: SHARED_CHIPS,
        templates: buildTemplates("V BRO'S Men's Wear Bambooflat", "Bambooflat, Andaman", "Near APWD Site Office, Bambooflat")
      },
      collections: buildCollections("V BRO'S Bambooflat")
    }
  };

  // Detect active branch from URL query (?branch=bambooflat or ?branch=bhathubasti)
  const params = new URLSearchParams(window.location.search);
  const rawBranch = (params.get("branch") || params.get("loc") || "bhathubasti").toLowerCase().trim();
  const activeBranch = BRANCHES[rawBranch] || BRANCHES.bhathubasti;

  window.VBROS_BRANCHES = BRANCHES;
  window.VBROS_CONFIG = activeBranch;
})();
