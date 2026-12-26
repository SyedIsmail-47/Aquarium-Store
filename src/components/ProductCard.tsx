import { Link } from "react-router-dom";
import type { Product } from "../data/types";
import { cardPriceText, getCategory, isSampleCategory } from "../data/queries";

const difficultyLabel = {
  easy: "Easy",
  medium: "Medium",
  advanced: "Advanced",
} as const;

const placementLabel = {
  foreground: "Foreground",
  midground: "Midground",
  background: "Background",
  floating: "Floating",
  epiphyte: "Wood and stone",
} as const;

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const price = cardPriceText(product);
  return (
    <article className="pcard">
      <Link className="pcard-link" to={`/p/${product.slug}`}>
        <div className="pcard-photo">
          <img
            src={product.photo.src}
            alt={product.photo.alt}
            className={product.photo.fit}
            style={{ objectPosition: product.photo.position ?? "center" }}
            loading="lazy"
          />
        </div>
        <h3>{product.name}</h3>
        {product.kind === "plant" ? <p className="card-sub">{product.latinName}</p> : null}
        {product.kind === "shrimp" ? <p className="card-sub">{product.variety}</p> : null}
        {product.kind !== "plant" && product.kind !== "shrimp" ? (
          <p className="card-sub">{category?.short ?? product.group}</p>
        ) : null}
        <p className="card-price">{price}</p>
        <div className="badge-row">
          {product.kind === "plant" ? <span className="badge">{difficultyLabel[product.difficulty]}</span> : null}
          {product.kind === "plant" ? <span className="badge">{placementLabel[product.placement]}</span> : null}
          {product.kind === "cube" ? <span className="badge">Coming soon</span> : null}
          {isSampleCategory(product.categoryId) && product.kind !== "cube" ? (
            <span className="badge">Sample</span>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
