import { describe, expect, it } from "vitest";
import { SOCIAL_OFFERS, socialOfferInquiry } from "../lib/social-offers";

describe("monthly social offer selections", () => {
  it("prefills the phone offer with its monthly price, videos, and photos", () => {
    expect(socialOfferInquiry(SOCIAL_OFFERS[0])).toBe(
      "Golden Social Media Offer · Mobile phone · 50,000 ETB / month · 25 videos + 15 photos monthly",
    );
  });

  it("prefills the camera offer with its monthly price, videos, and photos", () => {
    expect(socialOfferInquiry(SOCIAL_OFFERS[1])).toBe(
      "Premium Social Media Offer · Professional camera · 70,000 ETB / month · 12 videos + 10 photos monthly",
    );
  });
});