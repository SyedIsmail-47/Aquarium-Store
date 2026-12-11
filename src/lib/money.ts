import { site } from "../data/site";

export function formatRs(amount: number): string {
  const formatted = Math.round(amount).toLocaleString("en-PK");
  return `${site.currencyLabel} ${formatted}`;
}
