import { Link } from "react-router-dom";
import { site } from "../data/site";
import { generalWaLink } from "../lib/whatsapp";
import { usePageTitle } from "../lib/title";

export function CarePage() {
  usePageTitle("Care");
  const shopWa = generalWaLink();

  return (
    <div className="wrap care-page">
      <p className="crumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Care</span>
      </p>
      <h1>Care for a planted tank</h1>
      <p className="lede">
        Short notes from the Lahore shop. They are general aquarium advice, not a substitute for
        watching your own tank.
      </p>
      <div className="care-grid">
        <article>
          <h2>Planting stems</h2>
          <p>
            {site.bunchNote}. Separate the stems and plant them a few centimetres apart so the
            bottoms still get light. When a stem reaches the surface, cut the top and replant it.
          </p>
        </article>
        <article>
          <h2>Anubias, ferns, and moss</h2>
          <p>
            Tie these to wood or stone. Do not bury the rhizome of Anubias or Java fern. Cotton
            holds a plant in place until it attaches.
          </p>
        </article>
        <article>
          <h2>Shrimp</h2>
          <p>
            Neocaridina are sold by the pair at Rs 400. Drip-acclimate them, skip copper medicines,
            and start with a mature planted tank and a gentle sponge filter.
          </p>
        </article>
        <article>
          <h2>Driftwood</h2>
          <p>
            Driftwood is Rs 4,300 per kg. Rinse it, then soak it until it sinks. New wood can tint
            the water. Water changes clear the tannin. Do not use soap.
          </p>
        </article>
        <article>
          <h2>Light and CO2</h2>
          <p>
            Easy plants such as Anubias, Java fern, and Vallisneria do well without extra CO2.
            Red stems and compact foreground plants want stronger light.
          </p>
        </article>
        <article>
          <h2>Ordering</h2>
          <p>
            Orders are taken on WhatsApp at {site.whatsappDisplay}. {site.deliveryLine}.{" "}
            {site.deliveryCharges}.
          </p>
          <p>
            <a className="btn" href={shopWa}>
              Message the shop
            </a>
          </p>
        </article>
      </div>
    </div>
  );
}
