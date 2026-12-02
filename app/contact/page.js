import { StudioFooter, StudioHeader } from "../components/studio/StudioChrome";
import "../studio.css";
import "./contact.css";

export const metadata = {
  title: "Contact · Baseec Tech",
  description: "Contact Baseec Tech by email or reach the team on WhatsApp.",
};

const email = "baseecbase@gmail.com";

const whatsappContacts = [
  { name: "Ahmad Rifa’i", phone: "6287777555336" },
  { name: "Khusnul Hisyam", phone: "628558711886" },
  { name: "Sultan Atha Naufal", phone: "6283815743382" },
];

export default function ContactPage() {
  return (
    <div className="bs">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <StudioHeader activeSection="contact" />

      <main className="wrap contact-main" id="main" tabIndex={-1}>
        <div className="contact-intro">
          <h1>Contact</h1>
          <p className="section-lede">Have a project in mind? Tell us what you’re working on.</p>
          <a className="button primary" href={`mailto:${email}`}>
            Email Baseec <span aria-hidden="true">↗</span>
          </a>
          <p className="contact-address" translate="no">{email}</p>
        </div>

        <section className="contact-channels" aria-labelledby="whatsapp-title">
          <h2 id="whatsapp-title" translate="no">WhatsApp</h2>
          <ul role="list">
            {whatsappContacts.map(({ name, phone }) => (
              <li key={phone}>
                <a
                  className="contact-person"
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-name" translate="no">{name}</span>
                  <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  <span className="contact-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <StudioFooter homeHref="/" />
    </div>
  );
}
