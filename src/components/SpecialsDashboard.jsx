import { useState } from "react";
import { DealCard, PhotoCredits } from "./Specials.jsx";
import { getSpecials, weeklySpecialsLastUpdated } from "../data/weeklySpecials.js";
import { initialFilters, filterSpecials } from "../data/specialsFilters.js";
import heroPhoto from "../assets/specials/royal-cococay.webp";

const categories = [["all", "All offers"], ["disney", "Disney"], ["ocean", "Ocean cruises"], ["river", "River cruises"], ["resort", "All-inclusive resorts"]];
const storageKey = "edt-specials-archive-v1";
function readMarks() {
  try { const v = JSON.parse(localStorage.getItem(storageKey) || "[]"); return Array.isArray(v) ? v.filter(x => typeof x === "string") : []; } catch { return []; }
}
const format = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function SpecialsDashboard({ onQuote }) {
  const params = new URLSearchParams(window.location.search);
  const review = params.get("review") === "1";
  const defaultCategory = categories.some(([value]) => value === params.get("category")) ? params.get("category") : "all";
  const [filters, setFilters] = useState(() => ({ ...initialFilters, category: defaultCategory }));
  const [view, setView] = useState("available");
  const [list, setList] = useState(false);
  const [marks, setMarks] = useState(readMarks);
  const [previous, setPrevious] = useState(null);
  const [notice, setNotice] = useState("");
  const offers = getSpecials().map(o => review && marks.includes(o.id) && o.status === "expired" ? { ...o, status: "archived" } : o);
  const available = offers.filter(o => !["expired", "archived"].includes(o.status));
  const soon = available.filter(o => o.status === "soon");
  const expired = offers.filter(o => o.status === "expired");
  const archived = offers.filter(o => o.status === "archived");
  const groups = { available, soon, expired, archived };
  const pool = groups[view] || available;
  const filtered = filterSpecials(pool, filters);
  const options = (key) => [...new Set((review ? offers : available).flatMap(o => key === "destinations" ? o.destinations || [] : [o[key]]))].filter(Boolean).sort();
  const checkedDate = format.format(new Date(weeklySpecialsLastUpdated + "T12:00:00Z"));
  const update = (key, value) => setFilters(f => ({ ...f, [key]: value }));
  function selectView(value) { setView(value); setFilters(f => ({ ...f, deadline: "" })); }
  function saveMarks(next) {
    setMarks(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Session still works when storage is unavailable. */ }
  }
  function archive(ids) {
    setPrevious(marks); saveMarks([...new Set([...marks, ...ids])]); setNotice(`${ids.length} expired offer${ids.length === 1 ? "" : "s"} marked archived on this browser.`);
  }
  function restore(id) {
    setPrevious(marks); saveMarks(marks.filter(x => x !== id)); setNotice("Local archive mark removed.");
  }
  function reset() { setFilters({ ...initialFilters }); setView("available"); }
  const statusButtons = [["available", "Available offers", available.length], ["soon", "Ending within 7 days", soon.length], ...(review ? [["expired", "Expired · review", expired.length], ["archived", "Archived", archived.length]] : [])];
  return (
    <section className="dashboard" aria-labelledby="title">
      <div className="dashboardHero" style={{ backgroundImage: `linear-gradient(90deg, #172321f5, #172321b8 52%, #17232130), url("${heroPhoto}")` }}>
        <div className="wrap"><p className="overline">Travel specials</p><h1 id="title">Find your next great escape.</h1><p>Compare cruise, Disney and resort promotions, choose the dates and destinations you love, and let Amy confirm your perfect trip.</p><p className="dashboardReview">Last reviewed <time dateTime={weeklySpecialsLastUpdated}>{checkedDate}</time></p></div>
      </div>
      <div className="wrap dashboardMain">
        {review && <div className="reviewBanner"><strong>Offer review mode</strong><span>Expired and archived offers are hidden from the normal customer view. Local archive marks are for review only; permanent changes belong in weeklySpecials.js. This is not an authenticated admin page.</span><a href="/specials/" className="textLink">Customer view</a></div>}
        <div className="dashboardStats" role="group" aria-label="Offer status">
          {statusButtons.map(([key,label,count]) => <button key={key} className={`dashboardStat ${key}`} type="button" aria-pressed={view===key} onClick={() => selectView(key)}><strong>{count}</strong><span>{label}</span></button>)}
        </div>
        <div className="dashboardLayout">
          <aside className="dashboardFilters" aria-label="Filter travel specials">
            <div className="dashboardFilterHeading"><h2>Filter offers</h2><button className="linkButton" onClick={reset}>Reset</button></div>
            <label>Search<input type="search" value={filters.search} onChange={e => update("search",e.target.value)} placeholder="Cruise line, offer, destination" /></label>
            <label>Cruise line / supplier<select value={filters.line} onChange={e => update("line",e.target.value)}><option value="">All suppliers</option>{options("line").map(x => <option key={x}>{x}</option>)}</select></label>
            <label>Destination<select value={filters.destination} onChange={e => update("destination",e.target.value)}><option value="">All destinations</option>{options("destinations").map(x => <option key={x}>{x}</option>)}</select></label>
            <label>Desired travel from<input type="date" value={filters.from} onChange={e => update("from",e.target.value)} /></label>
            <label>Desired travel to<input type="date" min={filters.from || undefined} value={filters.to} onChange={e => update("to",e.target.value)} /></label>
            <label>Budget per person (USD)<select value={filters.budget} onChange={e => update("budget",e.target.value)}><option value="">Any budget</option>{[500,1000,2000,3000,5000].map(n => <option key={n} value={n}>{n.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0})} or less</option>)}<option value="quote">Quote required</option></select></label>
            <label className="dashboardCheck"><input type="checkbox" checked={filters.includeUnpriced} onChange={e => update("includeUnpriced",e.target.checked)} /> Include offers without published fares</label>
            <label>Promotion expires<select value={filters.deadline} onChange={e => update("deadline",e.target.value)}><option value="">Any deadline</option><option value="7">Within 7 days</option><option value="30">Within 30 days</option><option value="dated">Has a fixed booking date</option><option value="open">No fixed booking date</option></select></label>
            <p className="dashboardHint">Budget compares advertised starting fares per person, not total vacation costs. Flexible and unpublished travel windows may still appear; confirm with Amy.</p>
          </aside>
          <div className="dashboardResults">
            <div className="dashboardResultHead"><h2 aria-live="polite">{filtered.length} {view === "available" ? "" : view + " "}offer{filtered.length === 1 ? "" : "s"}</h2><div className="dashboardSort"><label>Sort <select value={filters.sort} onChange={e => update("sort",e.target.value)}><option value="featured">Featured order</option><option value="deadline">Expiration soonest</option><option value="price">Lowest starting fare</option><option value="line">Supplier A–Z</option></select></label><button className="btn ghost" aria-pressed={list} onClick={() => setList(v => !v)}>{list ? "Card view" : "List view"}</button></div></div>
            <div className="filters" role="group" aria-label="Trip type">{categories.map(([value,label]) => <button key={value} className="filter" aria-pressed={filters.category === value} onClick={() => update("category",value)}>{label}</button>)}</div>
            {view === "soon" && <p className="dashboardNotice">These promotions end within seven days. Availability may change before the deadline.</p>}
            {filters.from && filters.to && filters.from > filters.to && <p className="dashboardNotice" role="alert">Choose an end date on or after your start date.</p>}
            {review && view === "expired" && filtered.length > 0 && <div className="dashboardNotice dashboardActions"><span>Closed promotions cannot be quoted.</span><button className="btn ghost" onClick={() => archive(filtered.map(o => o.id))}>Archive displayed expired offers</button></div>}
            {notice && <div className="dashboardNotice dashboardActions" role="status"><span>{notice}</span>{previous && <button className="linkButton" onClick={() => { saveMarks(previous);setPrevious(null);setNotice("Change undone."); }}>Undo</button>}<button className="linkButton" onClick={() => setNotice("")}>Dismiss</button></div>}
            <div className={`deals dashboardCards${list ? " dashboardList" : ""}`}>{filtered.map(deal => <DealCard key={deal.id} deal={deal} onQuote={onQuote} dashboard onArchive={review ? id => archive([id]) : undefined} onRestore={review ? restore : undefined} />)}</div>
            {!filtered.length && <div className="emptyDeals"><h3>No matching offers</h3><p>Try a different destination, dates or budget.</p><button className="btn ghost" onClick={reset}>Clear filters</button></div>}
            <p className="dealDisclaimer">Offers depend on availability, eligibility and cabin category. Amy will confirm current prices, blackout dates, fees and terms before booking.</p>
            <PhotoCredits offers={[...filtered, { visual: "royal" }]} />
          </div>
        </div>
      </div>
    </section>
  );
}
