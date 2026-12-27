import { clinic as c } from "./clinic";
import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <>
      <header>
        <strong>{c.name}</strong>
        <nav>
          <a className="btn line" href={`tel:${c.tel}`}>Call now</a>
          <a className="btn" href="#book">Book</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <h1>Gentle dental care for your whole family in {c.city}</h1>
          <p>New patients welcome. Request a visit in under a minute.</p>
          <a className="btn" href="#book">Book appointment</a>
        </section>
        <section>
          <h2>Services</h2>
          <dl>{c.services.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </section>
        <section className="split">
          <div>
            <h2>Meet {c.doctor}</h2>
            <p>Sample bio. Add the dentist’s training, years in practice and approach to nervous patients.</p>
          </div>
          <div className="photo">Doctor or team photo</div>
        </section>
        <section>
          <h2>Before and after</h2>
          <div className="pair"><div className="photo">Before photo</div><div className="photo">After photo</div></div>
        </section>
        <section>
          <h2>Patient reviews</h2>
          <p className="note">Sample layout. The clinic’s real Google rating and reviews go here.</p>
        </section>
        <section id="book" className="split">
          <div>
            <h2>Book a visit</h2>
            <p><a href={`tel:${c.tel}`}>{c.phone}</a><br />{c.address}</p>
            {c.hours.map(([d, h]) => <p className="row" key={d}><span>{d}</span><span>{h}</span></p>)}
          </div>
          <BookingForm />
        </section>
      </main>
      <footer>Demo website. {c.name} is a fictional clinic.</footer>
    </>
  );
}
