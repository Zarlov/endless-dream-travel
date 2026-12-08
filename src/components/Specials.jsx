import { useState } from "react";
import { getActiveSpecials, weeklySpecialsLastUpdated } from "../data/weeklySpecials.js";
import disneyCruise from "../assets/specials/disney-wish.webp";
import disneyParks from "../assets/specials/disney-world.png";
import virgin from "../assets/specials/scarlet-lady.webp";
import explora from "../assets/specials/explora-journeys.webp";
import royal from "../assets/specials/icon-of-the-seas.webp";
import msc from "../assets/specials/msc-family-cruise.webp";
import ama from "../assets/specials/amawaterways.jpg";
import ncl from "../assets/specials/norwegian-prima.webp";
import oceania from "../assets/specials/oceania-marina.webp";
import viking from "../assets/specials/viking-star.webp";
import holland from "../assets/specials/hal-rotterdam.webp";

const filters = [
  ["all", "All offers"],
  ["disney", "Disney"],
  ["ocean", "Ocean cruises"],
  ["river", "River cruises"],
  ["resort", "All-inclusive resorts"],
];
const commons = "https://commons.wikimedia.org/wiki/File:";
function shipPhoto(src, alt, author, file, license = "by-sa") {
  return { src, alt, credit: { author, url: commons + file, license } };
}
const visuals = {
  disneyCruise: shipPhoto(disneyCruise, "Disney Wish in Port Canaveral", "Larry D. Moore", "Wish_in_Port_Canaveral_2024.jpg", "by"),
  disneyParks: { src: disneyParks, alt: "Family enjoying Walt Disney World" },
  virgin: shipPhoto(virgin, "Virgin Voyages’ Scarlet Lady off Genoa", "Sidvics", "Virgin_Voyages_-_Scarlet_Lady_-_In_partenza_dal_porto_di_Genova_-_25_09_2020.jpg"),
  explora: { src: explora, alt: "A luxury ship sailing past a coastal city" },
  royal: shipPhoto(royal, "Royal Caribbean’s Icon of the Seas off Puerto Rico", "Corey Seeman", "Icon_of_the_Seas_Puerto_Rico_2025_(cropped).jpg"),
  msc: { src: msc, alt: "Travelers looking out at a cruise ship in the Caribbean" },
  ama: { src: ama, alt: "AmaWaterways river cruise ship" },
  ncl: shipPhoto(ncl, "Norwegian Prima sailing through Amsterdam", "Chrissy85", "Norwegian_Prima_in_Amsterdam.jpg"),
  oceania: shipPhoto(oceania, "Oceania’s Marina in Sète, France", "Christian Ferrer", "Marina_(ship,_2011),_S%C3%A8te_01.jpg", "by"),
  viking: shipPhoto(viking, "Viking Star in Norway’s Geirangerfjord", "Tiraspolsky", "Cruise_ship_Viking_Star._Geirangerfjord._Norway.jpg"),
  holland: shipPhoto(holland, "Holland America’s Rotterdam beside the Rotterdam skyline", "Ymblanter", "Rotterdam_Ship_at_Holland_America_Line_Terminal_1.jpg"),
};
const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const dateLabel = (date) => formatter.format(new Date(`${date}T12:00:00Z`));

function DealCard({ deal, onQuote }) {
  const visual = visuals[deal.visual];
  const titleId = `deal-${deal.id}`;
  return (
    <article className="deal" aria-labelledby={titleId}>
      <div className={`dealMedia${visual ? "" : " dealMediaPlain"}`}>
        {visual && <img src={visual.src} alt={visual.alt} loading="lazy" decoding="async" />}
        <span className="number" aria-label={`Overall rank ${deal.rank}`}>#{deal.rank}</span>
      </div>
      <div className="dealBody">
        <div className="dealMeta"><span>{deal.line}</span><span className="callout">{deal.callout}</span></div>
        <h3 id={titleId}>{deal.headline}</h3>
        <p>{deal.offer}</p>
        <dl className="facts">
          <div><dt>Travel</dt><dd>{deal.travel}</dd></div>
          <div><dt>Book by</dt><dd>{deal.bookBy ? <time dateTime={deal.bookBy}>{dateLabel(deal.bookBy)}</time> : "While available"}</dd></div>
        </dl>
        <details className="terms">
          <summary>Offer details</summary>
          <p>{deal.terms}</p>
          <a className="textLink" href={deal.sourceUrl} target="_blank" rel="noopener noreferrer">View supplier terms<span className="sr-only"> (new tab)</span></a>
        </details>
        <a href="#contact" className="btn dealAction" onClick={() => onQuote(deal)} aria-label={`Ask Amy about ${deal.line}: ${deal.headline}`}>Ask Amy about this deal</a>
      </div>
    </article>
  );
}

export default function Specials({ filter, onFilter, onQuote }) {
  const [showAll, setShowAll] = useState(false);
  const active = getActiveSpecials();
  const filtered = filter === "all" ? active : active.filter(({ category }) => category === filter);
  const cards = showAll || filter !== "all" ? filtered : filtered.slice(0, 6);
  const creditedPhotos = [...new Set(active.map(({ visual }) => visuals[visual]))].filter((visual) => visual?.credit);

  function selectCategory(category) {
    setShowAll(false);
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
        {filter === "all" && filtered.length > 6 && <button type="button" className="btn ghost moreDeals" aria-controls="ranked-deals" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>{showAll ? "Show top six offers" : `See all ${filtered.length} offers`}</button>}
        <p className="dealDisclaimer">Offers depend on availability and eligibility. Amy will confirm the current price and terms before booking.</p>
        {creditedPhotos.length > 0 && <details className="photoCredits">
          <summary>Photo credits</summary>
          <p>These photos show representative ships and have been cropped and resized.</p>
          <ul>
            {creditedPhotos.map(({ credit, alt }) => <li key={credit.url}>
              <a href={credit.url}>{alt}</a> by {credit.author} · <a href={`https://creativecommons.org/licenses/${credit.license}/4.0/`}>CC {credit.license.toUpperCase()} 4.0</a>
            </li>)}
          </ul>
        </details>}
      </div>
    </section>
  );
}
