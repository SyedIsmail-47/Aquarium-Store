import { existsSync } from "node:fs";
import { join } from "node:path";
import { catalog } from "../data/catalog";
import { site } from "../data/site";
import { bundleTotal, bundleUnitLines, cardPriceText, getProduct, getProductById } from "../data/queries";
import { showcasePins } from "../data/showcase";
import { bundleMessage, orderMessage, waLink } from "./whatsapp";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    console.error(message);
    process.exit(1);
  }
}

assert(site.storeName === "Haram Aquatics", "store name");
assert(site.whatsappDisplay === "0332-8421247", "display number");
assert(site.whatsappNumber === "923328421247", "wa number");
assert(site.whatsappNumber === `92${site.whatsappDisplay.replace(/\D/g, "").slice(1)}`, "number matches display");
assert(site.tagline === "Quality is our identity", "tagline");
assert(site.deliveryCharges === "Delivery charges separate", "delivery charges");
assert(site.bunchNote === "1 Bunch = 5 to 6 stems", "bunch note");
assert(site.facebookUrl.startsWith("https://www.facebook.com/"), "facebook");
assert(site.instagramUrl === "https://www.instagram.com/haramaquatics", "instagram");

const sample = orderMessage({
  name: "Java Fern",
  optionLabel: "plant",
  quantity: 2,
  pageUrl: "https://haram.example/p/java-fern",
});
assert(
  sample ===
    "Hi Haram Aquatics! I'd like to order: Java Fern (plant) x2. Page: https://haram.example/p/java-fern",
  `plant message was: ${sample}`,
);

const shrimp = orderMessage({
  name: "Red Shrimp",
  quantity: 2,
  pairs: true,
  color: "Red",
  pageUrl: "https://haram.example/p/red-shrimp",
  askCity: true,
  city: "Karachi",
});
assert(shrimp.includes("color Red"), shrimp);
assert(shrimp.includes("2 pairs"), shrimp);
assert(shrimp.includes("Delivery city: Karachi."), shrimp);

const blankCity = orderMessage({
  name: "Red Shrimp",
  quantity: 2,
  pairs: true,
  color: "Red",
  pageUrl: "https://haram.example/p/red-shrimp",
  askCity: true,
  city: "  ",
});
assert(blankCity.includes("Delivery city: "), blankCity);
assert(!blankCity.includes("Delivery city: ."), blankCity);

const soon = orderMessage({
  name: "Planted-ready 1-ft Cube",
  optionLabel: "with light and soil",
  pageUrl: "https://haram.example/p/planted-ready-cube",
  comingSoon: true,
});
assert(soon.startsWith("Hi Haram Aquatics! I'd like to be first in line for:"), soon);

const wood = orderMessage({
  name: "Spider wood",
  pageUrl: "https://haram.example/p/spider-wood",
  askWeight: true,
  style: "Spider wood",
  weight: "1 kg",
});
assert(wood.includes("Style: Spider wood."), wood);
assert(wood.includes("Desired weight/size: 1 kg."), wood);
const woodBlank = orderMessage({
  name: "Spider wood",
  pageUrl: "https://haram.example/p/spider-wood",
  askWeight: true,
  style: "Spider wood",
});
assert(woodBlank.includes("Desired weight/size: "), woodBlank);
assert(!woodBlank.includes("Rs "), woodBlank);

const link = waLink(sample);
assert(link.startsWith("https://wa.me/923328421247?text="), link);
assert(decodeURIComponent(link.split("text=")[1]) === sample, "round trip");
assert(!link.includes("923000000000"), "no placeholder number");
assert(!sample.includes("Aqua Store"), "no old name");

const slugs = new Set<string>();
for (const product of catalog.products) {
  assert(!slugs.has(product.slug), `duplicate slug ${product.slug}`);
  slugs.add(product.slug);
  const file = join(process.cwd(), "public", product.photo.src.replace(/^\//, ""));
  assert(existsSync(file), `missing image ${product.photo.src}`);
  assert(product.highlights.length === 3, `${product.id} highlights`);
}

for (const bundle of catalog.bundles) {
  for (const item of bundle.items) {
    const product = getProductById(item.productId);
    if (product.kind !== "shrimp" && product.kind !== "cube") {
      assert(
        product.options.some((option) => option.id === item.optionId),
        `${bundle.id} bad option ${item.optionId}`,
      );
    }
  }
  const total = bundleTotal(bundle);
  assert(total > 0, `${bundle.id} total`);
  const message = bundleMessage(bundle.name, bundleUnitLines(bundle), "https://haram.example/#bundles");
  assert(message.includes("Haram Aquatics"), message);
  assert(message.includes(bundle.name), message);
}

const counts = {
  plants: catalog.products.filter((p) => p.categoryId === "plants").length,
  shrimp: catalog.products.filter((p) => p.categoryId === "shrimp").length,
  driftwood: catalog.products.filter((p) => p.categoryId === "driftwood").length,
  stones: catalog.products.filter((p) => p.categoryId === "stones-dry-stock").length,
  equipment: catalog.products.filter((p) => p.categoryId === "equipment").length,
  cubes: catalog.products.filter((p) => p.categoryId === "cube-tanks").length,
};
assert(counts.plants === 27, `plants ${counts.plants}`);
assert(counts.shrimp === 4, `shrimp ${counts.shrimp}`);
assert(counts.driftwood === 4, `wood ${counts.driftwood}`);
assert(counts.stones === 6, `stones ${counts.stones}`);
assert(counts.equipment === 6, `gear ${counts.equipment}`);
assert(counts.cubes === 3, `cubes ${counts.cubes}`);

const fern = getProductById("java-fern");
assert(cardPriceText(fern) === "Rs 550 per plant", cardPriceText(fern));
const sag = getProductById("dwarf-sagittaria");
assert(cardPriceText(sag) === "Rs 450 per bunch", cardPriceText(sag));
const sess = getProductById("sessiflora");
assert(cardPriceText(sess) === "Rs 400 per bunch", cardPriceText(sess));
const crypt = getProductById("crypto-wendtii");
assert(cardPriceText(crypt).includes("Rs 300 size S"), cardPriceText(crypt));
assert(cardPriceText(crypt).includes("Rs 400 size L"), cardPriceText(crypt));
assert(cardPriceText(getProductById("anubias-jumbo")) === "Rs 2,550 per plant", "jumbo");
assert(cardPriceText(getProductById("anubias-pinto")) === "Rs 2,050 per plant", "pinto");
assert(cardPriceText(getProductById("samolus")).includes("Rs 850 size L"), "samolus");

for (const product of catalog.products) {
  if (product.kind === "shrimp") {
    assert(product.pricePerPair === 400, product.id);
    assert(cardPriceText(product) === "Rs 400 per pair", product.id);
  }
  if (product.categoryId === "driftwood" && product.kind === "hardscape") {
    assert(product.pricePerKg === 4300, product.id);
    assert(cardPriceText(product) === "Rs 4,300 per kg", cardPriceText(product));
    assert(!product.options.some((option) => option.id === "small"), `${product.id} size price`);
  }
}

for (const pin of showcasePins) {
  assert(getProduct(pin.slug), `showcase pin missing ${pin.slug}`);
  assert(pin.x > 2 && pin.x < 98 && pin.y > 2 && pin.y < 98, `pin ${pin.slug} is off the photo`);
}

console.log("whatsapp and catalog checks passed", counts);
