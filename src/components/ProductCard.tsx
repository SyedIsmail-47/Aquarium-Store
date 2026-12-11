import { Link } from "react-router-dom";
import type { Product } from "../data/types";
import { cardPriceText, isSampleCategory, stockText } from "../data/queries";

const difficultyLabel = {
  easy: "Easy",
  medium: "Medium",
  advanced: "Advanced",
} as const;

type Sticker = { label: string; tone: string };

function stickersFor(product: Product): Sticker[] {
  const stickers: Sticker[] = [];
  if (product.kind === "cube") stickers.push({ label: "Coming soon", tone: "soon" });
  else if (isSampleCategory(product.categoryId)) {
    stickers.push({ label: "Sample", tone: "sample" });
  }
  if (product.kind === "plant") {
    stickers.push({
      label: difficultyLabel[product.difficulty],
      tone: product.difficulty,
    });
  }
  if (product.badges.includes("hot")) stickers.push({ label: "Hot", tone: "hot" });
  if (product.badges.includes("new")) stickers.push({ label: "New", tone: "new" });
  const stock = stockText(product);
  if (
    stock &&
    (product.kind === "hardscape" ||
      product.kind === "dry-stock" ||
      product.kind === "shrimp")
  ) {
    stickers.push({ label: stock, tone: stock === "Low stock" ? "low" : "stock" });
  }
  return stickers.slice(0, 3);
}

export function ProductCard({ product }: { product: Product }) {
  const price = cardPriceText(product);
  return (
    <article className="pcard">
      <Link className="pcard-link" to={`/p/${product.slug}`}>
        <div className="stickers">
          {stickersFor(product).map((sticker) => (
            <span key={sticker.label} className={`sticker tone-${sticker.tone}`}>
              {sticker.label}
            </span>
          ))}
        </div>
        <div className={`cutout pastel-${product.pastel}`}>
          <img
            src={product.photo.src}
            alt={product.photo.alt}
            className={product.photo.fit}
            style={{ objectPosition: product.photo.position ?? "center" }}
            loading="lazy"
          />
        </div>
        <h3>{product.name}</h3>
        {product.kind === "shrimp" && <p className="card-sub">{product.variety}</p>}
        {product.kind === "equipment" && <p className="card-sub">{product.summary}</p>}
        {product.kind === "dry-stock" && (
          <p className="card-sub">
            {product.suitedFor.map((item) => item.replace("-", " ")).join(" · ")}
          </p>
        )}
        <p className={`price-tag${product.kind === "cube" ? " is-soon" : ""}`}>{price}</p>
      </Link>
    </article>
  );
}
