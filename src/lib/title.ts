import { useEffect } from "react";
import { site } from "../data/site";

export function usePageTitle(page?: string) {
  useEffect(() => {
    document.title = page
      ? `${page} · ${site.storeName}`
      : `${site.storeName} · ${site.tagline}`;
  }, [page]);
}
