import { getFeaturedSpecials, weeklySpecialsLastUpdated, daysUntil } from "../data/weeklySpecials.js";
import { supplierLinks } from "../data/supplierLinks.js";
import princess from "../assets/specials/princess-glacier-bay.webp";
import beaches from "../assets/specials/beaches-resort.webp";
import sandals from "../assets/specials/sandals-resort.webp";
import princessLogo from "../assets/brands/princess.png";
import beachesLogo from "../assets/brands/beaches.png";
import sandalsLogo from "../assets/brands/sandals-logo.png";
import disneyCruise from "../assets/specials/disney-castaway-cay.webp";
import disneyParks from "../assets/specials/disney-world.png";
import virgin from "../assets/specials/virgin-ibiza-sunset.webp";
import explora from "../assets/specials/explora-lipari-harbor.webp";
import royal from "../assets/specials/royal-cococay.webp";
import msc from "../assets/specials/msc-family-cruise.webp";
import ama from "../assets/specials/ama-durnstein-danube.webp";
import ncl from "../assets/specials/norwegian-great-stirrup-cay.webp";
import oceania from "../assets/specials/oceania-barcelona-market.webp";
import viking from "../assets/specials/viking-geirangerfjord.webp";
import holland from "../assets/specials/holland-willemstad.webp";
import dclLogo from "../assets/brands/dcl.png";
import parksLogo from "../assets/brands/disney-world-logo.png";
import virginLogo from "../assets/brands/virgin.png";
import exploraLogo from "../assets/brands/explora-mandala.svg";
import royalLogo from "../assets/brands/rccl.png";
import mscLogo from "../assets/brands/msc.png";
import amaLogo from "../assets/brands/amawaterways.jpg";
import nclLogo from "../assets/brands/ncl.png";
import oceaniaLogo from "../assets/brands/oceania-wordmark.svg";
import vikingLogo from "../assets/brands/viking-wordmark.svg";
import hollandLogo from "../assets/brands/holland-america-wordmark.svg";

const filters = [
  ["all", "All offers"],
  ["disney", "Disney"],
  ["ocean", "Ocean cruises"],
  ["river", "River cruises"],
  ["resort", "All-inclusive resorts"],
];
const commons = "https://commons.wikimedia.org/wiki/File:";
function photo(src, alt, logo, author, file, license = "by-sa", version = "4.0") {
  return { src, alt, logo, credit: { author, url: commons + file, license, version } };
}
const visuals = {
  princess: {
    src: princess, alt: "A day boat in front of Margerie Glacier in Alaska’s Glacier Bay", logo: princessLogo,
    credit: { author: "National Park Service", url: commons + "Day_Boat_and_Margerie_Glacier_(2014)_(fc81cb1f-6a2e-4acd-804d-7e2abe5bca02).jpg", licenseLabel: "U.S. public domain", licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-USGov-NPS" },
  },
  beaches: { src: beaches, alt: "Illustrative family getaway at a tropical beach resort", logo: beachesLogo },
  sandals: { src: sandals, alt: "Illustrative couples getaway at a tropical beachfront resort", logo: sandalsLogo },
  disneyCruise: photo(disneyCruise, "Families swimming at Disney’s Castaway Cay with Disney Magic in the distance", dclLogo, "Soprano For Now", "Castaway_Cay_beach.jpg", "by", "2.0"),
  disneyParks: { src: disneyParks, alt: "Family enjoying Walt Disney World", logo: parksLogo },
  virgin: photo(virgin, "Sunset over the water at Cala Comte, Ibiza", virginLogo, "AinaCE", "Sunset_Cala_Comte.JPG"),
  explora: {
    ...photo(explora, "Lipari’s harbor and hilltop castle in Sicily", exploraLogo, "Francesco Tosoni (Super nabla)", "Lipari._Castello_di_Lipari_da_Marina_Corta_(01521).JPG"),
    logoLabel: "Explora Journeys",
  },
  royal: photo(royal, "Colorful attractions and turquoise water at Perfect Day at CocoCay", royalLogo, "Larry D. Moore", "CocoCay_Bahamas_2024.jpg", "by"),
  msc: { src: msc, alt: "Family looking out over a Caribbean cove", logo: mscLogo },
  ama: photo(ama, "Dürnstein and the Danube in Austria’s Wachau Valley", amaLogo, "HueSatLum", "D%C3%BCrnstein_from_above.jpg"),
  ncl: photo(ncl, "Turquoise water and a lighthouse at Great Stirrup Cay", nclLogo, "Larry D. Moore", "Great_Stirrup_Cay_2024.jpg", "by"),
  oceania: photo(oceania, "Fruit and produce stalls at Barcelona’s La Boqueria market", oceaniaLogo, "Moheen Reeyad", "Fruit_stalls_in_Mercat_de_la_Boqueria_(01).jpg"),
  viking: photo(viking, "Mountain scenery overlooking Norway’s Geirangerfjord", vikingLogo, "Saipal Oslo, Norway", "Geirangerfjord_-_Flydalsjuvet.jpg", "by", "2.0"),
  holland: {
    ...photo(holland, "Colorful waterfront buildings in Willemstad, Curaçao", hollandLogo, "fraganda", "Handelskade_Willemstad_-_Curacao.jpg"),
    inverseLogo: true,
  },
};
const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const dateLabel = (date) => formatter.format(new Date(`${date}T12:00:00Z`));

export function DealCard({ deal, onQuote, dashboard = false, onArchive, onRestore }) {
  const visual = visuals[deal.visual];
  const supplierLink = supplierLinks.get(deal.line);
  const closed = ["expired", "archived"].includes(deal.status);
  const label = deal.status === "soon" ? (daysUntil(deal.bookBy) === 0 ? "Ends today" : `Ends in ${daysUntil(deal.bookBy)} days`) : ({ active: "Available", open: "While available", expired: "Expired", archived: "Archived" })[deal.status];
  const titleId = `deal-${deal.id}`;
  return (
    <article className={`deal${closed ? " dealClosed" : ""}`} aria-labelledby={titleId}>
      <div className={`dealMedia${visual ? "" : " dealMediaPlain"}`}>
        {visual && <img className="dealPhoto" src={visual.src} alt={visual.alt} loading="lazy" decoding="async" />}
        {visual?.logo && (
          <span className={`dealBrand${visual.inverseLogo ? " dealBrandInverse" : ""}${visual.logoLabel ? " dealBrandStacked" : ""}`} aria-hidden="true">
            <img src={visual.logo} alt="" loading="lazy" decoding="async" />
            {visual.logoLabel && <span>{visual.logoLabel}</span>}
          </span>
        )}
        {dashboard && <span className={`offerStatus ${deal.status}`}>{label}</span>}
      </div>
      <div className="dealBody">
        <div className="dealMeta"><span>{deal.line}</span><span className="callout">{deal.callout}</span></div>
        <h3 id={titleId}>{deal.headline}</h3>
        <p>{deal.offer}</p>
        <dl className="facts">
          <div><dt>Travel</dt><dd>{deal.travel}</dd></div>
          <div><dt>Book by</dt><dd>{deal.bookBy ? <time dateTime={deal.bookBy}>{dateLabel(deal.bookBy)}</time> : "While available"}</dd></div>
          {dashboard && <><div><dt>Destination</dt><dd>{deal.destinations?.join(", ") || "Varies by sailing"}</dd></div><div><dt>Fare / pp</dt><dd>{Number.isFinite(deal.fromPrice) ? `From ${deal.fromPrice.toLocaleString("en-US")}` : "Request quote"}</dd></div></>}
        </dl>
        <details className="terms">
          <summary>Offer details</summary>
          <p>{deal.terms}</p>
          {deal.priceNote && dashboard && <p>{deal.priceNote}</p>}
          <a className="textLink" href={deal.sourceUrl} target="_blank" rel="noopener noreferrer">View supplier terms<span className="sr-only"> (new tab)</span></a>
        </details>
        {!closed && supplierLink && <a className="textLink dealPartner" href={supplierLink.href} target="_blank" rel="noopener noreferrer">{supplierLink.label}<span className="sr-only"> (new tab)</span></a>}
        {closed ? <p className="closedNote">Not available for booking.</p> : <a href="#contact" className="btn dealAction" onClick={() => onQuote(deal)} aria-label={`Ask Amy about ${deal.line}: ${deal.headline}`}>Ask Amy about this deal</a>}
        {onArchive && deal.status === "expired" && <button className="btn ghost" type="button" onClick={() => onArchive(deal.id)}>Archive offer locally</button>}
        {onRestore && deal.status === "archived" && !deal.archived && <button className="btn ghost" type="button" onClick={() => onRestore(deal.id)}>Remove local archive mark</button>}
      </div>
    </article>
  );
}

export default function Specials({ filter, onFilter, onQuote }) {
  const active = getFeaturedSpecials();
  const filtered = filter === "all" ? active : active.filter(({ category }) => category === filter);
  const cards = filtered.slice(0, 6);

  function selectCategory(category) {
    onFilter(category);
  }

  return (
    <section className="specials" id="weekly-specials" aria-labelledby="specials-title">
      <div className="wrap">
        <div className="sectionTop">
          <div><p className="overline">Weekly specials</p><h2 id="specials-title">The best deals we found</h2><p>Compare who each deal is best for, when to travel, and when to book.</p></div>
          <p className="refreshNote"><span>Last reviewed</span><time dateTime={weeklySpecialsLastUpdated}>{dateLabel(weeklySpecialsLastUpdated)}</time></p>
        </div>
        {active.length > 0 && <div className="filters" role="group" aria-label="Filter specials by trip type">
          {filters.map(([value, label]) => <button key={value} type="button" className="filter" aria-pressed={value === filter} onClick={() => selectCategory(value)}>{label}</button>)}
        </div>}
        <p className="sr-only" role="status">{cards.length} of {filtered.length} offers shown, in overall rank order.</p>
        {cards.length > 0 ? (
          <div className="deals" id="ranked-deals">{cards.map((deal) => <DealCard key={deal.id} deal={deal} onQuote={onQuote} />)}</div>
        ) : (
          <div className="emptyDeals"><p>{active.length ? "No featured offers in this category right now." : "We’re checking the next round of offers."} Amy can help you find current options.</p><a href="#contact" className="textLink">Ask Amy what’s available</a></div>
        )}
        <a className="btn accent moreDeals" href={filter === "all" ? "/specials/" : `/specials/?category=${filter}`}>Explore all travel specials</a>
        <p className="dealDisclaimer">Offers depend on availability and eligibility. Amy will confirm the current price and terms before booking.</p>
        <PhotoCredits offers={cards} />
      </div>
    </section>
  );
}

export function PhotoCredits({ offers }) {
  const creditedPhotos = [...new Set(offers.map(({ visual }) => visuals[visual]))].filter((visual) => visual?.credit);
  return (creditedPhotos.length > 0 && <details className="photoCredits">
          <summary>Photo credits</summary>
          <p>Photos show examples of destinations and experiences. Itineraries vary. Photos have been cropped and resized; the Castaway Cay photo was also color adjusted.</p>
          <ul>
            {creditedPhotos.map(({ credit, alt }) => <li key={credit.url}>
              <a href={credit.url}>{alt}</a> by {credit.author} · <a href={credit.licenseUrl ?? `https://creativecommons.org/licenses/${credit.license}/${credit.version}/`}>{credit.licenseLabel ?? `CC ${credit.license.toUpperCase()} ${credit.version}`}</a>
            </li>)}
          </ul>
        </details>);
}
