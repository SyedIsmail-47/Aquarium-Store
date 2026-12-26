import { Link } from "react-router-dom";
import { AquariumShowcase } from "../components/AquariumShowcase";
import { DifficultyGuide } from "../components/DifficultyGuide";
import { ArrowIcon } from "../components/Icons";
import { ProductRail } from "../components/ProductRail";
import { Reveal } from "../components/Reveal";
import { site } from "../data/site";
import {
  beginnerPicks,
  catalog,
  categories,
  countInCategory,
  heroPhoto,
} from "../data/queries";
import { generalWaLink } from "../lib/whatsapp";
import { usePageTitle } from "../lib/title";

export function HomePage() {
  usePageTitle();
  const picks = beginnerPicks();
  const shopWa = generalWaLink();
  const rest = catalog.products.filter((product) => product.categoryId !== "plants").slice(0, 10);

  return (
    <>
      <section className="hero">
        <div className="hero-frame">
          <img src={heroPhoto.src} alt={heroPhoto.alt} width={1600} height={900} />
          <div className="hero-copy">
            <h1>Bring a planted tank to life</h1>
            <p>
              From the first bunch of stems to shrimp and driftwood, Haram Aquatics in Lahore
              supplies planted-tank keepers across Pakistan. {site.tagline}.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-lg" to="/c/plants">
                Shop plants
              </Link>
              <Link className="btn btn-ghost btn-lg" to="/products">
                All products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <AquariumShowcase />
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="cats-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2 id="cats-title">Shop by category</h2>
                <p className="section-lead">
                  Plants, shrimp, driftwood, stones, equipment, and cube tanks, each in its own
                  section.
                </p>
              </div>
              <Link className="text-link" to="/products">
                View all products
              </Link>
            </div>
            <div className="cat-grid">
              {categories.map((category) => (
                <Link key={category.id} to={`/c/${category.id}`} className="cat-card">
                  <img src={category.cover} alt={category.coverAlt} />
                  <div className="cat-body">
                    <div>
                      <h3>{category.name}</h3>
                      <p className="cat-meta">
                        {category.sample
                          ? category.id === "cube-tanks"
                            ? "Coming soon"
                            : "Sample list"
                          : `${countInCategory(category.id)} products`}
                      </p>
                      <p className="cat-meta">{category.blurb}</p>
                    </div>
                    <span className="cat-arrow" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <DifficultyGuide />
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="picks-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2 id="picks-title">Easy plants to start with</h2>
                <p className="section-lead">Beginner-friendly plants from the shop rate list.</p>
              </div>
              <Link className="text-link" to="/c/plants?difficulty=easy">
                All easy plants
              </Link>
            </div>
            <ProductRail products={picks} label="easy plants" />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="order-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2 id="order-title">How ordering works</h2>
                <p className="section-lead">
                  There is no cart. Choose a product, then send the WhatsApp message with the size or
                  variant already filled in.
                </p>
              </div>
            </div>
            <div className="order-steps">
              <article>
                <span>01</span>
                <h3>Pick a plant, pair, or piece of wood</h3>
                <p className="muted">Open a product page and choose the size, colour, or weight you want.</p>
              </article>
              <article>
                <span>02</span>
                <h3>Order on WhatsApp</h3>
                <p className="muted">
                  The button opens WhatsApp to {site.whatsappDisplay} with the product named in the message.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Delivery across Pakistan</h3>
                <p className="muted">{site.priceNote} We confirm stock and delivery from Lahore.</p>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="help-title">
          <div className="wrap">
            <div className="help-band">
              <div>
                <h2 id="help-title">Need help choosing?</h2>
                <p className="section-lead">
                  Start with easy plants, a pair of shrimp, or a kilo of wood. If you are unsure,
                  send a photo of the tank on WhatsApp.
                </p>
                <p>
                  <a className="btn" href={shopWa}>
                    Ask the Lahore shop
                  </a>
                </p>
              </div>
              <div className="faq">
                <details>
                  <summary>How are plants sold?</summary>
                  <p>{site.bunchNote}. Some plants are sold as a patch, a stem, or a single plant. The product page shows the unit.</p>
                </details>
                <details>
                  <summary>What does driftwood cost?</summary>
                  <p>Driftwood is Rs 4,300 per kg. Tell us the style, weight, and the size that fits your tank.</p>
                </details>
                <details>
                  <summary>Are equipment and stones priced yet?</summary>
                  <p>{site.sampleNotice} Message us for today's prices rather than treating those pages as a live rate list.</p>
                </details>
                <details>
                  <summary>When will cube tanks be ready?</summary>
                  <p>Custom 1-ft planted cubes are coming soon. Message us if you want to be first in line.</p>
                </details>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section" aria-labelledby="more-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="more-title">From the rest of the shop</h2>
              <Link className="text-link" to="/products">
                Browse everything
              </Link>
            </div>
            <ProductRail products={rest} label="other products" />
          </div>
        </section>
      </Reveal>
    </>
  );
}
