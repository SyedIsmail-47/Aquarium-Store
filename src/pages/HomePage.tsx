import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { CategoryGlyph, WhatsAppIcon } from "../components/Icons";
import { site } from "../data/site";
import {
  beginnerPicks,
  bundleTotal,
  bundleUnitLines,
  categories,
  countInCategory,
  heroPhoto,
  shrimpColorMeta,
  shrimpColorsInStock,
  catalog,
} from "../data/queries";
import { formatRs } from "../lib/money";
import { bundleMessage, currentPageUrl, waLink } from "../lib/whatsapp";
import { usePageTitle } from "../lib/title";

export function HomePage() {
  usePageTitle();
  const picks = beginnerPicks();
  const colors = shrimpColorsInStock();

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">{site.tagline}</p>
            <h1>A Lahore shop for planted tanks.</h1>
            <p className="lede">
              Easy plants, colourful shrimp, wood, stones, and the gear that keeps them
              going. Tell us what you're keeping — we'll help you order on WhatsApp.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-aqua btn-lg" to="/c/plants?difficulty=easy">
                Start with easy plants
              </Link>
              <a className="text-link" href="#picks">
                See beginner picks
              </a>
            </div>
            <ul className="trust">
              <li>{site.cityLine}</li>
              <li>{site.deliveryLine}</li>
              <li>{site.whatsappDisplay}</li>
            </ul>
          </div>
          <div className="hero-frame">
            <img src={heroPhoto.src} alt={heroPhoto.alt} width={1280} height={720} />
            <span className="hero-sticker">Beginner friendly</span>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cats-title">
        <div className="wrap">
          <h2 id="cats-title">Shop by what you need</h2>
          <div className="tile-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/c/${category.id}`}
                className={`tile pastel-${category.pastel}`}
              >
                <CategoryGlyph name={category.icon} />
                <span className="tile-name">{category.name}</span>
                <span className="tile-count">
                  {category.sample ? "Sample list" : `${countInCategory(category.id)} in the shop`}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="picks" aria-labelledby="picks-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="picks-title">Beginner picks</h2>
            <Link to="/c/plants?difficulty=easy">All easy plants</Link>
          </div>
          <div className="card-row">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="colors" aria-labelledby="colors-title">
        <div className="wrap">
          <h2 id="colors-title">Shrimp colours</h2>
          <p className="section-lead">Rs 400 per pair. Black, red, yellow, and orange Neocaridina.</p>
          <div className="color-row">
            {colors.map((color) => (
              <Link key={color} to={`/c/shrimp?color=${color}`} className="color-chip">
                <span className="swatch" style={{ background: shrimpColorMeta[color].swatch }} />
                {shrimpColorMeta[color].label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="bundles" aria-labelledby="bundles-title">
        <div className="wrap">
          <h2 id="bundles-title">Starter bundles</h2>
          <p className="section-lead">
            Totals add up from the shop's rates. {site.deliveryCharges}.
          </p>
          <div className="bundle-grid">
            {catalog.bundles.map((bundle) => {
              const lines = bundleUnitLines(bundle);
              const href = waLink(
                bundleMessage(bundle.name, lines, currentPageUrl("/#bundles")),
              );
              return (
                <article key={bundle.id} className={`bundle pastel-${bundle.pastel}`}>
                  <h3>{bundle.name}</h3>
                  <p>{bundle.tagline}</p>
                  <ul>
                    {lines.map((line) => (
                      <li key={line.label}>
                        {line.label} × {line.qty}
                      </li>
                    ))}
                  </ul>
                  <p className="price-tag">{formatRs(bundleTotal(bundle))}</p>
                  <a className="btn btn-wa" href={href}>
                    <WhatsAppIcon />
                    Ask about this bundle
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="cubes" aria-labelledby="cubes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="cubes-title">1-ft cubes, coming soon</h2>
            <Link to="/c/cube-tanks">See the plan</Link>
          </div>
          <p className="section-lead">
            Custom planted cubes are not in the shop yet. Message us if you want to be first.
          </p>
          <div className="card-grid">
            {catalog.products
              .filter((product) => product.kind === "cube")
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      <section className="section" id="customers" aria-labelledby="customers-title">
        <div className="wrap">
          <h2 id="customers-title">Happy customers</h2>
          <p className="section-lead">Sample stories for this demo. Ahsan can swap in real messages.</p>
          <div className="quote-grid">
            {catalog.testimonials.map((note) => (
              <blockquote key={note.id}>
                <p>“{note.quote}”</p>
                <footer>
                  {note.name} · {note.city}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
