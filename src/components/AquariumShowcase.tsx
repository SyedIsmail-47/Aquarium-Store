import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { showcasePhoto, showcasePins } from "../data/showcase";
import { cardPriceText, getProduct } from "../data/queries";
import type { Product } from "../data/types";

function pinProduct(slug: string): Product {
  const product = getProduct(slug);
  if (!product) throw new Error(`Showcase pin is missing product ${slug}`);
  return product;
}

export function AquariumShowcase() {
  const labelId = useId();
  const pins = showcasePins.map((pin) => ({ ...pin, product: pinProduct(pin.slug) }));
  const [selected, setSelected] = useState(pins[0].slug);
  const [preview, setPreview] = useState<string | null>(null);
  const activeSlug = preview ?? selected;
  const active = pins.find((pin) => pin.slug === activeSlug) ?? pins[0];
  const chosen = pins.find((pin) => pin.slug === selected) ?? pins[0];

  return (
    <section className="section showcase" aria-labelledby={labelId}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 id={labelId}>See plants in a tank</h2>
            <p className="section-lead">
              Move across a marker to see the name. Choose it to open that plant, wood, or shrimp
              from the shop. The photograph is an example aquarium, not a Haram Aquatics display.
            </p>
          </div>
        </div>
        <div className="showcase-layout">
          <div className="showcase-stage">
            <img
              src={showcasePhoto.src}
              alt={showcasePhoto.alt}
              width={showcasePhoto.width}
              height={showcasePhoto.height}
            />
            {pins.map((pin) => {
              const tipSide = pin.x > 62 ? "tip-left" : "tip-right";
              const tipPlace = pin.y < 28 ? "tip-below" : "tip-above";
              const showing = preview === pin.slug;
              return (
                <button
                  key={pin.slug}
                  type="button"
                  className={`hotspot ${pin.slug === selected ? "is-on" : ""} ${showing ? "is-preview" : ""}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  aria-label={pin.product.name}
                  aria-pressed={pin.slug === selected}
                  onMouseEnter={() => setPreview(pin.slug)}
                  onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(pin.slug)}
                  onBlur={() => setPreview(null)}
                  onClick={() => {
                    setSelected(pin.slug);
                    setPreview(pin.slug);
                  }}
                >
                  <span className="hotspot-dot" aria-hidden="true" />
                  <span className={`hotspot-tip ${tipSide} ${tipPlace}`} role="tooltip">
                    <img src={pin.product.photo.src} alt="" />
                    <span>{pin.product.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <aside className="showcase-card" aria-live="polite">
            <Link to={`/p/${chosen.product.slug}`} className="showcase-photo">
              <img
                src={chosen.product.photo.src}
                alt={chosen.product.photo.alt}
                className={chosen.product.photo.fit}
              />
            </Link>
            <p className="product-kicker">
              {chosen.product.kind === "plant"
                ? chosen.product.latinName
                : chosen.product.kind === "shrimp"
                  ? chosen.product.variety
                  : "Driftwood"}
            </p>
            <h3>
              <Link to={`/p/${chosen.product.slug}`}>{chosen.product.name}</Link>
            </h3>
            <p className="card-price">{cardPriceText(chosen.product)}</p>
            <p className="muted">{chosen.product.summary}</p>
            <Link className="btn" to={`/p/${chosen.product.slug}`}>
              View {chosen.product.name}
            </Link>
            <p className="credit">
              Tank photo: {showcasePhoto.credit}.{" "}
              <a href={showcasePhoto.sourcePage} target="_blank" rel="noreferrer">
                Source
              </a>
            </p>
          </aside>
        </div>
        <p className="visually-hidden">Selected: {active.product.name}</p>
      </div>
    </section>
  );
}
