import { describe, expect, it } from "vitest";
import { mediaUrl } from "../lib/media-url";

describe("exported media addresses", () => {
  it("loads Lovable-hosted media from its public origin instead of the local server", () => {
    expect(mediaUrl({ url: "/__l5e/assets-v1/example/flyer.png" })).toBe(
      "https://nafloniyadesign.lovable.app/__l5e/assets-v1/example/flyer.png",
    );
  });
  it("keeps normal bundled and already absolute addresses unchanged", () => {
    expect(mediaUrl({ url: "/assets/logo.png" })).toBe("/assets/logo.png");
    expect(mediaUrl({ url: "https://example.com/video.mp4" })).toBe("https://example.com/video.mp4");
  });
});