import crypto from "node:crypto";

const UPLOADS_PREFIX = "vbros/uploads/";
const CONFIG_PREFIX = "vbros/config/";
const HIDDEN_PUBLIC_ID = "vbros/config/hidden-defaults.json";
const FUNCTION_THEME_PUBLIC_ID = "vbros/config/function-theme.json";
const HERO_MEN_CLOUDINARY_URL =
  "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1796918726/vbros/hero_men.png";

function getCloudinaryConfig() {
  let cloudName = process.env.CLOUDINARY_CLOUD_NAME || "";
  let apiKey = process.env.CLOUDINARY_API_KEY || "";
  let apiSecret = process.env.CLOUDINARY_API_SECRET || "";

  if ((!cloudName || !apiKey || !apiSecret) && process.env.CLOUDINARY_URL) {
    try {
      const u = new URL(process.env.CLOUDINARY_URL);
      apiKey = apiKey || decodeURIComponent(u.username || "");
      apiSecret = apiSecret || decodeURIComponent(u.password || "");
      cloudName = cloudName || u.hostname || "";
    } catch (_) {}
  }

  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "vbros2026";
}

function isAuthorized(req) {
  const provided = req.headers["x-admin-password"] || "";
  return provided === getAdminPassword();
}

function signCloudinaryParams(params, apiSecret) {
  const toSign =
    Object.keys(params)
      .filter((k) => params[k] !== undefined && params[k] !== null && params[k] !== "")
      .sort()
      .map((k) => `${k}=${params[k]}`)
      .join("&") + apiSecret;
  return crypto.createHash("sha1").update(toSign).digest("hex");
}

function optimizeCloudinaryUrl(url, width) {
  if (!url || !url.includes("/image/upload/")) return url;
  if (url.includes("/image/upload/f_auto")) return url;
  const transform = width ? `f_auto,q_auto,w_${width},c_limit` : "f_auto,q_auto";
  return url.replace("/image/upload/", `/image/upload/${transform}/`);
}

async function cloudinaryUpload(cfg, resourceType, dataUri, publicId, extraParams = {}) {
  const timestamp = Math.floor(Date.now() / 1000);
  const signPayload = {
    invalidate: "true",
    overwrite: "true",
    public_id: publicId,
    timestamp,
    ...extraParams
  };
  const signature = signCloudinaryParams(signPayload, cfg.apiSecret);

  const form = new URLSearchParams();
  form.set("file", dataUri);
  form.set("api_key", cfg.apiKey);
  form.set("timestamp", String(timestamp));
  form.set("public_id", publicId);
  form.set("overwrite", "true");
  form.set("invalidate", "true");
  for (const [k, v] of Object.entries(extraParams)) {
    if (v !== undefined && v !== null && v !== "") form.set(k, String(v));
  }
  form.set("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/${resourceType}/upload`;
  const resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });

  const json = await resp.json();
  if (!resp.ok) {
    throw new Error(json?.error?.message || `Cloudinary upload failed (${resp.status}).`);
  }
  return json;
}

async function cloudinaryDestroy(cfg, publicId, resourceType = "image") {
  const timestamp = Math.floor(Date.now() / 1000);
  const signPayload = {
    invalidate: "true",
    public_id: publicId,
    timestamp
  };
  const signature = signCloudinaryParams(signPayload, cfg.apiSecret);

  const form = new URLSearchParams();
  form.set("public_id", publicId);
  form.set("invalidate", "true");
  form.set("api_key", cfg.apiKey);
  form.set("timestamp", String(timestamp));
  form.set("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/${resourceType}/destroy`;
  const resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });
  const json = await resp.json();
  if (!resp.ok) {
    throw new Error(json?.error?.message || `Cloudinary delete failed (${resp.status}).`);
  }
  return json;
}

async function cloudinaryListByPrefix(cfg, resourceType, prefix, maxResults = 200) {
  const auth = Buffer.from(`${cfg.apiKey}:${cfg.apiSecret}`).toString("base64");
  const endpoint =
    `https://api.cloudinary.com/v1_1/${cfg.cloudName}/resources/${resourceType}/upload` +
    `?prefix=${encodeURIComponent(prefix)}&max_results=${maxResults}`;
  const resp = await fetch(endpoint, {
    headers: { Authorization: `Basic ${auth}` },
    cache: "no-store"
  });
  if (!resp.ok) return [];
  const json = await resp.json();
  return Array.isArray(json.resources) ? json.resources : [];
}

async function readRawJsonFromResources(rawResources, targetPublicId, fallbackValue) {
  try {
    const match = rawResources.find((r) => r.public_id === targetPublicId);
    if (!match || !match.secure_url) return fallbackValue;
    const resp = await fetch(match.secure_url, { cache: "no-store" });
    if (!resp.ok) return fallbackValue;
    return await resp.json();
  } catch (_) {
    return fallbackValue;
  }
}

async function readHiddenDefaults(cfg, prefetchedRaw) {
  const rawList = prefetchedRaw || (await cloudinaryListByPrefix(cfg, "raw", CONFIG_PREFIX, 20));
  const data = await readRawJsonFromResources(rawList, HIDDEN_PUBLIC_ID, { hidden: [] });
  return Array.isArray(data?.hidden) ? data.hidden : [];
}

async function saveRawJson(cfg, publicId, obj) {
  const base64 = Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
  const dataUri = `data:application/json;base64,${base64}`;
  return cloudinaryUpload(cfg, "raw", dataUri, publicId);
}

function encodeCaptionSlug(caption) {
  const clean = String(caption || "New Arrival — V BRO'S Men's Wear")
    .trim()
    .slice(0, 60);
  return Buffer.from(clean, "utf8").toString("base64url");
}

function encodeColorsSlug(colors) {
  if (!Array.isArray(colors) || colors.length === 0) return "";
  const compact = colors
    .slice(0, 6)
    .map((c) => {
      if (typeof c === "string") return c.trim().slice(0, 24);
      if (c && typeof c === "object") {
        const key = String(c.key || "").trim();
        if (key) return key;
        const hex = String(c.hex || "#d4af37").replace(/[^#a-fA-F0-9]/g, "").slice(0, 7) || "#d4af37";
        const name = String(c.name || "Original").trim().slice(0, 20);
        return `o:${hex}:${name}`;
      }
      return "";
    })
    .filter(Boolean)
    .join("|");
  return compact ? Buffer.from(compact, "utf8").toString("base64url") : "";
}

function decodeColorsSlug(encoded) {
  if (!encoded) return null;
  try {
    const clean = String(encoded).replace(/-[A-Za-z0-9]{7,}$/, "");
    const raw = Buffer.from(clean, "base64url").toString("utf8").trim();
    if (!raw) return null;
    const list = raw
      .split("|")
      .map((tok) => {
        if (tok.startsWith("o:")) {
          const [, hex, ...rest] = tok.split(":");
          return { key: "original", hex: hex || "#d4af37", name: rest.join(":") || "Original" };
        }
        return { key: tok };
      })
      .filter((x) => x.key);
    return list.length ? list : null;
  } catch (_) {
    return null;
  }
}

function decodeMetaFromPublicId(publicId) {
  try {
    const base = String(publicId || "").replace(UPLOADS_PREFIX, "");
    const parts = base.split("__");
    const maybeCat = parts.length >= 3 ? String(parts[1] || "").toLowerCase() : "";
    if (parts.length >= 3 && (maybeCat === "shirts" || maybeCat === "pants")) {
      const encodedCap = String(parts[2] || "").replace(/-[A-Za-z0-9]{7,}$/, "");
      const decoded = Buffer.from(encodedCap, "base64url").toString("utf8").trim();
      const colors = parts.length >= 4 ? decodeColorsSlug(parts.slice(3).join("__")) : null;
      return {
        category: maybeCat,
        caption: decoded || "New Arrival — V BRO'S Men's Wear",
        colors
      };
    }
    if (parts.length >= 2) {
      const encoded = parts.slice(1).join("__").replace(/-[A-Za-z0-9]{7,}$/, "");
      const decoded = Buffer.from(encoded, "base64url").toString("utf8").trim();
      if (decoded) return { category: "shirts", caption: decoded, colors: null };
    }
  } catch (_) {}
  return { category: "shirts", caption: "New Arrival — V BRO'S Men's Wear", colors: null };
}

function extractPublicIdFromUrl(url) {
  try {
    const clean = String(url || "").split("?")[0];
    const idx = clean.indexOf(UPLOADS_PREFIX);
    if (idx === -1) return "";
    const rest = clean.slice(idx);
    return rest.replace(/\.[a-z0-9]+$/i, "");
  } catch (_) {
    return "";
  }
}

/**
 * AI Virtual Try-On: Dresses the EXACT existing male studio model (hosted on Cloudinary)
 * in the newly uploaded shirt using Google Gemini Image Generation API.
 */
async function generateModelWearingShirt(base64Data, mimeType, caption) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set in Vercel Environment Variables. Add your key from aistudio.google.com/api-keys, redeploy, and try again."
    );
  }

  let baseModelBase64 = null;
  try {
    const modelResp = await fetch(HERO_MEN_CLOUDINARY_URL);
    if (modelResp.ok) {
      const arrBuf = await modelResp.arrayBuffer();
      baseModelBase64 = Buffer.from(arrBuf).toString("base64");
    }
  } catch (_) {}

  const parts = [];
  if (baseModelBase64) {
    parts.push({
      text:
        "VIRTUAL TRY-ON TASK: Image 1 is our male studio fashion model. Image 2 is a new shirt from our men's wear store. " +
        "Generate a single photorealistic full-body vertical 3:4 studio photograph of the EXACT SAME MAN from Image 1 (keep his exact face, hair, body, standing pose, denim jeans, shoes, and clean grey studio background), " +
        "but REPLACE ONLY his shirt with the EXACT shirt from Image 2 — faithfully preserving the exact color, fabric texture, pattern, buttons, collar, sleeves, and any graphic print of Image 2's shirt with realistic natural folds and studio lighting. " +
        (caption ? "Styling note: " + caption + ". " : "") +
        "Do NOT return just a flat shirt — the output MUST show the full-body man wearing the shirt. No text overlays, no watermarks."
    });
    parts.push({ inline_data: { mime_type: "image/png", data: baseModelBase64 } });
    parts.push({ inline_data: { mime_type: mimeType, data: base64Data } });
  } else {
    parts.push({
      text:
        "Create a photorealistic full-body vertical 3:4 studio menswear lookbook photograph of a handsome young Indian male fashion model standing head-to-toe against a clean warm light-grey studio backdrop, " +
        "wearing the EXACT shirt shown in this reference image (preserving its exact color, fabric texture, pattern, collar, sleeves, and print), paired with tailored trousers/denim and clean sneakers. " +
        (caption ? "Outfit styling context: " + caption + ". " : "") +
        "No text overlays, no watermarks."
    });
    parts.push({ inline_data: { mime_type: mimeType, data: base64Data } });
  }

  const model = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent?key=" +
    encodeURIComponent(apiKey);

  const resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseModalities: ["IMAGE"] }
    })
  });

  const json = await resp.json();
  if (!resp.ok) {
    throw new Error(json?.error?.message || "Gemini image generation failed (" + resp.status + ").");
  }

  const outParts = json?.candidates?.[0]?.content?.parts || [];
  const imgPart = outParts.find((p) => p.inlineData?.data || p.inline_data?.data);
  const outData = imgPart?.inlineData?.data || imgPart?.inline_data?.data;
  const outMime = imgPart?.inlineData?.mimeType || imgPart?.inline_data?.mime_type || "image/jpeg";

  if (!outData) {
    throw new Error("AI model did not return an image. Please try another shirt photo.");
  }

  return {
    buffer: Buffer.from(outData, "base64"),
    mime: outMime
  };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const cfg = getCloudinaryConfig();
  if (!cfg) {
    if (req.method === "GET") {
      return res.status(200).json({ looks: [], hiddenDefaults: [], functionTheme: null, configured: false });
    }
    return res.status(500).json({
      error:
        "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Vercel Project Settings → Environment Variables, then redeploy."
    });
  }

  try {
    // 1. GET /api/looks — Public list of uploaded shirts/pants + hidden defaults + active function logo/message
    if (req.method === "GET") {
      const [imageResources, rawResources] = await Promise.all([
        cloudinaryListByPrefix(cfg, "image", UPLOADS_PREFIX, 200),
        cloudinaryListByPrefix(cfg, "raw", CONFIG_PREFIX, 20)
      ]);

      const [hiddenDefaults, functionTheme] = await Promise.all([
        readHiddenDefaults(cfg, rawResources),
        readRawJsonFromResources(rawResources, FUNCTION_THEME_PUBLIC_ID, null)
      ]);

      const looks = imageResources
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .map((r) => {
          const meta = decodeMetaFromPublicId(r.public_id);
          return {
            url: optimizeCloudinaryUrl(r.secure_url, 640),
            publicId: r.public_id,
            category: meta.category,
            caption: meta.caption,
            colors: meta.colors || null,
            uploadedAt: r.created_at
          };
        });

      const isFreshAdmin = req.query && (req.query.fresh === "1" || req.query.fresh === "true");
      if (!isFreshAdmin) {
        res.setHeader("Cache-Control", "public, s-maxage=10, stale-while-revalidate=15");
      }

      return res.status(200).json({ looks, hiddenDefaults, functionTheme, configured: true });
    }

    // 1B. PUT /api/looks — Save editable Function Logo preset / custom logo image + Function Message
    if (req.method === "PUT") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { themeId, message, customLogoBase64, customLogoUrl, showFittingRoom, autoRotate } = body;

      let finalLogoUrl = typeof customLogoUrl === "string" ? customLogoUrl : "";
      if (customLogoBase64 && typeof customLogoBase64 === "string") {
        const dataUri = customLogoBase64.startsWith("data:")
          ? customLogoBase64
          : `data:image/jpeg;base64,${customLogoBase64}`;
        const uploaded = await cloudinaryUpload(
          cfg,
          "image",
          dataUri,
          `${CONFIG_PREFIX}function-logo-${Date.now()}`
        );
        finalLogoUrl = optimizeCloudinaryUrl(uploaded.secure_url, 360);
      }

      const payload = {
        themeId: String(themeId || "auto").trim(),
        message: String(message || "").trim().slice(0, 120),
        customLogoUrl: finalLogoUrl,
        showFittingRoom: showFittingRoom !== false,
        autoRotate: autoRotate !== false,
        updatedAt: new Date().toISOString()
      };

      await saveRawJson(cfg, FUNCTION_THEME_PUBLIC_ID, payload);
      return res.status(200).json({ ok: true, functionTheme: payload });
    }

    // 2. POST /api/looks — Password-protected shirt or pant upload from /admin -> Cloudinary
    if (req.method === "POST") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }

      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { imageBase64, contentType, caption, category, colors, tryOnModel } = body;

      if (!imageBase64 || typeof imageBase64 !== "string") {
        return res.status(400).json({ error: "Missing image data." });
      }

      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      let mime = allowedTypes.includes(contentType) ? contentType : "image/jpeg";

      let base64Data = imageBase64.includes(",") ? imageBase64.split(",")[1] : imageBase64;
      let buffer = Buffer.from(base64Data, "base64");

      if (buffer.length > 4 * 1024 * 1024) {
        return res.status(413).json({ error: "Image too large (max 4 MB)." });
      }

      if (tryOnModel) {
        const generated = await generateModelWearingShirt(base64Data, mime, caption);
        buffer = generated.buffer;
        mime = generated.mime;
        base64Data = buffer.toString("base64");
      }

      const safeCategory = String(category || "").toLowerCase().trim() === "pants" ? "pants" : "shirts";
      const slug = encodeCaptionSlug(caption);
      const colorSlug = encodeColorsSlug(colors);
      const publicId = colorSlug
        ? `${UPLOADS_PREFIX}${Date.now()}__${safeCategory}__${slug}__${colorSlug}`
        : `${UPLOADS_PREFIX}${Date.now()}__${safeCategory}__${slug}`;
      const dataUri = `data:${mime};base64,${base64Data}`;

      const uploaded = await cloudinaryUpload(cfg, "image", dataUri, publicId);
      const optimizedUrl = optimizeCloudinaryUrl(uploaded.secure_url, 640);
      const decodedMeta = decodeMetaFromPublicId(uploaded.public_id);

      return res.status(200).json({
        ok: true,
        look: {
          url: optimizedUrl,
          publicId: uploaded.public_id,
          category: safeCategory,
          caption: caption ? String(caption).trim() : "New Arrival — V BRO'S Men's Wear",
          colors: decodedMeta.colors || null
        }
      });
    }

    // 3. DELETE /api/looks — Password-protected delete for uploaded image OR hide built-in default
    if (req.method === "DELETE") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }

      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { url, publicId, defaultSrc } = body;

      if (defaultSrc && typeof defaultSrc === "string") {
        const current = await readHiddenDefaults(cfg);
        const next = Array.from(new Set([...current, defaultSrc]));
        await saveRawJson(cfg, HIDDEN_PUBLIC_ID, { hidden: next });
        return res.status(200).json({ ok: true, hiddenDefaults: next });
      }

      const targetPublicId =
        (publicId && typeof publicId === "string" ? publicId : "") || extractPublicIdFromUrl(url);
      if (!targetPublicId) {
        return res.status(400).json({ error: "Missing Cloudinary publicId or URL." });
      }

      await cloudinaryDestroy(cfg, targetPublicId, "image");
      return res.status(200).json({ ok: true });
    }

    // 4. PATCH /api/looks — Restore a previously removed built-in default look
    if (req.method === "PATCH") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { restoreSrc } = body;
      const current = await readHiddenDefaults(cfg);
      const next = current.filter((src) => src !== restoreSrc);
      await saveRawJson(cfg, HIDDEN_PUBLIC_ID, { hidden: next });
      return res.status(200).json({ ok: true, hiddenDefaults: next });
    }

    return res.status(405).json({ error: "Method not allowed." });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Server error." });
  }
}
