import { toPng, toJpeg } from "html-to-image";
import { safeFilename } from "@/lib/utils/bengali";

async function waitForFonts() {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue anyway
    }
  }
}

async function waitForImages(element) {
  const imgs = Array.from(element.querySelectorAll("img"));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        setTimeout(done, 4500);
      });
    })
  );
}

export async function renderNodeToDataUrl(
  node,
  { format = "png", width = 1080, height = 1350, quality = 0.94, pixelRatio = 1 } = {}
) {
  if (!node) throw new Error("পোস্টার ক্যানভাস পাওয়া যায়নি।");

  await waitForFonts();
  await waitForImages(node);

  // Brief paint settle so Bengali shaping & images stabilize
  await new Promise((r) => setTimeout(r, 120));

  const options = {
    width,
    height,
    canvasWidth: width * pixelRatio,
    canvasHeight: height * pixelRatio,
    pixelRatio,
    cacheBust: false,
    skipAutoScale: true,
    style: {
      transform: "none",
      transformOrigin: "top left",
      width: `${width}px`,
      height: `${height}px`,
    },
  };

  if (format === "jpg" || format === "jpeg") {
    return await toJpeg(node, {
      ...options,
      quality,
      backgroundColor: "#ffffff",
    });
  }
  return await toPng(node, options);
}

export function dataUrlToBlob(dataUrl) {
  const [meta, base64] = dataUrl.split(",");
  const mime = meta?.match(/:(.*?);/)?.[1] || "image/png";
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function downloadDataUrl(dataUrl, filename, format = "png") {
  const ext = format === "jpeg" ? "jpg" : format;
  const cleanName = safeFilename(filename);
  const finalName = cleanName.toLowerCase().endsWith(`.${ext}`)
    ? cleanName
    : `${cleanName}.${ext}`;

  const link = document.createElement("a");
  link.download = finalName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return finalName;
}
