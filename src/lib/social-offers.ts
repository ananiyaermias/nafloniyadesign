export const SOCIAL_OFFERS = [
  {
    name: "Golden Social Media Offer",
    price: "50,000",
    capture: "Mobile phone",
    videos: 25,
    photos: 15,
  },
  {
    name: "Premium Social Media Offer",
    price: "70,000",
    capture: "Professional camera",
    videos: 12,
    photos: 10,
  },
] as const;

export function socialOfferInquiry(offer: (typeof SOCIAL_OFFERS)[number]) {
  return `${offer.name} · ${offer.capture} · ${offer.price} ETB / month · ${offer.videos} videos + ${offer.photos} photos monthly`;
}