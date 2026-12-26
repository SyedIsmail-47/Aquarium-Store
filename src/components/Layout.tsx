import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { catalog, categories } from "../data/catalog";
import { matchesQuery } from "../data/queries";
import { site, telHref } from "../data/site";
import { generalWaLink } from "../lib/whatsapp";
import {
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MenuIcon,
  SearchIcon,
  WhatsAppIcon,
} from "./Icons";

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
  const navigate = useNavigate();
  const shopWa = generalWaLink();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return catalog.products.filter((product) => matchesQuery(product, query)).slice(0, 8);
  }, [query]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const next = query.trim();
    navigate(next ? `/products?q=${encodeURIComponent(next)}` : "/products");
    setSearchOpen(false);
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>
          <Link to="/" className="brand" aria-label={site.storeName}>
            <img src="/brand/badge.png" alt="" />
            <span className="wordmark">
              <strong>{site.storeName}</strong>
              <span>{site.tagline}</span>
            </span>
          </Link>
          <nav className="main-nav" aria-label="Primary">
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/c/plants">Plants</NavLink>
            <NavLink to="/c/shrimp">Shrimp</NavLink>
            <NavLink to="/c/driftwood">Driftwood</NavLink>
            <NavLink to="/care">Care</NavLink>
          </nav>
          <div className="header-tools">
            <a className="btn header-cta" href={shopWa}>
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <button
              className="icon-btn"
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-main">
          <div>
            <div className="footer-brand">
              <img src="/brand/badge.png" alt="" />
              <div>
                <strong>{site.storeName}</strong>
                <p>{site.tagline}</p>
              </div>
            </div>
            <p>
              {site.cityLine}. {site.deliveryLine}.
            </p>
            <p>
              WhatsApp <a className="footer-phone" href={telHref}>{site.whatsappDisplay}</a>
            </p>
            <SocialLinks />
          </div>
          <nav className="footer-col" aria-label="Shop">
            <p className="footer-label">Shop</p>
            <Link to="/products">All products</Link>
            {categories.map((category) => (
              <Link key={category.id} to={`/c/${category.id}`}>
                {category.name}
              </Link>
            ))}
          </nav>
          <div className="footer-col">
            <p className="footer-label">Help</p>
            <Link to="/care">Plant and shrimp care</Link>
            <Link to="/credits">Photo credits</Link>
            <a href={shopWa}>Message the shop</a>
            {site.instagramUrl ? (
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                {site.instagramHandle}
              </a>
            ) : null}
          </div>
          <div className="footer-col">
            <p className="footer-label">Prices</p>
            <p>Plants, shrimp, and driftwood use the shop rates.</p>
            <p>{site.sampleNotice}</p>
            <p>{site.priceNote}</p>
          </div>
        </div>
        <div className="footer-bar">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {site.storeName}</span>
            <span>{site.deliveryCharges}</span>
          </div>
        </div>
      </footer>

      {menuOpen ? (
        <div className="menu-drawer" onClick={() => setMenuOpen(false)}>
          <div className="menu-panel" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <strong>Menu</strong>
              <button className="icon-btn" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <CloseIcon />
              </button>
            </div>
            <nav>
              <Link to="/products">All products</Link>
              {categories.map((category) => (
                <Link key={category.id} to={`/c/${category.id}`}>
                  {category.name}
                </Link>
              ))}
              <Link to="/care">Care</Link>
              <a href={shopWa}>Order on WhatsApp</a>
            </nav>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="search-drawer" onClick={() => setSearchOpen(false)}>
          <div className="search-panel" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <strong>Search</strong>
              <button className="icon-btn" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={submitSearch}>
              <label className="search-field">
                <SearchIcon />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search plants, shrimp, wood…"
                  autoFocus
                />
              </label>
            </form>
            <div className="search-results">
              {results.map((product) => (
                <Link key={product.id} to={`/p/${product.slug}`}>
                  <img src={product.photo.src} alt="" />
                  <span>
                    <strong>{product.name}</strong>
                    <br />
                    <span className="muted">{product.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
