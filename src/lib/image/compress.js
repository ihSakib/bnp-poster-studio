export async function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("ছবি পড়া যায়নি।"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("ছবি লোড করা যায়নি।"));
    img.src = src;
  });
}

export async function compressImageFile(
  file,
  { maxWidth = 1400, maxHeight = 1400, quality = 0.84, mimeType = "image/jpeg" } = {}
) {
  if (!file) throw new Error("কোনো ছবি নির্বাচন করা হয়নি।");
  const isPng = file.type === "image/png";
  const outputMime = isPng ? "image/png" : mimeType;

  const dataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(dataUrl);

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  const scale = Math.min(1, maxWidth / width, maxHeight / height);
  width = Math.max(1, Math.round(width * scale));
  height = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!outputMime.includes("png")) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("ছবি সংকোচন করা যায়নি।"));
          return;
        }
        resolve({ blob, width, height, mimeType: outputMime });
      },
      outputMime,
      outputMime === "image/png" ? undefined : quality
    );
  });
}

export async function getCroppedImageBlob(
  imageSrc,
  pixelCrop,
  { outputType = "image/png", quality = 0.92, maxSide = 1200 } = {}
) {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const cropW = Math.max(1, pixelCrop.width);
  const cropH = Math.max(1, pixelCrop.height);
  const scale = Math.min(1, maxSide / Math.max(cropW, cropH));

  canvas.width = Math.round(cropW * scale);
  canvas.height = Math.round(cropH * scale);

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    cropW,
    cropH,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("ছবি ক্রপ করা যায়নি।"));
          return;
        }
        resolve(blob);
      },
      outputType,
      outputType === "image/png" ? undefined : quality
    );
  });
}

export async function createThumbnailBlobFromDataUrl(dataUrl, width = 360) {
  const img = await loadImage(dataUrl);
  const aspect = (img.naturalHeight || 1) / (img.naturalWidth || 1);
  const height = Math.round(width * aspect);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error("থাম্বনেইল তৈরি হয়নি।"));
        else resolve(blob);
      },
      "image/jpeg",
      0.78
    );
  });
}
