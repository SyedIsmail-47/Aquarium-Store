import { catalog, categories, heroPhoto } from "./catalog";
import type {
  Bundle,
  Category,
  CategoryId,
  Difficulty,
  Product,
  ShrimpColor,
  ShrimpProduct,
} from "./types";
import { formatRs } from "../lib/money";

export { catalog, categories, heroPhoto };

export const shrimpColorMeta: Record<
  ShrimpColor,
  { label: string; swatch: string }
> = {
  black: { label: "Black", swatch: "#1B2B34" },
  red: { label: "Red", swatch: "#E23D3D" },
  yellow: { label: "Yellow", swatch: "#FFC93C" },
  orange: { label: "Orange", swatch: "#FF7A59" },
};

const colorOrder: ShrimpColor[] = ["black", "red", "yellow", "orange"];

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getProduct(slug: string): Product | undefined {
  return catalog.products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product {
  const product = catalog.products.find((item) => item.id === id);
  if (!product) throw new Error(`Missing product ${id}`);
  return product;
}

export function productsInCategory(id: CategoryId): Product[] {
  return catalog.products.filter((product) => product.categoryId === id);
}

export function beginnerPicks(): Product[] {
  return catalog.products.filter((product) => product.beginnerPick);
}

export function shrimpColorsInStock(): ShrimpColor[] {
  const present = new Set(
    catalog.products
      .filter((product): product is ShrimpProduct => product.kind === "shrimp")
      .map((product) => product.color),
  );
  return colorOrder.filter((color) => present.has(color));
}

export function isSampleCategory(id: CategoryId): boolean {
  return getCategory(id)?.sample === true;
}

export function optionPrice(product: Product, optionId: string): number {
  if (product.kind === "shrimp") return product.pricePerPair;
  if (product.kind === "hardscape" && product.pricePerKg != null && optionId === "kg") {
    return product.pricePerKg;
  }
  if (product.kind === "cube") {
    const planned = product.plannedOptions.find((option) => option.id === optionId);
    return planned?.plannedFrom ?? 0;
  }
  const option = product.options.find((item) => item.id === optionId);
  if (!option || option.price == null) {
    throw new Error(`Missing price for ${product.id} / ${optionId}`);
  }
  return option.price;
}

export function optionLabel(product: Product, optionId: string): string | undefined {
  if (product.kind === "shrimp") return "per pair";
  if (product.kind === "cube") {
    return product.plannedOptions.find((option) => option.id === optionId)?.label;
  }
  return product.options.find((option) => option.id === optionId)?.label;
}

export function minPrice(product: Product): number | null {
  if (product.kind === "shrimp") return product.pricePerPair;
  if (product.kind === "hardscape" && product.pricePerKg != null) return product.pricePerKg;
  if (product.kind === "cube") return null;
  const prices = product.options
    .map((option) => option.price)
    .filter((price): price is number => price != null);
  if (!prices.length) return null;
  return Math.min(...prices);
}

export function cardPriceText(product: Product): string {
  if (product.kind === "cube") return "Coming soon";
  if (isSampleCategory(product.categoryId)) return "Sample · ask on WhatsApp";
  if (product.kind === "shrimp") return `${formatRs(product.pricePerPair)} per pair`;
  if (product.kind === "hardscape" && product.pricePerKg != null) {
    return `${formatRs(product.pricePerKg)} per kg`;
  }
  if (product.kind === "plant") {
    return product.options
      .filter((option) => option.price != null)
      .map((option) => `${formatRs(option.price ?? 0)}${option.unit ? ` ${option.unit}` : ""}`)
      .join(" · ");
  }
  const amount = minPrice(product);
  if (amount == null) return "Ask";
  if (product.kind === "hardscape" || product.kind === "dry-stock") {
    return `from ${formatRs(amount)}`;
  }
  const first = product.options[0]?.price;
  return formatRs(first ?? amount);
}

export function productSearchText(product: Product): string {
  const bits = [product.name, product.summary, product.group, product.categoryId];
  if (product.kind === "plant") bits.push(product.latinName, product.difficulty, product.placement, product.light);
  if (product.kind === "shrimp") bits.push(product.variety, product.color);
  return bits.join(" ").toLowerCase();
}

export function matchesQuery(product: Product, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return productSearchText(product).includes(needle);
}

export function stockText(product: Product): string | null {
  if (product.kind === "cube") return "Coming soon";
  if (product.kind === "shrimp") return null;
  if (product.kind === "hardscape" && product.pricePerKg != null) return null;
  if (product.kind === "hardscape" || product.kind === "dry-stock") {
    if (!product.inStock) return "Ask us";
    if (product.stockCount != null && product.stockCount <= 3) return "Low stock";
    return "In stock";
  }
  return null;
}

export function bundleUnitLines(bundle: Bundle): { label: string; qty: number; lineTotal: number }[] {
  return bundle.items.map((item) => {
    const product = getProductById(item.productId);
    const labelName = optionLabel(product, item.optionId);
    const label = labelName ? `${product.name} (${labelName})` : product.name;
    const lineTotal = optionPrice(product, item.optionId) * item.qty;
    return { label, qty: item.qty, lineTotal };
  });
}

export function bundleTotal(bundle: Bundle): number {
  return bundleUnitLines(bundle).reduce((sum, line) => sum + line.lineTotal, 0);
}

export function relatedProducts(product: Product, count = 4): Product[] {
  return catalog.products
    .filter((item) => item.categoryId === product.categoryId && item.id !== product.id)
    .slice(0, count);
}

export function countInCategory(id: CategoryId): number {
  return productsInCategory(id).length;
}

export function isDifficulty(value: string): value is Difficulty {
  return value === "easy" || value === "medium" || value === "advanced";
}

export function isShrimpColor(value: string): value is ShrimpColor {
  return value in shrimpColorMeta;
}
