import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { CheckIcon, SpecIcon, WhatsAppIcon } from "../components/Icons";
import { useOrder } from "../context/OrderContext";
import { site } from "../data/site";
import type { Product, SellOption } from "../data/types";
import {
  getCategory,
  getProduct,
  isSampleCategory,
  relatedProducts,
  shrimpColorMeta,
} from "../data/queries";
import { formatRs } from "../lib/money";
import { currentPageUrl, orderMessage, waLink } from "../lib/whatsapp";
import { usePageTitle } from "../lib/title";

const placementLabel = {
  foreground: "Foreground",
  midground: "Midground",
  background: "Background",
  floating: "Floating",
  epiphyte: "On wood or rock",
} as const;

const lightLabel = { low: "Low", medium: "Medium", high: "High" } as const;
const co2Label = { none: "No CO2", optional: "CO2 optional", required: "CO2 needed" } as const;
const growthLabel = { slow: "Slow", medium: "Steady", fast: "Fast" } as const;

const suitedLabel = {
  planted: "Planted tanks",
  shrimp: "Shrimp",
  "all-tanks": "Any tank",
} as const;

export function ProductPage() {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  usePageTitle(product?.name ?? "Product");

  if (!product) {
    return (
      <div className="wrap page-miss">
        <h1>We can't find that one</h1>
        <Link to="/">Back to Haram Aquatics</Link>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const { setOrder } = useOrder();
  const perKg = product.kind === "hardscape" && product.pricePerKg != null;
  const initialOption =
    product.kind === "cube"
      ? product.plannedOptions[0].id
      : product.kind === "shrimp"
        ? "pair"
        : product.options[0].id;
  const [optionId, setOptionId] = useState(initialOption);
  const [qty, setQty] = useState(product.kind === "shrimp" ? product.minimumOrder : 1);
  const [city, setCity] = useState("");
  const [weight, setWeight] = useState("");

  const selected = useMemo(() => {
    if (product.kind === "shrimp") {
      return {
        label: undefined as string | undefined,
        price: product.pricePerPair,
        unit: "per pair" as string | undefined,
        dimensions: undefined as string | undefined,
      };
    }
    if (product.kind === "cube") {
      const planned = product.plannedOptions.find((option) => option.id === optionId) ?? product.plannedOptions[0];
      return { label: planned.label, price: planned.plannedFrom, unit: undefined, dimensions: planned.note };
    }
    if (product.kind === "hardscape" && product.pricePerKg != null) {
      return { label: product.name, price: product.pricePerKg, unit: "per kg", dimensions: undefined };
    }
    const option = product.options.find((item) => item.id === optionId) ?? product.options[0];
    return { label: option.label, price: option.price, unit: option.unit, dimensions: option.dimensions, note: option.note };
  }, [optionId, product]);

  const pageUrl = currentPageUrl(`/p/${product.slug}`);
  const message = orderMessage({
    name: product.name,
    optionLabel: perKg ? undefined : selected.label,
    quantity: perKg ? undefined : qty,
    pairs: product.kind === "shrimp",
    color: product.kind === "shrimp" ? shrimpColorMeta[product.color].label : undefined,
    pageUrl,
    askCity: product.kind === "shrimp",
    city,
    comingSoon: product.kind === "cube",
    askWeight: perKg,
    weight,
    style: perKg ? product.name : undefined,
  });
  const href = waLink(message);
  const cta = product.kind === "cube" ? "Message us to be first" : "Order on WhatsApp";

  useEffect(() => {
    setOrder({ href, label: product.kind === "cube" ? "Be first" : "Order" });
    return () => setOrder(null);
  }, [href, product.kind, setOrder]);

  const unit = selected.price ?? 0;
  const total = product.kind === "cube" || perKg ? null : unit * qty;
  const minQty = product.kind === "shrimp" ? product.minimumOrder : 1;
  const priceText =
    product.kind === "cube"
      ? "Coming soon"
      : `${formatRs(unit)}${selected.unit ? ` ${selected.unit}` : ""}`;
  const showOptions =
    product.kind !== "shrimp" && product.kind !== "cube" && !perKg && product.options.length > 1;

  return (
    <article className="product-page">
      <div className="wrap">
        <p className="crumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true"> / </span>
          {category ? <Link to={`/c/${category.id}`}>{category.name}</Link> : null}
        </p>
        <div className="product-hero">
          <div className={`photo-panel pastel-${product.pastel}`}>
            <img
              src={product.photo.src}
              alt={product.photo.alt}
              className={product.photo.fit}
              style={{ objectPosition: product.photo.position ?? "center" }}
            />
          </div>
          <div className="buybox">
            {product.kind === "plant" && <p className="latin">{product.latinName}</p>}
            {product.kind === "shrimp" && (
              <p className="latin">
                {product.variety} · {shrimpColorMeta[product.color].label}
              </p>
            )}
            <h1>{product.name}</h1>
            <p className="summary">{product.summary}</p>
            <p className={`price-tag price-lg${product.kind === "cube" ? " is-soon" : ""}`}>{priceText}</p>
            {product.kind === "cube" && selected.price ? (
              <p className="planned">Planned from {formatRs(selected.price)} — not a live price. Sample plan.</p>
            ) : (
              <p className="charges">{site.priceNote}</p>
            )}
            {product.kind === "plant" ? <p className="rate-note">{site.bunchNote}</p> : null}
            {isSampleCategory(product.categoryId) && product.kind !== "cube" ? (
              <p className="sample-banner">Sample price — not on the live rate list yet.</p>
            ) : null}
            {total != null && qty > 1 ? (
              <p className="line-total">
                {product.kind === "shrimp"
                  ? `${qty} ${qty === 1 ? "pair" : "pairs"} · ${formatRs(total)}`
                  : `${qty} × ${priceText} · ${formatRs(total)}`}
              </p>
            ) : null}
            <p className="stock-line">{stockLine(product, perKg)}</p>

            {showOptions && (
              <OptionChips
                legend={
                  product.kind === "dry-stock" ? "Pack" : product.kind === "equipment" ? "Option" : "Size"
                }
                options={product.options}
                selected={optionId}
                onSelect={setOptionId}
              />
            )}
            {product.kind === "cube" && (
              <fieldset className="choice">
                <legend>Planned option</legend>
                <div className="choice-row">
                  {product.plannedOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={option.id === optionId ? "chip is-on" : "chip"}
                      aria-pressed={option.id === optionId}
                      onClick={() => setOptionId(option.id)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
            {selected.dimensions ? <p className="dims">{selected.dimensions}</p> : null}

            {perKg && (
              <label className="city">
                Desired weight / size
                <input
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  placeholder="e.g. 1 kg, or a 25 cm piece"
                />
                <div className="choice-row">
                  {["0.5 kg", "1 kg", "2 kg"].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={weight === amount ? "chip is-on" : "chip"}
                      aria-pressed={weight === amount}
                      onClick={() => setWeight(amount)}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </label>
            )}

            {product.kind !== "cube" && !perKg && (
              <div className="qty">
                <span id="qty-label">{qtyNoun(product, selected.unit)}</span>
                <div className="stepper" role="group" aria-labelledby="qty-label">
                  <button type="button" onClick={() => setQty((value) => Math.max(minQty, value - 1))} aria-label="Fewer">
                    −
                  </button>
                  <strong>{qty}</strong>
                  <button type="button" onClick={() => setQty((value) => value + 1)} aria-label="More">
                    +
                  </button>
                </div>
                <div className="choice-row">
                  {quickQuantities(product).map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={qty === amount ? "chip is-on" : "chip"}
                      aria-pressed={qty === amount}
                      onClick={() => setQty(amount)}
                    >
                      ×{amount}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.kind === "shrimp" && (
              <label className="city">
                Delivery city
                <input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Lahore, Karachi, Islamabad…"
                  autoComplete="address-level2"
                />
              </label>
            )}

            <a className="btn btn-wa btn-lg btn-block" href={href}>
              <WhatsAppIcon />
              {cta}
            </a>
            <p className="preview">
              <span>We'll send: </span>
              {message}
            </p>
          </div>
        </div>

        <ul className="ticks">
          {product.highlights.map((line) => (
            <li key={line}>
              <CheckIcon />
              {line}
            </li>
          ))}
        </ul>

        <section className="spec-panel" aria-label="Details">
          <h2>Details</h2>
          <dl>{specRows(product)}</dl>
          {product.kind === "hardscape" && <p className="prep">{product.prepNotes}</p>}
          {product.kind === "dry-stock" && <p className="prep">{product.notes}</p>}
        </section>

        <aside className="tips">
          <h2>Tips for beginners</h2>
          {product.tips.map((tip) => (
            <p key={tip}>{tip}</p>
          ))}
        </aside>

        <p className="credit">
          Photo: {product.photo.author}, {product.photo.license}.{" "}
          <a href={product.photo.sourcePage} target="_blank" rel="noreferrer">
            Source
          </a>
          {product.photo.note ? ` ${product.photo.note}` : ""}
        </p>

        <section className="related">
          <h2>More in {category?.short ?? "the shop"}</h2>
          <div className="card-grid">
            {relatedProducts(product).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      <div className="order-dock">
        <a className="btn btn-wa btn-lg btn-block" href={href}>
          <WhatsAppIcon />
          {cta}
        </a>
      </div>
    </article>
  );
}

function OptionChips({
  legend,
  options,
  selected,
  onSelect,
}: {
  legend: string;
  options: SellOption[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div className="choice-row">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={option.id === selected ? "chip is-on" : "chip"}
            aria-pressed={option.id === selected}
            onClick={() => onSelect(option.id)}
          >
            {option.label}
            {option.price != null ? <small>{formatRs(option.price)}</small> : null}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function qtyNoun(product: Product, unit?: string): string {
  if (product.kind === "shrimp") return "Pairs";
  if (unit === "per bunch") return "Bunches";
  if (unit === "per 2×2 patch") return "Patches";
  if (unit === "per stem") return "Stems";
  if (unit === "per plant") return "Plants";
  return "Quantity";
}

function quickQuantities(product: Product): number[] {
  if (product.kind === "shrimp") return [1, 2, 5, 10];
  if (product.kind === "dry-stock") return [1, 2, 3];
  return [1, 2, 3, 5];
}

function stockLine(product: Product, perKg: boolean): string {
  if (product.kind === "cube") return "Coming soon — not in the shop yet.";
  if (perKg) return "Priced per kg. Tell us the weight and the size you want.";
  if (product.kind === "shrimp") return "Sold in pairs. Confirm today's stock on WhatsApp.";
  if (!isSampleCategory(product.categoryId)) return "Confirm today's stock on WhatsApp.";
  if (product.stockCount != null) {
    return product.stockCount <= 3 ? `Low stock · ${product.stockCount} left` : `${product.stockCount} in stock`;
  }
  return product.inStock ? "In stock" : "Ask us — this one may need a restock";
}

function Spec({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div>
      <SpecIcon name={icon} />
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function specRows(product: Product) {
  if (product.kind === "plant") {
    return (
      <>
        <Spec icon="light" label="Light" value={lightLabel[product.light]} />
        <Spec icon="co2" label="CO2" value={co2Label[product.co2]} />
        <Spec icon="growth" label="Growth" value={growthLabel[product.growthRate]} />
        <Spec icon="height" label="Height" value={product.height} />
        <Spec icon="place" label="Placement" value={placementLabel[product.placement]} />
        <Spec
          icon="box"
          label="Sold as"
          value={product.options.map((option) => option.unit ?? option.label).join(" or ")}
        />
      </>
    );
  }
  if (product.kind === "shrimp") {
    return (
      <>
        <Spec icon="size" label="Size" value={product.size} />
        <Spec icon="temp" label="Temperature" value={product.water.temp} />
        <Spec icon="drop" label="pH" value={product.water.ph} />
        <Spec icon="drop" label="GH" value={product.water.gh} />
        <Spec icon="box" label="Sold as" value="Pairs" />
        <Spec icon="box" label="Minimum" value={`${product.minimumOrder} pair`} />
      </>
    );
  }
  if (product.kind === "equipment") {
    return (
      <>
        <Spec icon="size" label="Tank size" value={product.tankSizeRange} />
        {product.chips.map((chip) => (
          <Spec key={chip.label} icon="box" label={chip.label} value={chip.value} />
        ))}
        {product.features.map((feature) => (
          <Spec key={feature} icon="growth" label="Good to know" value={feature} />
        ))}
      </>
    );
  }
  if (product.kind === "hardscape" && product.pricePerKg != null) {
    return (
      <>
        <Spec icon="box" label="Rate" value={`${formatRs(product.pricePerKg)} per kg`} />
        <Spec icon="size" label="How it's sold" value="By weight. Tell us the size you want." />
      </>
    );
  }
  if (product.kind === "hardscape") {
    return (
      <>
        {product.options.map((option) => (
          <Spec
            key={option.id}
            icon="size"
            label={option.label}
            value={`${option.dimensions ?? ""}${option.price != null ? ` · ${formatRs(option.price)}` : ""}`}
          />
        ))}
      </>
    );
  }
  if (product.kind === "dry-stock") {
    return (
      <>
        <Spec
          icon="place"
          label="Suited for"
          value={product.suitedFor.map((item) => suitedLabel[item]).join(", ")}
        />
        {product.options.map((option) => (
          <Spec
            key={option.id}
            icon="box"
            label={option.label}
            value={`${option.dimensions ?? "pack"}${option.price != null ? ` · ${formatRs(option.price)}` : ""}`}
          />
        ))}
      </>
    );
  }
  return (
    <>
      {product.plannedOptions.map((option) => (
        <Spec key={option.id} icon="box" label={option.label} value={option.note} />
      ))}
    </>
  );
}
