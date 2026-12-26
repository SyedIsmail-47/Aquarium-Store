import { site } from "../data/site";

/** https://wa.me/<number>?text=<url-encoded message> */
export function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generalMessage(): string {
  return `Hi ${site.storeName}! I'd like to ask about stock and delivery.`;
}

export function generalWaLink(): string {
  return waLink(generalMessage());
}

export function currentPageUrl(path: string): string {
  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}

type OrderMessageInput = {
  name: string;
  optionLabel?: string;
  quantity?: number;
  /** Shrimp orders are counted in pairs and include the colour. */
  pairs?: boolean;
  color?: string;
  pageUrl: string;
  askCity?: boolean;
  city?: string;
  comingSoon?: boolean;
  /** Sample listings ask for today's price instead of placing a live order. */
  inquiry?: boolean;
  /** Driftwood is priced per kg. Ask for the weight or size, and name the style. */
  askWeight?: boolean;
  weight?: string;
  style?: string;
};

/**
 * Plant example:
 * Hi Haram Aquatics! I'd like to order: Java Fern (plant) x2. Page: <url>
 * Shrimp: colour, number of pairs, and delivery city.
 * Driftwood: style, plus a blank for the desired weight or size.
 */
export function orderMessage(input: OrderMessageInput): string {
  const option = input.optionLabel ? ` (${input.optionLabel})` : "";
  if (input.comingSoon) {
    return `Hi ${site.storeName}! I'd like to be first in line for: ${input.name}${option}. Page: ${input.pageUrl}`;
  }
  if (input.inquiry) {
    return `Hi ${site.storeName}! I'd like today's price and stock for: ${input.name}${option}. Page: ${input.pageUrl}`;
  }
  if (input.askWeight) {
    const style = input.style ?? input.name;
    const weight = input.weight?.trim();
    const weightBit = weight ? `${weight}.` : "";
    return `Hi ${site.storeName}! I'd like to order: ${input.name}. Style: ${style}. Desired weight/size: ${weightBit} Page: ${input.pageUrl}`;
  }
  if (input.pairs) {
    const qty = input.quantity ?? 1;
    const pairWord = qty === 1 ? "pair" : "pairs";
    const color = input.color ? `, color ${input.color}` : "";
    let text = `Hi ${site.storeName}! I'd like to order: ${input.name}${color}, ${qty} ${pairWord}.`;
    if (input.askCity) {
      const city = input.city?.trim();
      text += city ? ` Delivery city: ${city}.` : " Delivery city: ";
    }
    text += ` Page: ${input.pageUrl}`;
    return text;
  }
  const qty = input.quantity ?? 1;
  let text = `Hi ${site.storeName}! I'd like to order: ${input.name}${option} x${qty}.`;
  if (input.askCity) {
    const city = input.city?.trim();
    text += city ? ` Delivery city: ${city}.` : " Delivery city: ";
  }
  text += ` Page: ${input.pageUrl}`;
  return text;
}

export function bundleMessage(
  bundleName: string,
  lines: { label: string; qty: number }[],
  pageUrl: string,
): string {
  const list = lines.map((line) => `${line.label} x${line.qty}`).join(", ");
  return `Hi ${site.storeName}! I'd like to order the ${bundleName}: ${list}. Page: ${pageUrl}`;
}
