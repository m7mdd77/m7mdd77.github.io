const Arrow = () => <span aria-hidden="true">↗</span>;

const projects = [
  {
    index: "01",
    status: "LIVE PRODUCT",
    title: "Marketplace for productive families",
    description:
      "A bilingual marketplace built for Bahrain, connecting local sellers, customers, drivers, and operators through one shared order flow.",
    proof: "Next.js · Supabase · RLS · Multi-store checkout",
    href: "https://afya-market.vercel.app/",
    linkLabel: "Visit the live build",
    tone: "coral",
  },
  {
    index: "02",
    status: "LIVE ON MONAD",
    title: "Daman — escrow for real-world deals",
    description:
      "A non-custodial escrow flow for deals that begin in chat. The buyer locks payment, inspects the item, then releases funds at handoff.",
    proof: "Solidity · React · Viem · Verified contract",
    href: "https://daman-nine.vercel.app/",
    linkLabel: "Open Daman",
    tone: "blue",
  },
  {
    index: "03",
    status: "OPERATING SYSTEM",
    title: "Concentrated-liquidity automation",
    description:
      "A Python system for monitoring and managing cbBTC/USDC positions on Base, with explicit transaction safeguards and operational alerts.",
    proof: "Python · Base · Aerodrome · Risk controls",
    href: "https://github.com/m7mdd77",
    linkLabel: "View my GitHub",
    tone: "lime",
  },
  {
    index: "04",
    status: "SECURITY RESEARCH",
    title: "Public audit intelligence corpus",
    description:
      "A source-linked knowledge base that turns 1,140 public security artifacts into reusable testing hypotheses for smart contracts, APIs, and mobile systems.",
    proof: "1,140 artifacts · Reproducible retrieval · Evidence-first",
    href: "https://github.com/m7mdd77",
    linkLabel: "Explore the work",
    tone: "violet",
  },
];

const principles = [
  {
    number: "01",
    title: "Make the risk visible.",
    text: "I start by finding the assumptions that can lose money, leak data, or break the user journey.",
  },
  {
    number: "02",
    title: "Build the smallest real proof.",
    text: "Working software beats a polished idea. I ship a testable path, then strengthen it with evidence.",
  },
  {
    number: "03",
    title: "Keep humans in control.",
    text: "Automation should reduce noise without hiding decisions, safeguards, or failure states.",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#work">Skip to selected work</a>

      <header className="site-header shell">
        <a className="wordmark" href="#top" aria-label="Mohammed, home">
          M<span>/</span>77
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="availability"><i aria-hidden="true" /> Bahrain · UTC+3</div>
      </header>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span>Security researcher</span><span>AI builder</span><span>Web3 systems</span></div>
        <h1>I build systems.<br />Then I try to <em>break them.</em></h1>
        <div className="hero-bottom">
          <p>
            I&apos;m Mohammed, a Bahrain-based builder working across security,
            AI, and on-chain automation. I turn rough ideas into working,
            testable products—with the failure modes out in the open.
          </p>
          <a className="round-link" href="#work" aria-label="See selected work">
            <span>See the work</span><b aria-hidden="true">↓</b>
          </a>
        </div>
        <div className="signal-line" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
      </section>

      <section className="statement">
        <div className="shell statement-grid">
          <p className="section-kicker">What I do</p>
          <p className="large-copy">
            From marketplace infrastructure to smart contracts and liquidity
            bots, I work where <strong>product thinking</strong> meets
            <strong> adversarial thinking.</strong>
          </p>
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Selected evidence</p>
            <h2>Things I&apos;ve built.</h2>
          </div>
          <p>Real products, operating systems, and research—not concept art.</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card ${project.tone}`} key={project.index}>
              <div className="project-index">{project.index}</div>
              <div className="project-content">
                <div className="project-status"><i aria-hidden="true" />{project.status}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-proof">{project.proof}</div>
              </div>
              <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.linkLabel} (opens in a new tab)`}>
                <span>{project.linkLabel}</span><Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="method" id="about">
        <div className="shell">
          <div className="section-heading light">
            <div>
              <p className="section-kicker">How I work</p>
              <h2>Curious. Practical.<br />Slightly suspicious.</h2>
            </div>
            <p>Good systems are useful on a normal day and understandable on a bad one.</p>
          </div>
          <div className="principles">
            {principles.map((principle) => (
              <article key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about shell">
        <div className="about-label">
          <span className="portrait-mark" aria-hidden="true">M</span>
          <p>Bahrain<br />26.07° N, 50.55° E</p>
        </div>
        <div className="about-copy">
          <p className="section-kicker">A little context</p>
          <h2>I learn by shipping.</h2>
          <p>
            My work moves between product development and security research.
            One week I&apos;m tightening a marketplace order flow; the next I&apos;m
            tracing edge cases in a smart contract or automating a repetitive
            operational job.
          </p>
          <p>
            I use AI as a serious working tool—not a substitute for judgment.
            The goal is simple: build faster, verify harder, and leave behind
            something that actually works.
          </p>
          <div className="tool-row" aria-label="Areas of practice">
            <span>TypeScript</span><span>Python</span><span>Solidity</span>
            <span>Next.js</span><span>Supabase</span><span>AI workflows</span>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="shell contact-inner">
          <p className="section-kicker">Open channel</p>
          <h2>Have a difficult idea?</h2>
          <p>Let&apos;s turn it into something we can test.</p>
          <a href="https://github.com/m7mdd77" target="_blank" rel="noreferrer">
            Find me on GitHub <Arrow />
          </a>
        </div>
      </section>

      <footer className="site-footer shell">
        <p>© {new Date().getFullYear()} Mohammed</p>
        <p>Designed around proof, not hype.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
