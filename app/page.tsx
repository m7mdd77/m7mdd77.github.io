import { CopyEmailButton } from "./components/CopyEmailButton";
import { HeroTelemetry } from "./components/HeroTelemetry";
import { SignalBackground } from "./components/SignalBackground";
import { WorkShowcase } from "./components/WorkShowcase";
import { CONTACT, NAV_LINKS, SKILLS } from "./data/portfolio";

export default function Home() {
  return (
    <main id="top" className="site-shell">
      <SignalBackground />

      <a className="skip" href="#work">
        Skip to selected work
      </a>

      <header className="site-header">
        <div className="wrap header-bar">
          <a className="brand" href="#top" aria-label="Mohammed Saleh, home">
            <span className="brand-mark" aria-hidden="true">MS</span>
            <span className="brand-text">Mohammed Saleh</span>
          </a>

          <nav aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">Bahrain Polytechnic · Cybersecurity</p>

          <h1>
            Mohammed
            <br />
            <em>Saleh.</em>
          </h1>

          <p className="lead hero-lead">
            Cybersecurity student at Bahrain Polytechnic. I build web products, automation, and AI tools.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              <span>Explore my work</span>
              <span className="btn-icon" aria-hidden="true">↓</span>
            </a>
            <CopyEmailButton email={CONTACT.email} variant="hero" />
            <a
              className="btn btn-link"
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className="proof-strip" aria-label="Highlights">
            <div>
              <dt>Recognition</dt>
              <dd>UT Austin InfoSec Hall of Fame</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>B.S. Cybersecurity · Class of 2029</dd>
            </div>
          </dl>
        </div>

        <HeroTelemetry />
      </section>

      <section className="wrap section" id="work">
        <WorkShowcase />
      </section>

      <section className="wrap section" id="about">
        <div className="about-head">
          <p className="eyebrow">02 / About</p>
          <h2>Background.</h2>
        </div>

        <div className="about-cards">
          <div className="edu-card">
            <p className="edu-label">Education</p>
            <h3>Bahrain Polytechnic</h3>
            <p className="edu-meta">B.S. in Cybersecurity · Expected June 2029</p>
            <p className="edu-langs">Arabic (Native) · English (B1)</p>
          </div>

          <div className="edu-card">
            <p className="edu-label edu-label-warm">Recognition</p>
            <h3>UT Austin InfoSec</h3>
            <p className="edu-meta">Hall of Fame · Responsible Disclosure</p>
            <p className="edu-langs">Web application security misconfiguration</p>
          </div>

          <div className="edu-card">
            <p className="edu-label">Tools</p>
            <ul className="skill-list skill-list-compact" aria-label="Tools and skills">
              {SKILLS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="wrap footer-grid">
          <div>
            <p className="eyebrow">03 / Contact</p>
            <h2>Get in touch.</h2>
          </div>

          <div className="footer-actions">
            <CopyEmailButton email={CONTACT.email} variant="footer" />

            <div className="footer-links">
              <a
                className="contact-pill"
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                className="contact-pill"
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-pill contact-pill-top" href="#top">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
