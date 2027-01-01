import assert from "node:assert/strict";
import { getSpecials, getActiveSpecials, getFeaturedSpecials, promotionStatus, weeklySpecials, weeklySpecialsLastUpdated } from "../src/data/weeklySpecials.js";
import { filterSpecials } from "../src/data/specialsFilters.js";
import { supplierLinks } from "../src/data/supplierLinks.js";

const reviewTime = new Date(weeklySpecialsLastUpdated + "T15:00:00Z");
const all = getSpecials(reviewTime);
const active = getActiveSpecials(reviewTime);
const featured = getFeaturedSpecials(reviewTime);
assert.equal(new Set(weeklySpecials.map(x => x.id)).size, weeklySpecials.length);
assert.deepEqual(active.map(x => x.id), all.filter(x => !["expired", "archived"].includes(x.status)).map(x => x.id));
assert.deepEqual(featured.map(x => x.id), active.filter(x => x.featured !== false).map(x => x.id));
assert.deepEqual(featured.map(x => x.rank), featured.map((_, index) => index + 1));
assert.deepEqual(featured.map(x => x.id), ["sandals-winter-blues-2026-12-29", "beaches-winter-blues-2026-12-29", "holland-start-journey-2026-12-17", "princess-wave", "virgin-wave", "disney-world-spring"]);
assert(all.every(x => x.status !== "expired"), "Expired records are archived at review");
assert(featured.every(x => !x.bookBy || (Date.parse(x.bookBy) - Date.parse(weeklySpecialsLastUpdated)) / 86400000 >= 7));
assert(active.some(x => x.id === "virgin-wave"));
assert(active.some(x => x.id === "ncl-dec-50-2026-12-27" && x.featured === false));
assert(active.some(x => x.id === "oceania-new-year-2026-12-28" && x.featured === false));
assert(active.some(x => x.id === "royal-family" && x.featured === false));
for (const id of ["ncl-dec-50-2026-12-22", "oceania-holiday", "msc-holiday", "sandals-gift", "beaches-gift", "viking-holiday", "ama-season", "virgin-year-end-2026-12-18"]) {
  assert(all.some(x => x.id === id && x.status === "archived"), `Expired promotion archived: ${id}`);
}
assert(all.some(x => x.id === "ncl-dec-50" && x.status === "archived"));
assert(all.some(x => x.id === "disney-adventure-50" && x.status === "archived"));
// A Friday delta retains the actual check date for unchanged records.
assert(active.every(x => /^\d{4}-\d{2}-\d{2}$/.test(x.verifiedOn) &&
  Number.isFinite(Date.parse(x.verifiedOn)) && x.verifiedOn <= weeklySpecialsLastUpdated &&
  new URL(x.sourceUrl).protocol === "https:"));
for (const id of ["ama-wave-2027-01-01", "viking-wave-2027-01-01"]) {
  assert(active.some(x => x.id === id && x.verifiedOn === weeklySpecialsLastUpdated && x.featured === false));
}
assert(active.every(x => !Number.isFinite(x.fromPrice) || x.fromPrice > 0 && x.priceNote));
assert(active.some(x => x.id === "msc-grand-voyages-2026-12-18" && x.featured === false));
assert(all.some(x => x.id === "msc-voyagers-seashore-jan7" && x.status === "archived"));
assert.equal(active.find(x => x.id === "ama-wave-2027-01-01").fromPrice, null);

// Deterministic fixture keeps filter coverage independent of supplier price/offer churn.
const now = new Date("2026-12-18T15:00:00Z");
const fixture = [
  { id: "a", line: "MSC Cruises", category: "ocean", tripType: "Ocean cruise", destinations: ["Bahamas"], travelStart: "2027-01-07", travelEnd: "2027-01-07", fromPrice: 180, bookBy: null },
  { id: "b", line: "AmaWaterways", category: "river", tripType: "River cruise", destinations: ["Europe"], travelStart: "2027-05-01", travelEnd: "2027-07-31", fromPrice: 1739, bookBy: "2026-12-31" },
  { id: "c", line: "Disney Cruise Line", category: "disney", tripType: "Disney cruise", destinations: ["Asia"], headline: "Disney Adventure", travelStart: "2027-01-04", travelEnd: "2027-12-16", bookBy: "2026-12-20" },
  { id: "d", line: "Disney Cruise Line", category: "disney", tripType: "Disney cruise", destinations: ["Florida"], travelStart: "2027-04-01", travelEnd: "2027-09-30", bookBy: "2027-01-06" },
  { id: "e", line: "MSC Cruises", category: "ocean", tripType: "Ocean cruise", destinations: ["Worldwide"], travelStart: null, travelEnd: null, bookBy: "2026-12-21" },
];
const ids = (filters) => filterSpecials(fixture, filters, now).map(x => x.id);
assert.deepEqual(ids({line:"MSC Cruises"}), ["a","e"]);
assert.deepEqual(ids({budget:"500"}), ["a"]);
assert.deepEqual(ids({budget:"2000"}), ["a","b"]);
assert.deepEqual(ids({budget:"500",includeUnpriced:true}), ["a","c","d","e"]);
assert.deepEqual(ids({budget:"quote"}), ["c","d","e"]);
assert.deepEqual(ids({category:"ocean",line:"Disney Cruise Line"}), ["c","d"]);
assert.deepEqual(ids({destination:"Asia",search:"Disney Adventure"}), ["c"]);
assert.deepEqual(ids({destination:"Asia"}), ["c","e"]);
assert.deepEqual(ids({from:"2028-01-01",line:"Disney Cruise Line"}), []);
assert.deepEqual(ids({from:"2027-05-01",to:"2027-04-01"}), []);
assert.deepEqual(ids({deadline:"7"}), ["c","e"]);
assert.deepEqual(ids({deadline:"open"}), ["a"]);
assert.deepEqual(ids({sort:"deadline"}), ["c","e","b","d","a"]);
assert.deepEqual(ids({sort:"price"}), ["a","b","c","d","e"]);

assert.equal(promotionStatus({bookBy:"2026-12-16"},new Date("2026-12-17T04:59:00Z")),"soon");
assert.equal(promotionStatus({bookBy:"2026-12-16"},new Date("2026-12-17T05:00:00Z")),"expired");
assert.equal(promotionStatus({bookBy:null,availableThrough:"2026-12-16"},new Date("2026-12-17T05:00:00Z")),"expired");
assert.equal(promotionStatus({archived:true,bookBy:"2027-12-31"},now),"archived");
assert.equal(promotionStatus({bookBy:null,travelEnd:"2026-12-17"},now),"expired");
assert.equal(supplierLinks.size, 2);
assert.equal(supplierLinks.get("AmaWaterways").href, "https://www.amawaterways.com/agent/endlessdreamtravel");
assert.equal(supplierLinks.get("Virgin Voyages").href, "https://www.virginvoyages.com/book/voyage-planner/find-a-voyage?cabins=1&currencyCode=USD&agentId=140046&agencyId=31527&bookingChannel=FMLINK");
console.log("Shared promotion data, featured order, all filters, local-date expiration, and approved supplier links passed.");
