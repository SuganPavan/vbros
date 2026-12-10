import { put, list, del } from "@vercel/blob";
import fs from "node:fs";
import path from "node:path";

const PREFIX = "looks/";
const HIDDEN_BLOB_PATH = "looks/hidden-defaults.json";
const FUNCTION_THEME_BLOB_PATH = "looks/function-theme.json";

function getBlobToken() {
  if (process.env.BLOB_READ_WRITE_TOKEN) return process.env.BLOB_READ_WRITE_TOKEN;
  // Also support custom-prefixed Vercel Blob tokens (e.g., VBROS_BLOB_READ_WRITE_TOKEN)
  const key = Object.keys(process.env).find(
    (k) => k.endsWith("_READ_WRITE_TOKEN") && process.env[k]
  );
  return key ? process.env[key] : undefined;
}

/**
 * AI Virtual Try-On: Dresses the EXACT existing male studio model (assets/hero_men.png)
 * in the newly uploaded shirt using Google Gemini Image Generation API.
 */
async function generateModelWearingShirt(base64Data, mimeType, caption) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set in Vercel Environment Variables. Add your key from aistudio.google.com/api-keys, redeploy, and try again."
    );
  }

  // Load the exact existing male model photo (assets/hero_men.png) so every shirt wears on the SAME man
  let baseModelBase64 = null;
  try {
    const modelPath = path.join(process.cwd(), "assets", "hero_men.png");
    if (fs.existsSync(modelPath)) {
      baseModelBase64 = fs.readFileSync(modelPath).toString("base64");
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
      generationConfig: {
        responseModalities: ["IMAGE"]
      }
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

async function readFunctionTheme(token) {
  try {
    const { blobs } = await list({ prefix: FUNCTION_THEME_BLOB_PATH, token });
    const match = blobs.find((b) => b.pathname === FUNCTION_THEME_BLOB_PATH);
    if (!match) return null;
    const resp = await fetch(match.url, { cache: "no-store" });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (_) {
    return null;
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

function decodeMetaFromPathname(pathname) {
  try {
    const file = pathname.replace(PREFIX, "");
    const dotIdx = file.lastIndexOf(".");
    const base = dotIdx > 0 ? file.slice(0, dotIdx) : file;
    const parts = base.split("__");
    if (parts.length >= 3 && (parts[1] === "shirts" || parts[1] === "pants")) {
      const encoded = parts[2].replace(/-[A-Za-z0-9]{7,}$/, "");
      const decoded = Buffer.from(encoded, "base64url").toString("utf8").trim();
      return {
        category: parts[1],
        caption: decoded || "New Arrival — V BRO'S Men's Wear"
      };
    }
    if (parts.length >= 2) {
      // Backward-compatible with 2-part pathnames (defaults to shirts)
      const encoded = parts[1].replace(/-[A-Za-z0-9]{7,}$/, "");
      const decoded = Buffer.from(encoded, "base64url").toString("utf8").trim();
      if (decoded) return { category: "shirts", caption: decoded };
    }
  } catch (_) {}
  return { category: "shirts", caption: "New Arrival — V BRO'S Men's Wear" };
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
    // 1. GET /api/looks — Public list of uploaded shirts/pants + hidden defaults + active function logo/message
    if (req.method === "GET") {
      const [{ blobs }, hiddenDefaults, functionTheme] = await Promise.all([
        list({ prefix: PREFIX, token }),
        readHiddenDefaults(token),
        readFunctionTheme(token)
      ]);
      const looks = blobs
        .filter((b) => /\.(jpe?g|png|webp)$/i.test(b.pathname) && !b.pathname.startsWith("looks/function-logo-"))
        .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
        .map((b) => {
          const meta = decodeMetaFromPathname(b.pathname);
          return {
            url: b.url,
            pathname: b.pathname,
            category: meta.category,
            caption: meta.caption,
            uploadedAt: b.uploadedAt
          };
        });
      return res.status(200).json({ looks, hiddenDefaults, functionTheme, configured: true });
    }

    // 1B. PUT /api/looks — Save editable Function Logo preset / custom logo image + Function Message
    if (req.method === "PUT") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { themeId, message, customLogoBase64, customLogoUrl } = body;

      let finalLogoUrl = typeof customLogoUrl === "string" ? customLogoUrl : "";
      if (customLogoBase64 && typeof customLogoBase64 === "string") {
        const raw = customLogoBase64.includes(",") ? customLogoBase64.split(",")[1] : customLogoBase64;
        const buf = Buffer.from(raw, "base64");
        const isPng = customLogoBase64.startsWith("data:image/png");
        const logoBlob = await put(
          "looks/function-logo-" + Date.now() + (isPng ? ".png" : ".jpg"),
          buf,
          {
            access: "public",
            contentType: isPng ? "image/png" : "image/jpeg",
            addRandomSuffix: false,
            token
          }
        );
        finalLogoUrl = logoBlob.url;
      }

      const payload = {
        themeId: String(themeId || "auto").trim(),
        message: String(message || "").trim().slice(0, 120),
        customLogoUrl: finalLogoUrl,
        updatedAt: new Date().toISOString()
      };

      await put(FUNCTION_THEME_BLOB_PATH, JSON.stringify(payload), {
        access: "public",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
        token
      });

      return res.status(200).json({ ok: true, functionTheme: payload });
    }

    // 2. POST /api/looks — Password-protected shirt or pant upload from /admin
    if (req.method === "POST") {
      if (!isAuthorized(req)) {
        return res.status(401).json({ error: "Incorrect admin password." });
      }

      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { imageBase64, contentType, caption, category, tryOnModel } = body;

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
      const safeCategory = category === "pants" ? "pants" : "shirts";
      const slug = encodeCaptionSlug(caption);
      const pathname = PREFIX + Date.now() + "__" + safeCategory + "__" + slug + "." + ext;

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
          category: safeCategory,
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
