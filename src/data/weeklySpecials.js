import disneyImage from "../assets/specials/disney-world.png";
import beachesImage from "../assets/specials/beaches-resort.webp";

const cruiseImage = "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=85";

export const weeklySpecialsLastUpdated = "November 24, 2026";

export function buildWeeklySpecials(brandLogos) {
  return [
    {
      line: "Beaches Resorts", logo: brandLogos.beaches, image: beachesImage,
      sourceUrl: "https://www.beaches.com/black-friday-registration/",
      headline: "Turks & Caicos: $1,000 Room Credit on Eligible 7-Night Stays",
      offer: "Beaches’ Black Friday sale adds a $1,000 instant room credit on eligible seven-night stays. Qualifying dates and airfare can add a $500 air credit.",
      bestFor: "Families planning a 2027 all-inclusive beach vacation",
      finePrint: "Book by December 1, 2026. Instant room credit applies to qualifying stays through December 31, 2028. For the $500 air credit on an eligible seven-night stay, travel November 28, 2026–August 6, 2027, excluding December 21–January 1, February 11–18 and March 13–April 2. Airfare must be booked through Beaches and the booking must include two adults with two paid airline tickets. New bookings only; room category and availability restrictions apply.",
    },
    {
      line: "Princess Cruises", logo: { name: "Princess Cruises" }, image: cruiseImage,
      sourceUrl: "https://www.princess.com/cruise-deals-promotions/limited-time-offer",
      headline: "Blue Friday: Up to 50% Off Select Cruise Fares",
      offer: "Select voyages also offer no cruise fare for the third and fourth guests sharing a stateroom with two paying guests. Taxes and fees still apply.",
      bestFor: "Families comparing Alaska, Caribbean or Europe cruises",
      finePrint: "Book by December 7, 2026. Up to 50% off applies to qualifying fares for the first two guests. Third- and fourth-guest fare offers are limited by sailing, stateroom and availability; confirm the full price for everyone traveling.",
    },
    {
      line: "Virgin Voyages", logo: brandLogos.virgin,
      sourceUrl: "https://www.virginvoyages.com/promotional-terms-and-conditions",
      headline: "Black Friday: 80% Off the Second Sailor’s Fare",
      offer: "Two adults sharing an eligible cabin get the equivalent of 40% off each base voyage fare. Eligible 6–9-night Sea Terrace bookings also receive a $250 Bar Tab per cabin.",
      bestFor: "Couples and friends looking for an adults-only cruise",
      finePrint: "Book by 11:59 p.m. ET December 3, 2026. Fare and Bar Tab eligibility differ by cabin. Lock It In, Insider, Sea View and Mega RockStar cabins do not receive the Bar Tab. Charter voyages are excluded; availability and combination restrictions apply.",
    },
    {
      line: "AmaWaterways", logo: brandLogos.amaWaterways, image: cruiseImage,
      sourceUrl: "https://www.amawaterways.com/offers/save",
      headline: "Save Up to $2,500 + a Balcony Upgrade",
      offer: "Season of More adds a complimentary one-category upgrade for eligible balcony cabins, or $250 onboard credit per stateroom for suites.",
      bestFor: "River-cruise travelers planning Europe, the Mekong, Egypt or Colombia",
      finePrint: "Book October 1–December 31, 2026 for select 2026–28 river cruises; Africa is excluded. Savings vary by sailing and are per stateroom based on double occupancy. Upgrades apply to eligible balcony categories, excluding suites, and depend on availability. Suites receive $250 onboard credit instead of the upgrade. Airfare, land packages, visas and gratuities are additional; combinability restrictions apply.",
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
      line: "Holland America", logo: { name: "Holland America Line" }, image: cruiseImage,
      sourceUrl: "https://www.hollandamerica.com/en/us/cruise-deals/terms?ICID=INTHWEB20260728RBFR5ASV7D",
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
