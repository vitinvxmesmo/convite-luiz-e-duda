export const GIFT_IMAGE_PLACEHOLDER = "/images/presentes-placeholder.svg";

export function getSafeGiftImageSrc(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const source = value.trim();
  if (!source || source.startsWith("//")) return null;
  if (source.startsWith("/")) return source;
  try {
    const url = new URL(source);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}
