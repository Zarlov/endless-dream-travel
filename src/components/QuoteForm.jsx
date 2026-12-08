import { useState } from "react";

const endpoint = "https://formspree.io/f/mzdoeddd";
const tripTypes = ["Disney vacation", "Disney cruise", "Ocean cruise", "River cruise", "All-inclusive resort", "Excursions", "Trip insurance", "Not sure yet"];

export default function QuoteForm({ interest, onTripType, onReset, quoteFocus }) {
  const [status, setStatus] = useState("idle");
  const selected = interest.deal;
  const dealName = selected ? `${selected.line} — ${selected.headline}` : "";

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Quote request not accepted");
      form.reset();
      onReset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="quoteArea" id="contact" aria-labelledby="quote-title">
      <div className="wrap quote">
        <div>
          <p className="overline">Start planning</p>
          <h2 id="quote-title" tabIndex="-1" ref={quoteFocus}>Let’s find your trip</h2>
          <p>Share what you know so far. Dates and details can be flexible.</p>
          <div className="contactLinks"><a href="mailto:amy@endlessdreamtravel.com">Email Amy</a><a href="https://www.facebook.com/profile.php?id=100095220074150" target="_blank" rel="noopener noreferrer">Find us on Facebook</a></div>
        </div>
        <form onSubmit={handleSubmit} method="post" action={endpoint}>
          <input type="hidden" name="_subject" value="New Vacation Quote Request" />
          <input type="hidden" name="source" value="Endless Dream Travel Website" />
          {selected && <div className="selected"><span>Selected offer: {dealName}</span><button type="button" onClick={() => { onReset(); setStatus("idle"); }}>Remove</button><input type="hidden" name="weeklySpecial" value={dealName} /></div>}
          <div className="row">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          </div>
          <div className="row">
            <label>Trip type<select name="tripType" value={interest.tripType} onChange={(event) => onTripType(event.target.value)}><option value="">Choose a trip type</option>{tripTypes.map(type => <option key={type}>{type}</option>)}</select></label>
            <label>Ideal dates (optional)<input name="travelDates" placeholder="e.g. Summer 2027" /></label>
          </div>
          <label>Anything else? (optional)<textarea name="details" rows="3" placeholder="Travelers, destinations, budget or must-haves" /></label>
          <button className="btn accent" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Request my free quote"}</button>
          <p className="formFeedback" role="status">{status === "success" ? "Your request was sent to Amy. Thank you!" : status === "error" ? <>We couldn’t send your request. Please try again or <a href="mailto:amy@endlessdreamtravel.com">email Amy</a>.</> : ""}</p>
        </form>
      </div>
    </section>
  );
}
