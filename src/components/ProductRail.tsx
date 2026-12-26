import { useRef } from "react";
import type { Product } from "../data/types";
import { ProductCard } from "./ProductCard";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProductRail({
  products,
  label,
}: {
  products: Product[];
  label: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    const amount = Math.max(240, Math.round(node.clientWidth * 0.8));
    node.scrollBy({
      left: direction * amount,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  return (
    <div className="rail-wrap">
      <div className="rail-tools">
        <button type="button" className="rail-btn" onClick={() => move(-1)} aria-label={`Previous ${label}`}>
          ‹
        </button>
        <button type="button" className="rail-btn" onClick={() => move(1)} aria-label={`Next ${label}`}>
          ›
        </button>
      </div>
      <div className="rail" ref={scroller} tabIndex={0} aria-label={label}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
