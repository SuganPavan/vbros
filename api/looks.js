import { put, list, del } from "@vercel/blob";

const PREFIX = "looks/";
const HIDDEN_BLOB_PATH = "looks/hidden-defaults.json";

function getBlobToken() {
  if (process.env.BLOB_READ_WRITE_TOKEN) return process.env.BLOB_READ_WRITE_TOKEN;
  // Also support custom-prefixed Vercel Blob tokens (e.g., VBROS_BLOB_READ_WRITE_TOKEN)
  const key = Object.keys(process.env).find(
    (k) => k.endsWith("_READ_WRITE_TOKEN") && process.env[k]
  );
  return key ? process.env[key] : undefined;
}

/**
 * AI Virtual Try-On: Dresses a photorealistic Indian male studio model in the exact uploaded shirt
 * using Google Gemini Image Generation API (requires GEMINI_API_KEY env var in Vercel).
 */
async function generateModelWearingShirt(base64Data, mimeType, caption) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set in Vercel Environment Variables. Add your free key from aistudio.google.com/apikey, or uncheck 'Dress on Studio Model' to upload the original photo."
    );
  }

  const prompt =
    "Create a photorealistic, high-fashion full-body vertical 3:4 studio lookbook photograph of a handsome young Indian male fashion model standing in a relaxed, confident pose (head to toe including footwear) against a clean minimalist warm light-grey seamless studio backdrop with soft natural editorial lighting. " +
    "The model MUST wear the EXACT shirt shown in the reference image — faithfully preserving its exact color, fabric texture, pattern, buttons, collar, sleeves, and any graphic print. " +
    (caption ? "Outfit styling context: " + caption + ". " : "") +
    "Pair the shirt with well-fitted complementary men's trousers or denim jeans and clean minimalist sneakers. Crisp real fabric folds, realistic skin and lighting, no text overlays, no watermarks.";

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
      contents: [
        {
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64Data } }
          ]
        }
      ],
      generationConfig: {
        responseModalities: ["IMAGE"]
      }
    })
  });

  const json = await resp.json();
  if (!resp.ok) {
    throw new Error(json?.error?.message || "Gemini image generation failed (" + resp.status + ").");
  }

  const parts = json?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data || p.inline_data?.data);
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

async function readHiddenDefaults(token) {
  try {
    const { blobs } = await list({ prefix: HIDDEN_BLOB_PATH, token });
    const match = blobs.find((b) => b.pathname === HIDDEN_BLOB_PATH);
    if (!match) return [];
    const resp = await fetch(match.url, { cache: "no-store" });
    if (!resp.ok) return [];
    const data = await resp.json();
    return Array.isArray(data.hidden) ? data.hidden : [];
  } catch (_) {
    return [];
  }
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "vbros2026";
}

function isAuthorized(req) {
  const provided = req.headers["x-admin-password"] || "";
  return provided === getAdminPassword();
}

function encodeCaptionSlug(caption) {
  const clean = String(caption || "New Arrival — V BRO'S Men's Wear")
    .trim()
    .slice(0, 80);
  // Base64url-safe caption encoding inside pathname so zero separate DB is needed
  return Buffer.from(clean, "utf8").toString("base64url");
}

function decodeCaptionFromPathname(pathname) {
  try {
    const file = pathname.replace(PREFIX, "");
    const dotIdx = file.lastIndexOf(".");
    const base = dotIdx > 0 ? file.slice(0, dotIdx) : file;
    const parts = base.split("__");
    if (parts.length >= 2) {
      // Strip Vercel random suffix if present (e.g. -AbCdEf12)
      const encoded = parts[1].replace(/-[A-Za-z0-9]{7,}$/, "");
      const decoded = Buffer.from(encoded, "base64url").toString("utf8").trim();
      if (decoded) return decoded;
    }
  } catch (_) {}
  return "New Arrival — V BRO'S Men's Wear";
}

export default async function handler(req, res) {
  // Always serve fresh data for live uploads
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const token = getBlobToken();
  const hasBlobEnv = Boolean(token || process.env.BLOB_STORE_ID);

  if (!hasBlobEnv && req.method === "GET") {
    return res.status(200).json({ looks: [], hiddenDefaults: [], configured: false });
  }

  try {
    // 1. GET /api/looks — Public list of uploaded shirts + hidden default list
    if (req.method === "GET") {
      const [{ blobs }, hiddenDefaults] = await Promise.all([
        list({ prefix: PREFIX, token }),
        readHiddenDefaults(token)
      ]);
      const looks = blobs
        .filter((b) => /\.(jpe?g|png|webp)$/i.test(b.pathname))
        .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
        .map((b) => ({
          url: b.url,
          pathname: b.pathname,
          caption: decodeCaptionFromPathname(b.pathname),
          uploadedAt: b.uploadedAt
        }));
      return res.status(200).json({ looks, hiddenDefaults, configured: true });
    }

    // 2. POST /api/looks — Password-protected shirt upload from /admin
    if (req.method === "POST") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }

      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { imageBase64, contentType, caption, tryOnModel } = body;

      if (!imageBase64 || typeof imageBase64 !== "string") {
        return res.status(400).json({ error: "Missing image data." });
      }

      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
      let mime = allowedTypes.includes(contentType) ? contentType : "image/jpeg";

      const base64Data = imageBase64.includes(",")
        ? imageBase64.split(",")[1]
        : imageBase64;
      let buffer = Buffer.from(base64Data, "base64");

      if (buffer.length > 4 * 1024 * 1024) {
        return res.status(413).json({ error: "Image too large (max 4 MB)." });
      }

      // If "Dress on Studio Model" is enabled, transform the uploaded shirt into a full-body male model photo
      if (tryOnModel) {
        const generated = await generateModelWearingShirt(base64Data, mime, caption);
        buffer = generated.buffer;
        mime = generated.mime;
      }

      const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
      const slug = encodeCaptionSlug(caption);
      const pathname = PREFIX + Date.now() + "__" + slug + "." + ext;

      const blob = await put(pathname, buffer, {
        access: "public",
        contentType: mime,
        addRandomSuffix: false,
        token
      });

      return res.status(200).json({
        ok: true,
        look: {
          url: blob.url,
          pathname: blob.pathname,
          caption: caption ? String(caption).trim() : "New Arrival — V BRO'S Men's Wear"
        }
      });
    }

    // 3. DELETE /api/looks — Password-protected delete for uploaded blob OR hide built-in default
    if (req.method === "DELETE") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }

      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { url, defaultSrc } = body;

      if (defaultSrc && typeof defaultSrc === "string") {
        const current = await readHiddenDefaults(token);
        const next = Array.from(new Set([...current, defaultSrc]));
        await put(HIDDEN_BLOB_PATH, JSON.stringify({ hidden: next }), {
          access: "public",
          contentType: "application/json",
          addRandomSuffix: false,
          allowOverwrite: true,
          token
        });
        return res.status(200).json({ ok: true, hiddenDefaults: next });
      }

      if (!url || typeof url !== "string") {
        return res.status(400).json({ error: "Missing blob URL." });
      }

      await del(url, { token });
      return res.status(200).json({ ok: true });
    }

    // 4. PATCH /api/looks — Restore a previously removed built-in default look
    if (req.method === "PATCH") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { restoreSrc } = body;
      const current = await readHiddenDefaults(token);
      const next = current.filter((src) => src !== restoreSrc);
      await put(HIDDEN_BLOB_PATH, JSON.stringify({ hidden: next }), {
        access: "public",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
        token
      });
      return res.status(200).json({ ok: true, hiddenDefaults: next });
    }

    return res.status(405).json({ error: "Method not allowed." });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Server error." });
  }
}
