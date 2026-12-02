import disneyImage from "../assets/specials/disney-world.png";
import vikingImage from "../assets/specials/viking.jpg";

const cruiseImage = "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=85";

export const weeklySpecialsLastUpdated = "December 1, 2026";

export function buildWeeklySpecials(brandLogos) {
  return [
    {
      line: "AmaWaterways", logo: brandLogos.amaWaterways, image: cruiseImage,
      sourceUrl: "https://www.amawaterways.com/offers/save",
      headline: "Save Up to $2,500 + a Balcony Upgrade",
      offer: "Season of More adds a complimentary one-category upgrade for eligible balcony cabins, or $250 onboard credit per stateroom for suites.",
      bestFor: "River-cruise travelers planning Europe, the Mekong, Egypt or Colombia",
      finePrint: "Book October 1–December 31, 2026 for select 2026–28 river cruises; Africa is excluded. Savings vary by sailing and are per stateroom based on double occupancy. Solo cruise savings are half the stated per-stateroom amount. Upgrades apply to eligible balcony categories, excluding suites, and depend on availability. Suites receive $250 onboard credit instead of the upgrade. Airfare, land packages, visas and gratuities are additional; combinability restrictions apply.",
    },
    {
      line: "Viking", logo: brandLogos.viking, image: vikingImage,
      sourceUrl: "https://www.vikingcruises.com/oceans/promotions.html",
      headline: "December Ocean Offers: Save Up to $6,000 Per Couple",
      offer: "Explore select ocean voyages with special fares, airfare offers and a $25 deposit on qualifying departures. The maximum fare savings apply only to certain itineraries, dates and cabin categories.",
      bestFor: "Couples planning an ocean cruise in the British Isles, Scandinavia or beyond",
      finePrint: "Book December 1–31, 2026 for select 2026–29 ocean sailings. The $25 deposit applies from May 2027 on voyages of 35 days or less and from July 2027 on longer voyages; World Cruises are excluded. For 2027 voyages, final payment is due January 7, 2027 or 120 days before departure, whichever comes first. Airfare offers vary by gateway and departure.",
    },
    {
      line: "Walt Disney World", logo: brandLogos.disneyWorld, image: disneyImage,
      sourceUrl: "https://disneyworld.disney.go.com/special-offers/spring-2027-package-offer/",
      headline: "Save Up to $250 Per Night on Spring 2027 Packages",
      offer: "Save on select Disney Resorts Collection room-and-ticket packages of at least four nights and four ticket days. Eligible Value-resort packages generally save $40–$60 per night; the $250 maximum applies to selected resorts and dates.",
      bestFor: "Spring Break and summer 2027 Disney family vacations",
      finePrint: "Valid for select stays January 3–July 28, 2027. No fixed public booking deadline; resort, date and room exclusions apply and allocated inventory is limited. Cannot combine with another discount. A separate room-only offer provides up to 25% savings for select stays January 3–April 29, 2027.",
    },
    {
      line: "MSC Cruises", logo: brandLogos.msc, image: cruiseImage,
      sourceUrl: "https://www.msccruisesusa.com/deals/epic-europe-sale",
      headline: "Epic Europe Sale: Save Up to $600 Per Stateroom",
      offer: "Save on the fare for select Mediterranean and Northern Europe cruises, including departures in 2027.",
      bestFor: "Travelers planning a European cruise",
      finePrint: "Book November 13–December 10, 2026. Select departures only; the savings are based on double occupancy. New U.S. bookings only. MSC Yacht Club and group bookings are excluded. Availability and limits on combining offers apply.",
    },
    {
      line: "Seabourn", logo: { name: "Seabourn" }, image: cruiseImage,
      sourceUrl: "https://www.seabourn.com/en/us/special-offers/black-friday-sale",
      headline: "Veranda Suite Upgrades and $500 Shipboard Credit",
      offer: "Qualifying Veranda suites can receive a two-category upgrade. Eligible Oceanview and Veranda suites receive $500 shipboard credit per suite; Penthouse and higher categories receive $2,000.",
      bestFor: "Luxury travelers comparing small-ship ocean and expedition cruises",
      finePrint: "Book by December 8, 2026 for select sailings departing in 2026 or later. New bookings only; full World and Grand Voyages are excluded. Upgrades are limited by category and availability. Credit is for onboard spending and has no cash value. Confirm deposit and final-payment terms before booking.",
    },
    {
      line: "Holland America", logo: { name: "Holland America Line" }, image: cruiseImage,
      sourceUrl: "https://www.hollandamerica.com/en/us/cruise-deals/terms",
      headline: "Save on Sunshine: Up to 50% Off",
      offer: "Selected 2026–27 voyages offer fare savings for the first two guests sharing a stateroom.",
      bestFor: "Couples and destination-focused travelers planning 2026–27 cruises",
      finePrint: "Book by December 31, 2026 for selected 2026–27 departures. New bookings only, based on double occupancy and available inventory. Up to 50% off is measured against launch fares, which may not have resulted in actual sales. Grand Voyages and cruises of three days or less are excluded. Confirm current fare and package inclusions before booking.",
    },
    {
      line: "Disney Cruise Line", logo: brandLogos.dcl, image: cruiseImage,
      sourceUrl: "https://disneycruise.disney.go.com/special-offers/buy-2-get-2-half-off/",
      headline: "Disney Adventure: 50% Off Third & Fourth Guests",
      offer: "Sail from Singapore with half-price voyage fares for the third and fourth guests sharing a stateroom with two full-fare guests.",
      bestFor: "Families planning a Singapore vacation with a Disney cruise",
      finePrint: "Book by December 20, 2026 for selected Disney Adventure sailings January 4–December 16, 2027. February 4 and 8 and March 8 and 22, 2027 are excluded. Eligible categories 05A–11A only; Concierge and Suites excluded. Taxes, port expenses, gratuities and Port Adventures cost extra. Cannot combine with other discounts. Limited allocated inventory; eligible existing bookings require Disney to apply the offer. Airfare to Singapore is additional.",
    },
  ];
}
