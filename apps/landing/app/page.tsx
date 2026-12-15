import { keywords, profile as p } from "@/content/profile";
import { skillAreas } from "@/content/skills";
import "./sections.css";
import About from "./about";
import Career from "./career";
import Skills from "./skills";
import Contact from "./contact";
import Shell from "./shell";
import PortfolioSections from "./portfolio-sections";
import Keywords from "./keywords";

export default function Snapshot() {
  const [before, after] = p.headline.split("200K+");
  return (
    <Shell>
      <main id="sections">
        <section id="home" aria-label="Snapshot">
          <div className="wrap snapshot">
            <div className="intro">
              <div className="status">{p.status}</div>
              <h1>
                {before}
                <em>200K+</em>
                {after}
              </h1>
              <p className="sub">{p.subline}</p>
              <div className="actions">
                <a className="btn primary" href="#about">
                  Go deeper →
                </a>
                <button className="btn interactive" data-action="ask">
                  {p.ask}
                </button>
                <button className="compare interactive" data-action="compare">
                  Compare me to a job description ↗
                </button>
              </div>
            </div>
            <Keywords keywords={keywords} />
          </div>
        </section>
        <About />
        <Career />
        <PortfolioSections />
        <Skills skillAreas={skillAreas} />
        <Contact />
      </main>
    </Shell>
  );
}
