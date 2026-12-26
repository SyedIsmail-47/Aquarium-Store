/**
 * Catalog contract.
 *
 * A future admin portal should read and write this same shape
 * (as JSON or an API). Pages must not hardcode prices or product copy.
 */

export type CategoryId =
  | "plants"
  | "shrimp"
  | "driftwood"
  | "stones-dry-stock"
  | "equipment"
  | "cube-tanks";

export type Pastel = "mint" | "peach" | "butter" | "lilac" | "sky" | "blush";

export type BadgeId = "hot" | "new" | "low-stock" | "coming-soon";

export type Difficulty = "easy" | "medium" | "advanced";

export type Placement =
  | "foreground"
  | "midground"
  | "background"
  | "floating"
  | "epiphyte";

export type LightNeed = "low" | "medium" | "high";

export type Co2Need = "none" | "optional" | "required";

export type GrowthRate = "slow" | "medium" | "fast";

export type ShrimpColor = "black" | "red" | "yellow" | "orange";

export type SuitedFor = "planted" | "shrimp" | "all-tanks";

export type Photo = {
  src: string;
  alt: string;
  fit: "cover" | "contain";
  position?: string;
  author: string;
  license: string;
  licenseUrl?: string;
  sourcePage: string;
  note?: string;
};

export type SellOption = {
  id: string;
  /** Short label used in the WhatsApp message, e.g. "potted". */
  label: string;
  /** Price in PKR. Omit only on coming-soon options. */
  price?: number;
  /** Shown beside the price, e.g. "per bunch" or "size S". */
  unit?: string;
  dimensions?: string;
  note?: string;
};

type ProductBase = {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  /** Heading on the category page. Products in a group stay together. */
  group: string;
  photo: Photo;
  pastel: Pastel;
  badges: BadgeId[];
  summary: string;
  highlights: [string, string, string];
  tips: string[];
  inStock: boolean;
  stockCount?: number;
  beginnerPick?: boolean;
};

export type PlantProduct = ProductBase & {
  kind: "plant";
  latinName: string;
  difficulty: Difficulty;
  light: LightNeed;
  co2: Co2Need;
  growthRate: GrowthRate;
  height: string;
  placement: Placement;
  options: SellOption[];
};

export type HardscapeProduct = ProductBase & {
  kind: "hardscape";
  options: SellOption[];
  prepNotes: string;
  /** When set, the piece is sold by weight at this PKR rate. Size chips are not prices. */
  pricePerKg?: number;
};

export type DryStockProduct = ProductBase & {
  kind: "dry-stock";
  options: SellOption[];
  suitedFor: SuitedFor[];
  notes: string;
};

export type ShrimpProduct = ProductBase & {
  kind: "shrimp";
  variety: string;
  color: ShrimpColor;
  /** PKR for one pair. */
  pricePerPair: number;
  size: string;
  water: { temp: string; ph: string; gh: string };
  /** Minimum number of pairs. */
  minimumOrder: number;
  stockCount?: number;
};

export type EquipmentProduct = ProductBase & {
  kind: "equipment";
  options: SellOption[];
  features: string[];
  chips: { label: string; value: string }[];
  tankSizeRange: string;
};

export type PlannedOption = {
  id: string;
  label: string;
  note: string;
  /** Sample planned price. Not a live shop price. */
  plannedFrom?: number;
};

export type CubeProduct = ProductBase & {
  kind: "cube";
  comingSoon: true;
  plannedOptions: PlannedOption[];
};

export type Product =
  | PlantProduct
  | HardscapeProduct
  | DryStockProduct
  | ShrimpProduct
  | EquipmentProduct
  | CubeProduct;

export type Category = {
  id: CategoryId;
  name: string;
  short: string;
  blurb: string;
  icon: "plant" | "shrimp" | "wood" | "stone" | "gear" | "cube";
  pastel: Pastel;
  /** Cover photo used on the homepage category cards. */
  cover: string;
  coverAlt: string;
  /** Equipment, stones, and cube tanks are still sample data. */
  sample?: boolean;
};

export type BundleItem = {
  productId: string;
  optionId: string;
  qty: number;
};

export type Bundle = {
  id: string;
  name: string;
  tagline: string;
  pastel: Pastel;
  items: BundleItem[];
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  quote: string;
  /** Demo copy. Replace with real customer messages. */
  sample: true;
};

export type Catalog = {
  /** True while equipment, stones, dry stock, and cubes are still sample data. */
  sampleData: boolean;
  products: Product[];
  bundles: Bundle[];
  testimonials: Testimonial[];
};
