// Automatically discovers all image/SVG files placed in src/assets/Projects/
// Drop any new .png, .jpg, .jpeg, .webp, .gif, or .svg file there and reference it by filename in src/data.json.
const imageModules = import.meta.glob(
  "../assets/Projects/*.{png,jpg,jpeg,webp,gif,svg}",
  { eager: true, import: "default" }
);

const imagesByFilename = {};
for (const [path, url] of Object.entries(imageModules)) {
  const filename = path.split("/").pop();
  imagesByFilename[filename] = url;
  // Also index lowercase filename without extension for forgiving lookup
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, "").toLowerCase();
  if (!imagesByFilename[nameWithoutExt]) {
    imagesByFilename[nameWithoutExt] = url;
  }
}

export const availableProjectImages = Object.keys(imageModules)
  .map((path) => path.split("/").pop())
  .sort((a, b) => a.localeCompare(b));

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
      <rect width="640" height="400" rx="16" fill="#0f172a"/>
      <rect x="24" y="24" width="592" height="352" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" stroke-dasharray="8 8"/>
      <text x="320" y="195" text-anchor="middle" fill="#83c9ff" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700">Project Preview</text>
      <text x="320" y="226" text-anchor="middle" fill="#94a3b8" font-family="Segoe UI, Arial, sans-serif" font-size="13">Add an image to src/assets/Projects/ or paste a URL</text>
    </svg>`
  );

export function resolveProjectImage(imageValue) {
  if (!imageValue || typeof imageValue !== "string") {
    return FALLBACK_IMAGE;
  }

  const trimmed = imageValue.trim();
  if (!trimmed) return FALLBACK_IMAGE;

  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }

  return (
    imagesByFilename[trimmed] ||
    imagesByFilename[trimmed.toLowerCase()] ||
    imagesByFilename[trimmed.replace(/\.[^/.]+$/, "").toLowerCase()] ||
    FALLBACK_IMAGE
  );
}
