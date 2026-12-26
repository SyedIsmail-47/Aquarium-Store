/**
 * Shop identity. Change it here and the header, footer, titles,
 * and WhatsApp text follow.
 *
 * WhatsApp digits are international, with no + and no spaces.
 * Pakistan mobiles drop the leading 0 and prefix 92:
 * 0332-8421247 → 923328421247
 */
export const site = {
  storeName: "Haram Aquatics",
  tagline: "Quality is our identity",
  ownerName: "Ahsan",
  city: "Lahore",
  country: "Pakistan",
  cityLine: "Lahore, Pakistan",
  deliveryLine: "Delivery all over Pakistan",
  /** Shown beside live prices and in the footer. */
  deliveryCharges: "Delivery charges separate",
  priceNote: "Prices in PKR. Delivery charges separate.",
  /** On plant pages and the plant category. */
  bunchNote: "1 Bunch = 5 to 6 stems",
  sampleNotice:
    "Equipment, stones, sand, gravel, soil, and cube tanks are sample listings. Ask on WhatsApp for today's prices.",
  /** wa.me number. The only phone used anywhere on the site. */
  whatsappNumber: "923328421247",
  /** Shown in the header, footer, and contact area. */
  whatsappDisplay: "0332-8421247",
  facebookUrl: "https://www.facebook.com/profile.php?id=61578088991107",
  instagramUrl: "https://www.instagram.com/haramaquatics",
  instagramHandle: "@haramaquatics",
  currencyLabel: "Rs",
} as const;

export const telHref = `tel:+${site.whatsappNumber}`;
