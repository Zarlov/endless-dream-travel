import { daysUntil } from "./weeklySpecials.js";

export const initialFilters = { search: "", category: "all", line: "", destination: "", from: "", to: "", budget: "", includeUnpriced: false, deadline: "", sort: "featured" };

export function filterSpecials(offers, filters = initialFilters, now = new Date()) {
  const f = { ...initialFilters, ...filters };
  const search = f.search.trim().toLowerCase();
  const filtered = offers.filter(o => {
    if (f.category !== "all" && o.category !== f.category && !(f.category === "ocean" && o.tripType === "Disney cruise")) return false;
    if (f.line && o.line !== f.line) return false;
    if (f.destination && !o.destinations?.includes(f.destination) && !o.destinations?.includes("Worldwide")) return false;
    if (search && ![o.line, o.headline, o.offer, o.terms, o.travel, ...(o.destinations || [])].join(" ").toLowerCase().includes(search)) return false;
    if (f.from && f.to && f.from > f.to) return false;
    if (f.from && o.travelEnd && o.travelEnd < f.from || f.to && o.travelStart && o.travelStart > f.to) return false;
    if (f.budget === "quote" && Number.isFinite(o.fromPrice)) return false;
    if (f.budget && f.budget !== "quote" && (Number.isFinite(o.fromPrice) ? o.fromPrice > Number(f.budget) : !f.includeUnpriced)) return false;
    const days = daysUntil(o.bookBy, now);
    if (f.deadline === "open" && o.bookBy || f.deadline === "dated" && !o.bookBy) return false;
    if (["7", "30"].includes(f.deadline) && (days === null || days < 0 || days > Number(f.deadline))) return false;
    return true;
  });
  if (f.sort === "deadline") filtered.sort((a,b) => (a.bookBy || "9999").localeCompare(b.bookBy || "9999"));
  else if (f.sort === "price") filtered.sort((a,b) => (a.fromPrice ?? Infinity) - (b.fromPrice ?? Infinity));
  else if (f.sort === "line") filtered.sort((a,b) => a.line.localeCompare(b.line));
  return filtered;
}
