import { useRef, useState } from "react";
import logo from "./assets/logos/logo-primary.png";
import shipMark from "./assets/logos/logo-ship.png";
import hero from "./assets/specials/beaches-resort.webp";
import Specials from "./components/Specials.jsx";
import SpecialsDashboard from "./components/SpecialsDashboard.jsx";
import QuoteForm from "./components/QuoteForm.jsx";

const emptyInterest = { tripType: "", deal: null };
const tripStyles = [["disney", "Disney vacations"], ["ocean", "Ocean cruises"], ["river", "River cruises"], ["resort", "All-inclusive resorts"]];

export default function App() {
  const isSpecialsPage = /^\/specials\/?$/.test(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [interest, setInterest] = useState(emptyInterest);
  const menu = useRef(null);
  const quoteFocus = useRef(null);

  function pickDeal(deal) {
    setInterest({ deal, tripType: deal.tripType });
    requestAnimationFrame(() => quoteFocus.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header id="top" onKeyDown={event => {
        if (event.key === "Escape" && menuOpen) { setMenuOpen(false); menu.current?.focus(); }
      }}>
        <div className="wrap bar">
          <a className="logo" href="/" aria-label="Endless Dream Travel home"><img src={logo} alt="Endless Dream Travel" width="80" height="62" /></a>
          <button type="button" className="btn menuButton" ref={menu} aria-controls="nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
          <nav id="nav" className="navigation" aria-label="Main navigation" data-open={menuOpen}>
            <a href="/#services" onClick={() => setMenuOpen(false)}>Trip styles</a>
            <a href="/specials/" aria-current={isSpecialsPage ? "page" : undefined} onClick={() => setMenuOpen(false)}>Specials</a>
            <a href="/#amy" onClick={() => setMenuOpen(false)}>Meet Amy</a>
            <a className="btn accent" href="#contact" onClick={() => setMenuOpen(false)}>Get a free quote</a>
          </nav>
        </div>
      </header>
      <main id="main">
        {isSpecialsPage ? <SpecialsDashboard onQuote={pickDeal} /> : <>
        <section className="heroarea" aria-labelledby="title"><div className="wrap hero">
          <div><p className="overline">Personal travel planning</p><h1 id="title">Dream bigger.<br />Stress less.</h1><p>Disney vacations, cruises and all-inclusive escapes planned with Amy, at no extra cost to you.</p>
            <div className="heroActions"><a className="btn accent" href="#contact">Get a free quote</a><a className="textLink" href="/specials/">Browse specials</a></div>
          </div>
          <img className="heroPhoto" src={hero} width="1536" height="1024" fetchPriority="high" alt="A family walking along a tropical beach beside a resort" />
        </div></section>

        <section id="services" className="wrap paths" aria-labelledby="paths-title">
          <div id="specialties"><h2 id="paths-title">Find your kind of trip</h2>
            <div className="pathsGrid">{tripStyles.map(([category, label]) => <a key={category} className="path" href="#weekly-specials" onClick={() => setFilter(category)}>{label}</a>)}</div>
            <p className="otherServices">Already have a trip in mind? Amy can also help with <a href="#contact" onClick={() => setInterest({ tripType: "Excursions", deal: null })}>excursions</a> and <a href="#contact" onClick={() => setInterest({ tripType: "Trip insurance", deal: null })}>travel insurance</a>.</p>
          </div>
        </section>

        <Specials filter={filter} onFilter={setFilter} onQuote={pickDeal} />

        <section className="wrap about" id="amy" aria-labelledby="about-title">
          <div><p className="overline">Your travel advisor</p><h2 id="about-title">Meet Amy</h2><p>Not sure which ship, resort or itinerary fits? Amy helps you compare what’s included and plan around the way you want to travel.</p><p>Start with a destination, a budget, or just an idea. Planning is complimentary.</p><a href="#contact" className="textLink">Tell Amy what you’re dreaming about</a></div>
          <div className="cred"><img src={shipMark} width="110" height="88" alt="" loading="lazy" /><div><strong>Specialist training</strong><ul><li>College of Disney Knowledge</li><li>Sandals Specialist</li><li>Cruise line training, including MSC and Royal Caribbean</li></ul></div></div>
        </section>

        <section id="process" className="process"><div className="wrap">
          <p className="overline">How it works</p><h2>A little help at every step</h2>
          <ol><li><strong>Share your idea.</strong> Give Amy the dates, budget, or experiences you have in mind.</li><li><strong>Compare your options.</strong> Amy helps you understand the differences and what’s included.</li><li><strong>Book when you’re ready.</strong> Once you choose, Amy helps coordinate the details.</li></ol>
        </div></section>

        </>}
        <QuoteForm interest={interest} onTripType={tripType => setInterest(current => ({ ...current, tripType }))} onReset={() => setInterest(emptyInterest)} quoteFocus={quoteFocus} />
      </main>
      <footer><div className="wrap footer"><img src={logo} alt="Endless Dream Travel" width="65" height="52" loading="lazy" /><p>Dream bigger. Stress less. Let us take care of the rest.</p></div></footer>
      <div className="mobileActions"><a href="/specials/" className="btn ghost">See specials</a><a href="#contact" className="btn accent">Get a free quote</a></div>
    </>
  );
}
