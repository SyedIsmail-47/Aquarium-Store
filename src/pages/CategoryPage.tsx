import { Link, useParams, useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { site } from "../data/site";
import type { Product } from "../data/types";
import {
  getCategory,
  isDifficulty,
  isShrimpColor,
  minPrice,
  productsInCategory,
  shrimpColorMeta,
  shrimpColorsInStock,
} from "../data/queries";
import { usePageTitle } from "../lib/title";

function groupsOf(products: Product[]): { name: string; items: Product[] }[] {
  const order: string[] = [];
  const map = new Map<string, Product[]>();
  for (const product of products) {
    const list = map.get(product.group);
    if (list) list.push(product);
    else {
      map.set(product.group, [product]);
      order.push(product.group);
    }
  }
  return order.map((name) => ({ name, items: map.get(name) ?? [] }));
}

function sortProducts(products: Product[], sort: string): Product[] {
  const copy = [...products];
  if (sort === "name") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "price-asc" || sort === "price-desc") {
    copy.sort((a, b) => {
      const left = minPrice(a);
      const right = minPrice(b);
      const aPrice = left ?? (sort === "price-asc" ? Number.MAX_SAFE_INTEGER : -1);
      const bPrice = right ?? (sort === "price-asc" ? Number.MAX_SAFE_INTEGER : -1);
      return sort === "price-asc" ? aPrice - bPrice : bPrice - aPrice;
    });
  }
  return copy;
}

export function CategoryPage() {
  const { categoryId = "" } = useParams();
  const category = getCategory(categoryId);
  const [params, setParams] = useSearchParams();
  usePageTitle(category?.name ?? "Shop");

  if (!category) {
    return (
      <div className="wrap page-miss">
        <h1>That shelf isn't here</h1>
        <Link to="/">Back to Haram Aquatics</Link>
      </div>
    );
  }

  const difficulty = params.get("difficulty") ?? "";
  const color = params.get("color") ?? "";
  const sort = params.get("sort") ?? "featured";

  let products = productsInCategory(category.id);
  if (category.id === "plants" && isDifficulty(difficulty)) {
    products = products.filter((product) => product.kind === "plant" && product.difficulty === difficulty);
  }
  if (category.id === "shrimp" && isShrimpColor(color)) {
    products = products.filter((product) => product.kind === "shrimp" && product.color === color);
  }
  products = sortProducts(products, sort);
  const groups = groupsOf(products);

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  return (
    <div className="wrap category-page">
      <p className="kicker">{site.storeName}</p>
      <h1>{category.name}</h1>
      <p className="lede">{category.blurb}</p>
      {category.sample ? <p className="sample-banner">{site.sampleNotice}</p> : <p className="rate-note">{site.priceNote}</p>}
      {category.id === "plants" ? <p className="rate-note">{site.bunchNote}</p> : null}

      <div className="toolbar">
        {category.id === "plants" && (
          <div className="filters" role="group" aria-label="Difficulty">
            {[
              ["", "All"],
              ["easy", "Easy"],
              ["medium", "Medium"],
              ["advanced", "Advanced"],
            ].map(([value, label]) => (
              <button
                key={label}
                type="button"
                className={difficulty === value ? "chip is-on" : "chip"}
                aria-pressed={difficulty === value}
                onClick={() => setParam("difficulty", value)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {category.id === "shrimp" && (
          <div className="filters" role="group" aria-label="Colour">
            <button
              type="button"
              className={color === "" ? "chip is-on" : "chip"}
              aria-pressed={color === ""}
              onClick={() => setParam("color", "")}
            >
              All
            </button>
            {shrimpColorsInStock().map((id) => (
              <button
                key={id}
                type="button"
                className={color === id ? "chip is-on" : "chip"}
                aria-pressed={color === id}
                onClick={() => setParam("color", id)}
              >
                <span className="mini-swatch" style={{ background: shrimpColorMeta[id].swatch }} />
                {shrimpColorMeta[id].label}
              </button>
            ))}
          </div>
        )}
        <label className="sort">
          Sort
          <select value={sort} onChange={(event) => setParam("sort", event.target.value === "featured" ? "" : event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      {groups.length === 0 ? (
        <p className="empty">
          Nothing in this filter.{" "}
          <button type="button" className="texty" onClick={() => setParams(new URLSearchParams())}>
            Clear filters
          </button>
        </p>
      ) : (
        groups.map((group) => (
          <section key={group.name} className="group">
            <h2>{group.name}</h2>
            <div className="card-grid">
              {group.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
