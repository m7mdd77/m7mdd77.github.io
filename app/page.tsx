const Arrow = () => <span aria-hidden="true">↗</span>;

const proofPoints = [
  { value: "05", label: "public automation repos" },
  { value: "354", label: "verified stock LP pools" },
  { value: "1,140", label: "security artifacts indexed" },
  { value: "01", label: "verified mainnet contract" },
];

const projects = [
  {
    number: "01",
    type: "Product / Bahrain",
    title: "A marketplace built around local sellers.",
    description:
      "A bilingual, multi-vendor marketplace for Bahrain’s productive families—covering discovery, multi-store checkout, fulfilment, driver operations, and administration.",
    result: "Live product",
    stack: ["Next.js", "Supabase", "RLS", "Bilingual UX"],
    href: "https://afya-market.vercel.app/",
    link: "Visit the live build",
    accent: "orange",
  },
  {
    number: "02",
    type: "Protocol / Monad",
    title: "Escrow for deals that start in DMs.",
    description:
      "Daman lets a buyer lock payment, inspect the item in person, and release funds at handoff. No admin custody, no database, and a fully matched mainnet contract.",
    result: "Live on mainnet",
    stack: ["Solidity", "Viem", "React", "Hardhat"],
    href: "https://daman-nine.vercel.app/",
    link: "Open Daman",
    accent: "blue",
  },
  {
    number: "03",
    type: "Automation / Markets",
    title: "Liquidity systems that expose their safeguards.",
    description:
      "A family of concentrated-liquidity tools across Base, Monad, and Robinhood Chain—with explicit gas reserves, simulation gates, price-impact limits, and operational alerts.",
    result: "5 public repositories",
    stack: ["Python", "Uniswap V3/V4", "Aerodrome", "PancakeSwap"],
    href: "https://github.com/m7mdd77?tab=repositories&q=bot",
    link: "See the automation work",
    accent: "acid",
  },
  {
    number: "04",
    type: "Research / Security",
    title: "Public findings turned into testable hypotheses.",
    description:
      "A reproducible, source-linked corpus built to help investigate smart-contract, API, and mobile risks without borrowing conclusions from someone else’s report.",
    result: "1,140 indexed artifacts",
    stack: ["Evidence retrieval", "Smart contracts", "Web/API", "Mobile"],
    href: "https://github.com/m7mdd77",
    link: "View my GitHub",
    accent: "violet",
  },
];

const principles = [
  ["01", "Ship the proof", "A working path reveals more than a perfect deck. I build the smallest real version, then make it earn confidence."],
  ["02", "Name the failure", "Risk becomes manageable when it is visible. I document limits, unsafe states, and the assumptions holding a system together."],
  ["03", "Keep control human", "Automation should reduce repetition—not hide decisions, credentials, transaction boundaries, or the reason something failed."],
];

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#work">Skip to selected work</a>

      <header className="site-header shell">
        <a className="wordmark" href="#top" aria-label="Mohammed, home">
          M<span>:</span>77
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#signal">Latest</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-link" href="https://github.com/m7mdd77" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="status-line"><i aria-hidden="true" /> Bahrain · Building now</div>
          <h1>I build the<br /><em>useful part.</em><br />Then test the rest.</h1>
          <p>
            I’m Mohammed—a security researcher and AI builder working across
            products, smart contracts, and real-world automation.
          </p>
        </div>

        <aside className="hero-console" aria-label="Current areas of work">
          <div className="console-head"><span>BUILD LOG / 2026</span><span>UTC+3</span></div>
          <div className="console-orbit" aria-hidden="true"><span>M</span></div>
          <div className="console-list">
            <div><span>01</span><p>Security research</p><b>ACTIVE</b></div>
            <div><span>02</span><p>AI-assisted products</p><b>ACTIVE</b></div>
            <div><span>03</span><p>On-chain automation</p><b>ACTIVE</b></div>
          </div>
        </aside>
      </section>

      <section className="proof-strip" aria-label="Portfolio evidence">
        <div className="shell proof-grid">
          {proofPoints.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-intro">
          <p className="section-kicker">Selected work</p>
          <h2>Built, tested,<br />and explainable.</h2>
          <p>The strongest work here has a live product, public source, verifiable deployment, or reproducible evidence behind it.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.accent}`} key={project.number}>
              <div className="project-top">
                <span>{project.number}</span>
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-result"><i aria-hidden="true" />{project.result}</div>
              <div className="tags">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.link} (opens in a new tab)`}>
                {project.link} <Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="latest" id="signal">
        <div className="shell latest-grid">
          <div className="latest-label">
            <p className="section-kicker">Latest signal</p>
            <div className="pulse-mark" aria-hidden="true"><span /></div>
            <p>August 2026<br />Open-source contribution</p>
          </div>
          <div className="latest-copy">
            <span className="signal-chip">SIGNED · PUBLIC · REPRODUCIBLE</span>
            <h2>A JavaScript reference client for Technocore’s signed lane.</h2>
            <p>
              I built a dependency-free implementation of the pieces that are
              easy to get subtly wrong: Ed25519 identities, canonical payloads,
              Unicode handling, signatures, and long-poll reads. The contribution
              includes an immutable Git revision, a DID-signed proof, and public
              upstream issue and review work.
            </p>
            <div className="latest-proof">
              <span><b>01</b> signed contribution proof</span>
              <span><b>03</b> upstream issue / PR touchpoints</span>
              <span><b>00</b> runtime dependencies</span>
            </div>
            <a href="https://github.com/m7mdd77/flop-technocore-agent" target="_blank" rel="noreferrer">
              Inspect the repository <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="method shell" id="about">
        <div className="section-intro compact">
          <p className="section-kicker">Operating principles</p>
          <h2>How I work<br />when it matters.</h2>
        </div>
        <div className="principles">
          {principles.map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-band">
        <div className="shell about-grid">
          <div className="identity-card" aria-hidden="true">
            <span>M</span><small>26.07° N<br />50.55° E</small>
          </div>
          <div className="about-copy">
            <p className="section-kicker">About Mohammed</p>
            <h2>Builder’s speed.<br />Researcher’s doubt.</h2>
            <p>
              I learn by shipping, but I don’t confuse speed with certainty.
              My work moves between product development and security research:
              designing the user journey, tracing the failure path, and making
              both understandable.
            </p>
            <p>
              AI is part of how I work—not a substitute for judgment. I use it
              to explore faster, automate repetition, and spend more time on the
              decisions that still need a human.
            </p>
            <div className="stack-row">
              <span>TypeScript</span><span>Python</span><span>Solidity</span>
              <span>Next.js</span><span>Supabase</span><span>AI workflows</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="shell contact-inner">
          <p className="section-kicker">Open channel</p>
          <h2>Bring me the<br /><em>difficult part.</em></h2>
          <p>If it needs building, testing, or both—we’ll have something to talk about.</p>
          <a href="https://github.com/m7mdd77" target="_blank" rel="noreferrer">
            Start on GitHub <Arrow />
          </a>
        </div>
      </section>

      <footer className="site-footer shell">
        <p>© {new Date().getFullYear()} Mohammed · Bahrain</p>
        <p>Evidence over theatre.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
