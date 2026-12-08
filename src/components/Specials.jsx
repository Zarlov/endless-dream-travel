import { useState } from "react";
import { getActiveSpecials, weeklySpecialsLastUpdated } from "../data/weeklySpecials.js";
import disneyParks from "../assets/specials/disney-world.png";
import virgin from "../assets/brands/virgin.png";
import explora from "../assets/specials/explora-journeys.webp";
import royal from "../assets/brands/rccl.png";
import msc from "../assets/specials/msc-family-cruise.webp";
import ama from "../assets/specials/amawaterways.jpg";
import ncl from "../assets/brands/ncl.png";
import viking from "../assets/brands/viking.png";

const filters = [
  ["all", "All offers"],
  ["disney", "Disney"],
  ["ocean", "Ocean cruises"],
  ["river", "River cruises"],
  ["resort", "All-inclusive resorts"],
];
const visuals = {
  disneyParks: { src: disneyParks, alt: "Family enjoying Walt Disney World" },
  virgin: { src: virgin, logo: true },
  explora: { src: explora, alt: "A luxury ship sailing past a coastal city" },
  royal: { src: royal, logo: true },
  msc: { src: msc, alt: "Travelers looking out at a cruise ship in the Caribbean" },
  ama: { src: ama, alt: "AmaWaterways river cruise ship" },
  ncl: { src: ncl, logo: true },
  viking: { src: viking, logo: true },
};
const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const dateLabel = (date) => formatter.format(new Date(`${date}T12:00:00Z`));

function DealCard({ deal, onQuote }) {
  const visual = visuals[deal.visual];
  const titleId = `deal-${deal.id}`;
  return (
    <article className="deal" aria-labelledby={titleId}>
      <div className={`dealMedia${visual?.logo || !visual ? " logoOnly" : ""}`}>
        {visual ? <img className={visual.logo ? "brandHero" : undefined} src={visual.src} alt={visual.alt ?? ""} loading="lazy" decoding="async" /> : <span className="textMark" aria-hidden="true">{deal.line}</span>}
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
      </div>
    </section>
  );
}
