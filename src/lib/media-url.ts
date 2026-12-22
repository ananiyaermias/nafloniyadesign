// Keep hosted media reachable when this repository runs outside Lovable.
const MEDIA_ORIGIN = "https://nafloniyadesign.lovable.app";

export function mediaUrl(asset: { url: string }): string {
  return asset.url.startsWith("/__l5e/assets-v1/")
    ? new URL(asset.url, MEDIA_ORIGIN).href
    : asset.url;
}