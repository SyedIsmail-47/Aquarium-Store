import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CloseIcon, SpecIcon, WhatsAppIcon, ZoomIcon } from "../components/Icons";
import { ProductRail } from "../components/ProductRail";
import { Reveal } from "../components/Reveal";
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
  epiphyte: "Plants for wood and stone",
} as const;

const lightLabel = { low: "Low", medium: "Medium", high: "High" } as const;
const co2Label = { none: "None", optional: "Optional", required: "Needed" } as const;
const growthLabel = { slow: "Slow", medium: "Medium", fast: "Fast" } as const;
const difficultyLabel = { easy: "Easy", medium: "Medium", advanced: "Advanced" } as const;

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
        <h1>We can't find that product</h1>
        <Link to="/products">Browse all products</Link>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const sample = isSampleCategory(product.categoryId);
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
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setZoomOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const selected = useMemo(() => {
    if (product.kind === "shrimp") {
      return {
        label: "per pair" as string | undefined,
        price: product.pricePerPair,
        unit: "per pair" as string | undefined,
        dimensions: undefined as string | undefined,
      };
    }
    if (product.kind === "cube") {
      const planned = product.plannedOptions.find((option) => option.id === optionId) ?? product.plannedOptions[0];
      return { label: planned.label, price: undefined, unit: undefined, dimensions: planned.note };
    }
    if (product.kind === "hardscape" && product.pricePerKg != null) {
      return { label: product.name, price: product.pricePerKg, unit: "per kg", dimensions: undefined };
    }
    const option = product.options.find((item) => item.id === optionId) ?? product.options[0];
    return { label: option.label, price: option.price, unit: option.unit, dimensions: option.dimensions };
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
    inquiry: sample && product.kind !== "cube",
    askWeight: perKg,
    weight,
    style: perKg ? product.name : undefined,
  });
  const href = waLink(message);
  const cta =
    product.kind === "cube" ? "Ask on WhatsApp" : sample ? "Ask on WhatsApp" : "Order on WhatsApp";

  const minQty = product.kind === "shrimp" ? product.minimumOrder : 1;
  const priceText =
    product.kind === "cube"
      ? "Coming soon"
      : sample
        ? "Sample listing · ask for today's price"
        : `${formatRs(selected.price ?? 0)}${selected.unit ? ` ${selected.unit}` : ""}`;
  const showOptions =
    product.kind !== "shrimp" && product.kind !== "cube" && !perKg && product.options.length > 1;

  return (
    <article className="product-page">
      <div className="wrap">
        <p className="crumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          {category ? <Link to={`/c/${category.id}`}>{category.name}</Link> : null}
          <span>/</span>
          <span>{product.name}</span>
        </p>

        <div className="product-hero">
          <div>
            <div className="gallery">
              <button
                type="button"
                className="gallery-main"
                onClick={() => setZoomOpen(true)}
                aria-label={`Zoom photo of ${product.name}`}
              >
                <img
                  src={product.photo.src}
                  alt={product.photo.alt}
                  className={product.photo.fit}
                  style={{ objectPosition: product.photo.position ?? "center" }}
                />
                <span className="zoom-hint">
                  <ZoomIcon />
                  Zoom
                </span>
              </button>
              <div className="thumbs">
                <button type="button" className="is-on" aria-label="Product photo" onClick={() => setZoomOpen(true)}>
                  <img src={product.photo.src} alt="" />
                </button>
              </div>
            </div>
          </div>

          <div className="buybox">
            <p className="product-kicker">
              {product.kind === "plant"
                ? product.latinName
                : product.kind === "shrimp"
                  ? `${product.variety} · ${shrimpColorMeta[product.color].label}`
                  : category?.name}
            </p>
            <h1>{product.name}</h1>
            <p className="summary">{product.summary}</p>
            <p className="price-line">{priceText}</p>
            {product.kind === "cube" ? (
              <p className="muted">Price to be announced. This is not a live shop price.</p>
            ) : sample ? (
              <p className="muted">Sample content. WhatsApp us for today's price. {site.deliveryCharges}.</p>
            ) : (
              <p className="muted">{site.priceNote}</p>
            )}
            {product.kind === "plant" && product.options.some((option) => option.unit === "per bunch") ? (
              <p className="muted">{site.bunchNote}.</p>
            ) : null}

            {showOptions && (
              <OptionChips
                legend={
                  product.kind === "dry-stock" ? "Pack" : product.kind === "equipment" ? "Option" : "Size"
                }
                options={product.options}
                selected={optionId}
                onSelect={setOptionId}
                hidePrice={sample}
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
            {selected.dimensions ? <p className="muted">{selected.dimensions}</p> : null}

            {perKg && (
              <label className="weight-field">
                <span className="field-label">Desired weight / size</span>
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

            {product.kind !== "cube" && !perKg && !sample && (
              <div className="qty">
                <span className="field-label">{qtyNoun(product, selected.unit)}</span>
                <div className="stepper" role="group" aria-label="Quantity">
                  <button type="button" onClick={() => setQty((value) => Math.max(minQty, value - 1))} aria-label="Fewer">
                    −
                  </button>
                  <strong>{qty}</strong>
                  <button type="button" onClick={() => setQty((value) => value + 1)} aria-label="More">
                    +
                  </button>
                </div>
              </div>
            )}

            {product.kind === "shrimp" && (
              <label className="city">
                <span className="field-label">Delivery city</span>
                <input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Lahore, Karachi, Islamabad…"
                  autoComplete="address-level2"
                />
              </label>
            )}

            <a className="btn btn-green btn-lg btn-block" href={href}>
              <WhatsAppIcon />
              {cta}
            </a>
            <p className="muted">WhatsApp {site.whatsappDisplay}. {site.deliveryLine}.</p>
          </div>
        </div>

        {product.kind === "plant" ? (
          <div className="care-meters">
            <CareMeter label="Light" value={product.light === "low" ? 1 : product.light === "medium" ? 2 : 3} text={lightLabel[product.light]} />
            <CareMeter label="CO2" value={product.co2 === "none" ? 0 : product.co2 === "optional" ? 2 : 3} text={co2Label[product.co2]} />
            <CareMeter label="Growth" value={product.growthRate === "slow" ? 1 : product.growthRate === "medium" ? 2 : 3} text={growthLabel[product.growthRate]} />
          </div>
        ) : null}

        {product.kind === "plant" ? (
          <div className="attr-row">
            <div className="attr">
              <SpecIcon name="growth" />
              <div>
                <strong>Difficulty</strong>
                <span>{difficultyLabel[product.difficulty]}</span>
              </div>
            </div>
            <div className="attr">
              <SpecIcon name="place" />
              <div>
                <strong>Placement in the tank</strong>
                <span>{placementLabel[product.placement]}</span>
              </div>
            </div>
          </div>
        ) : null}

        <dl className="spec-list">{specRows(product, sample)}</dl>

        <div className="detail-accordions">
          <details open>
            <summary>Care notes</summary>
            {product.tips.map((tip) => (
              <p key={tip}>{tip}</p>
            ))}
            <ul>
              {product.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {product.kind === "hardscape" ? <p>{product.prepNotes}</p> : null}
            {product.kind === "dry-stock" ? <p>{product.notes}</p> : null}
          </details>
          <details>
            <summary>Delivery</summary>
            <p>
              {site.deliveryLine}. {site.deliveryCharges}. Orders are confirmed on WhatsApp at{" "}
              {site.whatsappDisplay}. There is no cart on this site.
            </p>
          </details>
        </div>

        <p className="credit">
          Photo: {product.photo.author}, {product.photo.license}.{" "}
          {product.photo.sourcePage ? (
            <a href={product.photo.sourcePage} target="_blank" rel="noreferrer">
              Source
            </a>
          ) : null}
          {product.photo.note ? ` ${product.photo.note}` : ""}
        </p>

        <Reveal>
          <section className="related">
            <h2>More in {category?.name ?? "the shop"}</h2>
            <ProductRail products={relatedProducts(product, 8)} label={`more ${category?.name ?? "products"}`} />
          </section>
        </Reveal>
      </div>

      {zoomOpen ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${product.name} photo`}>
          <button type="button" className="lightbox-close icon-btn" onClick={() => setZoomOpen(false)} aria-label="Close zoom">
            <CloseIcon />
          </button>
          <img
            src={product.photo.src}
            alt={product.photo.alt}
            className={product.photo.fit}
            onClick={() => setZoomOpen(false)}
          />
        </div>
      ) : null}

      <div className="order-dock">
        <a className="btn btn-green btn-lg btn-block" href={href}>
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
  hidePrice,
}: {
  legend: string;
  options: SellOption[];
  selected: string;
  onSelect: (id: string) => void;
  hidePrice?: boolean;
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
            {!hidePrice && option.price != null ? <small>{formatRs(option.price)}</small> : null}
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

function CareMeter({ label, value, text }: { label: string; value: number; text: string }) {
  return (
    <div className="care-meter">
      <span>{label}</span>
      <span className="demand-dots" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <i key={step} className={step <= value ? "on" : ""} />
        ))}
      </span>
      <strong>{text}</strong>
    </div>
  );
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

function specRows(product: Product, sample: boolean) {
  if (product.kind === "plant") {
    return (
      <>
        <Spec icon="height" label="Height" value={product.height} />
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
        <Spec icon="box" label="Price" value={`${formatRs(product.pricePerPair)} per pair`} />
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
        {sample ? <Spec icon="box" label="Price" value="Sample · ask on WhatsApp" /> : null}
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
            value={sample ? option.dimensions ?? "Ask on WhatsApp" : `${option.dimensions ?? ""}${option.price != null ? ` · ${formatRs(option.price)}` : ""}`}
          />
        ))}
        {sample ? <Spec icon="box" label="Price" value="Sample · ask on WhatsApp" /> : null}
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
            value={sample ? option.dimensions ?? "Ask on WhatsApp" : `${option.dimensions ?? "pack"}${option.price != null ? ` · ${formatRs(option.price)}` : ""}`}
          />
        ))}
        {sample ? <Spec icon="box" label="Price" value="Sample · ask on WhatsApp" /> : null}
      </>
    );
  }
  return (
    <>
      {product.plannedOptions.map((option) => (
        <Spec key={option.id} icon="box" label={option.label} value={option.note} />
      ))}
      <Spec icon="box" label="Status" value="Coming soon" />
    </>
  );
}
