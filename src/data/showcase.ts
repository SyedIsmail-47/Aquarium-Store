import { heroPhoto } from "./catalog";
import type { Difficulty } from "./types";

/**
 * Pins on the homepage tank photo. The photograph is an example planted
 * aquarium, not a Haram Aquatics display. Each pin points at a plant,
 * piece of wood, or shrimp the shop actually sells that looks like that
 * part of the picture.
 */
export const showcasePhoto = {
  src: "/images/tank-root.jpg",
  alt: "Example planted aquarium with driftwood, stem plants, and shrimp",
  width: 1160,
  height: 781,
  credit: "Snehayan, CC BY 4.0",
  sourcePage: "https://commons.wikimedia.org/wiki/File:Live_planted_aquarium_with_neocaridina_shrimp.jpg",
};

export type ShowcasePin = {
  slug: string;
  /** Percent from the left of the photo. */
  x: number;
  /** Percent from the top of the photo. */
  y: number;
};

export const showcasePins: ShowcasePin[] = [
  { slug: "java-fern", x: 8, y: 46 },
  { slug: "root-wood", x: 27, y: 58 },
  { slug: "bacopa", x: 46, y: 36 },
  { slug: "pearlweed", x: 56, y: 62 },
  { slug: "orange-shrimp", x: 47, y: 78 },
  { slug: "sessiflora", x: 80, y: 42 },
  { slug: "java-moss", x: 72, y: 86 },
];

export type DemandLevel = 1 | 2 | 3 | 4 | 5;

export type DifficultyGuide = {
  id: Difficulty;
  title: string;
  summary: string;
  light: DemandLevel;
  co2: DemandLevel;
  fertilizer: DemandLevel;
};

export const difficultyGuides: DifficultyGuide[] = [
  {
    id: "easy",
    title: "Easy",
    summary: "These plants cope with ordinary light and a simple routine. A good place to start a first planted tank.",
    light: 2,
    co2: 1,
    fertilizer: 2,
  },
  {
    id: "medium",
    title: "Medium",
    summary: "They grow best with steadier light and regular feeding. Fine once the tank is settled.",
    light: 3,
    co2: 3,
    fertilizer: 3,
  },
  {
    id: "advanced",
    title: "Advanced",
    summary: "These plants want strong light, added CO2, and close care. None are on the current rate list yet.",
    light: 5,
    co2: 5,
    fertilizer: 4,
  },
];

export { heroPhoto };
