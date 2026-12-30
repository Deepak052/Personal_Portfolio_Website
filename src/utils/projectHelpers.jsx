import React from "react";

export function normalizeExternalUrl(url) {
  if (!url || typeof url !== "string") return "";
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function renderHighlightItem(item) {
  if (typeof item !== "string") return item;
  const colonIdx = item.indexOf(":");
  if (colonIdx > 0 && colonIdx <= 42) {
    const label = item.slice(0, colonIdx + 1);
    const rest = item.slice(colonIdx + 1);
    return (
      <>
        <strong className="project-highlight-label">{label}</strong>
        {rest}
      </>
    );
  }
  return item;
}
