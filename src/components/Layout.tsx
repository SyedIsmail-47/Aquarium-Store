import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { categories } from "../data/catalog";
import { site, telHref } from "../data/site";
import { useOrder } from "../context/OrderContext";
import { generalWaLink } from "../lib/whatsapp";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`socials ${className}`.trim()}>
      {site.facebookUrl ? (
        <a href={site.facebookUrl} target="_blank" rel="noreferrer" aria-label="Haram Aquatics on Facebook">
          <FacebookIcon />
        </a>
      ) : null}
      {site.instagramUrl ? (
        <a href={site.instagramUrl} target="_blank" rel="noreferrer" aria-label="Haram Aquatics on Instagram">
          <InstagramIcon />
        </a>
      ) : null}
    </div>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  const { order } = useOrder();
  const shopWa = generalWaLink();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="announce">
        <p>
          {site.city} shop · {site.deliveryLine}. {site.priceNote}
        </p>
      </div>
      <header className="site-header">
        <div className="wrap header-bar">
          <Link to="/" className="brand" aria-label={site.storeName}>
            <img src="/brand/logo.png" alt="Haram Aquatics" />
          </Link>
          <div className="header-actions">
            {order ? (
              <a className="btn btn-order" href={order.href}>
                {order.label}
              </a>
            ) : null}
            <a className="btn btn-wa" href={shopWa}>
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </div>
        <nav className="cat-nav" aria-label="Categories">
          <div className="wrap cat-nav-row">
            {categories.map((category) => (
              <NavLink key={category.id} to={`/c/${category.id}`}>
                {category.short}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <section className="contact-band" aria-label="Contact Haram Aquatics">
        <div className="wrap contact-inner">
          <p className="kicker">{site.tagline}</p>
          <h2>Message the Lahore shop</h2>
          <p className="contact-lead">
            {site.cityLine}. {site.deliveryLine}.
          </p>
          <a className="phone" href={telHref}>
            {site.whatsappDisplay}
          </a>
          <div className="contact-row">
            <a className="btn btn-wa btn-lg" href={shopWa}>
              <WhatsAppIcon />
              WhatsApp {site.whatsappDisplay}
            </a>
            <SocialLinks />
          </div>
          {site.instagramUrl ? (
            <p className="handle">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                {site.instagramHandle}
              </a>
            </p>
          ) : null}
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <img className="footer-logo" src="/brand/logo.png" alt="Haram Aquatics" />
            <p className="tagline">{site.tagline}</p>
            <p>
              {site.ownerName} · {site.cityLine}
            </p>
            <p>{site.deliveryLine}</p>
            <p>
              <a href={telHref}>{site.whatsappDisplay}</a>
            </p>
            <SocialLinks className="footer-socials" />
          </div>
          <nav aria-label="Footer">
            <p className="footer-label">Shop</p>
            {categories.map((category) => (
              <Link key={category.id} to={`/c/${category.id}`}>
                {category.name}
              </Link>
            ))}
          </nav>
          <div>
            <p className="footer-label">A note on prices</p>
            <p>Plants, driftwood, and shrimp are the shop's rates.</p>
            <p>{site.sampleNotice}</p>
            <p>{site.deliveryCharges}.</p>
            <p>{site.bunchNote}.</p>
            <p>Photos are free-licensed, credited on the photo page.</p>
            <Link to="/credits">Photo credits</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
