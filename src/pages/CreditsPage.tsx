import { Link } from "react-router-dom";
import { catalog, categories, heroPhoto } from "../data/catalog";
import type { Photo } from "../data/types";
import { usePageTitle } from "../lib/title";

export function CreditsPage() {
  usePageTitle("Photo credits");
  const photos = new Map<string, Photo>();
  photos.set(heroPhoto.src, heroPhoto);
  for (const product of catalog.products) photos.set(product.photo.src, product.photo);

  return (
    <div className="wrap credits">
      <p className="crumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Photo credits</span>
      </p>
      <h1>Photo credits</h1>
      <p className="lede">
        Photos are free-licensed, or a labeled placeholder where no free photo of that exact
        plant was available. Swap them when the shop has its own pictures.
      </p>
      <p className="muted">
        Category covers: {categories.map((category) => category.coverAlt).join(" · ")}
      </p>
      <ul>
        {[...photos.values()].map((photo) => (
          <li key={photo.src}>
            <img src={photo.src} alt="" />
            <div>
              <strong>{photo.alt}</strong>
              <p>
                {photo.author}. {photo.license}.
                {photo.licenseUrl ? (
                  <>
                    {" "}
                    <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                      Licence
                    </a>
                    .
                  </>
                ) : null}{" "}
                {photo.sourcePage ? (
                  <a href={photo.sourcePage} target="_blank" rel="noreferrer">
                    File page
                  </a>
                ) : null}
              </p>
              {photo.note ? <p>{photo.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
