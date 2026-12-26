import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { SearchIcon } from "../components/Icons";
import { site } from "../data/site";
import type { CategoryId, Difficulty, LightNeed, Placement, Product, ShrimpColor } from "../data/types";
import {
  catalog,
  categories,
  getCategory,
  isDifficulty,
  isShrimpColor,
  matchesQuery,
  minPrice,
  productsInCategory,
  shrimpColorMeta,
  shrimpColorsInStock,
} from "../data/queries";
import { usePageTitle } from "../lib/title";

const placements: { id: Placement; label: string }[] = [
  { id: "foreground", label: "Foreground" },
  { id: "midground", label: "Midground" },
  { id: "background", label: "Background" },
  { id: "floating", label: "Floating" },
  { id: "epiphyte", label: "Wood and stone" },
];

const lights: { id: LightNeed; label: string }[] = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
];

function isPlacement(value: string): value is Placement {
  return placements.some((item) => item.id === value);
}

function isLight(value: string): value is LightNeed {
  return lights.some((item) => item.id === value);
}

function sortProducts(products: Product[], sort: string): Product[] {
  const copy = [...products];
  if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "price-asc" || sort === "price-desc") {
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

export function CatalogPage({ all = false }: { all?: boolean }) {
  const { categoryId = "" } = useParams();
  const category = all ? undefined : getCategory(categoryId);
  const [params, setParams] = useSearchParams();
  usePageTitle(all ? "All products" : category?.name ?? "Shop");
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const onChange = () => setIsMobile(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  if (!all && !category) {
    return (
      <div className="wrap page-miss">
        <h1>That category is not in the shop</h1>
        <Link to="/products">Browse all products</Link>
      </div>
    );
  }

  const query = params.get("q") ?? "";
  const difficulty = params.get("difficulty") ?? "";
  const placement = params.get("placement") ?? "";
  const light = params.get("light") ?? "";
  const color = params.get("color") ?? "";
  const group = params.get("group") ?? "";
  const selectedCategory = (params.get("category") ?? "") as CategoryId | "";
  const sort = params.get("sort") ?? (all ? "name" : "featured");
  const filtersParam = params.get("filters");
  const hideFilters = filtersParam === "hidden" || (filtersParam !== "shown" && isMobile);

  let products = all ? [...catalog.products] : productsInCategory(category!.id);
  if (all && selectedCategory) {
    products = products.filter((product) => product.categoryId === selectedCategory);
  }
  if (query) products = products.filter((product) => matchesQuery(product, query));
  if (isDifficulty(difficulty)) {
    products = products.filter((product) => product.kind === "plant" && product.difficulty === difficulty);
  }
  if (isPlacement(placement)) {
    products = products.filter((product) => product.kind === "plant" && product.placement === placement);
  }
  if (isLight(light)) {
    products = products.filter((product) => product.kind === "plant" && product.light === light);
  }
  if (isShrimpColor(color)) {
    products = products.filter((product) => product.kind === "shrimp" && product.color === color);
  }
  if (group) products = products.filter((product) => product.group === group);
  products = sortProducts(products, sort);

  const source = all ? catalog.products : productsInCategory(category!.id);
  const plantSource = source.filter((product) => product.kind === "plant");
  const groups = [...new Set(source.map((product) => product.group))];
  const showPlantFilters = all || category?.id === "plants";
  const showShrimpFilters = all || category?.id === "shrimp";

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  }

  function countWhere(check: (product: Product) => boolean) {
    return source.filter(check).length;
  }

  const title = all ? "All products" : category!.name;
  const blurb = all
    ? "Every plant, shrimp colour, driftwood style, and sample listing in one place. Live rates are in PKR. Delivery charges are separate."
    : category!.blurb;

  return (
    <div className="wrap catalog-page">
      <p className="crumb">
        <Link to="/">Home</Link>
        <span>/</span>
        {all ? <span>All products</span> : (
          <>
            <Link to="/products">Products</Link>
            <span>/</span>
            <span>{category!.name}</span>
          </>
        )}
      </p>
      <h1 className="page-title">{title}</h1>
      <p className="lede">{blurb}</p>
      {!all && category?.sample ? (
        <p className="notice">{site.sampleNotice}</p>
      ) : (
        <p className="notice">{site.priceNote}</p>
      )}
      {!all && category?.id === "plants" ? <p className="muted">{site.bunchNote}.</p> : null}

      <div className="catalog-toolbar">
        <div className="toolbar-left">
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => setParam("filters", hideFilters ? "shown" : "hidden")}
          >
            {hideFilters ? "Show filters" : "Hide filters"}
          </button>
          <span className="count-label">
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </div>
        <label className="sort">
          Sort by
          <select
            value={sort}
            onChange={(event) => setParam("sort", event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="name">Alphabetically, A–Z</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className={hideFilters ? "catalog-layout filters-hidden" : "catalog-layout"}>
        {hideFilters ? null : (
          <aside className="filters-panel" aria-label="Filters">
            <label className="search-field">
              <SearchIcon />
              <input
                value={query}
                onChange={(event) => setParam("q", event.target.value)}
                placeholder="Search"
              />
            </label>

            {all ? (
              <div className="filter-group">
                <h2>Category</h2>
                {categories.map((item) => (
                  <label key={item.id} className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === item.id}
                      onChange={() => setParam("category", item.id)}
                    />
                    {item.name}
                    <span className="filter-count">{countInCategorySafe(item.id)}</span>
                  </label>
                ))}
                {selectedCategory ? (
                  <button className="text-link" type="button" onClick={() => setParam("category", "")}>
                    Clear category
                  </button>
                ) : null}
              </div>
            ) : null}

            {showPlantFilters && plantSource.length > 0 ? (
              <>
                <div className="filter-group">
                  <h2>Difficulty</h2>
                  {(["easy", "medium", "advanced"] as Difficulty[]).map((value) => (
                    <label key={value} className="filter-option">
                      <input
                        type="radio"
                        name="difficulty"
                        checked={difficulty === value}
                        onChange={() => setParam("difficulty", value)}
                      />
                      {value[0].toUpperCase() + value.slice(1)}
                      <span className="filter-count">
                        {countWhere((product) => product.kind === "plant" && product.difficulty === value)}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="filter-group">
                  <h2>Placement</h2>
                  {placements.map((item) => (
                    <label key={item.id} className="filter-option">
                      <input
                        type="radio"
                        name="placement"
                        checked={placement === item.id}
                        onChange={() => setParam("placement", item.id)}
                      />
                      {item.label}
                      <span className="filter-count">
                        {countWhere((product) => product.kind === "plant" && product.placement === item.id)}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="filter-group">
                  <h2>Light</h2>
                  {lights.map((item) => (
                    <label key={item.id} className="filter-option">
                      <input
                        type="radio"
                        name="light"
                        checked={light === item.id}
                        onChange={() => setParam("light", item.id)}
                      />
                      {item.label}
                      <span className="filter-count">
                        {countWhere((product) => product.kind === "plant" && product.light === item.id)}
                      </span>
                    </label>
                  ))}
                </div>
              </>
            ) : null}

            {showShrimpFilters ? (
              <div className="filter-group">
                <h2>Shrimp colour</h2>
                {shrimpColorsInStock().map((id: ShrimpColor) => (
                  <label key={id} className="filter-option">
                    <input
                      type="radio"
                      name="color"
                      checked={color === id}
                      onChange={() => setParam("color", id)}
                    />
                    {shrimpColorMeta[id].label}
                  </label>
                ))}
              </div>
            ) : null}

            {groups.length > 1 ? (
              <div className="filter-group">
                <h2>Group</h2>
                {groups.map((name) => (
                  <label key={name} className="filter-option">
                    <input
                      type="radio"
                      name="group"
                      checked={group === name}
                      onChange={() => setParam("group", name)}
                    />
                    {name}
                  </label>
                ))}
              </div>
            ) : null}

            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => setParams(new URLSearchParams())}
            >
              Clear filters
            </button>
          </aside>
        )}

        <div>
          {products.length === 0 ? (
            <p className="empty">Nothing matches those filters. Clear them to see the full list.</p>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function countInCategorySafe(id: CategoryId) {
  return catalog.products.filter((product) => product.categoryId === id).length;
}
