import { FullPage } from "@/components/FullPage";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata = {
  title: `PROJECTS — ${site.name} | Recent solar installations built to last`,
  description: `A slice of the ${site.name} portfolio: hybrid residences, ground-mount farmhouses and commercial arrays across Nigeria. ${site.coreMessage}.`,
};

export default function ProjectsPage() {
  return (
    <FullPage>
      <main>
        <section className="page-hero">
          <span className="crumb">( HOME <i>/</i> PROJECTS )</span>
          <h1>Projects<span className="dot">.</span></h1>
          <p className="intro">
            Real systems, still monitored by us today. Every project below was
            designed around the client&apos;s actual load and installed by our
            own crew.
          </p>
          <div className="ph-row">
            <span>2019 — 2026</span>
            <span><b>48</b> PROJECTS THIS YEAR</span>
            <span><b>6</b> CITIES</span>
          </div>
        </section>

        <section className="proj-grid">
          {projects.map((project) => (
            <article className="proj-card" key={project.slug} data-reveal="">
              <div className="img">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="proj-tag">{project.category}</span>
              </div>
              <div className="body">
                <div className="meta">
                  <span>{project.location}</span>
                  <i>{project.year}</i>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="proj-stat">
                  <b>{project.stat.value}</b>
                  <span>{project.stat.label}</span>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="numbers">
          <h2 data-reveal="">The numbers <em>don&apos;t lie.</em></h2>
          <div className="stat-grid">
            <div className="stat" data-reveal=""><b><span data-count="4800">0</span></b><span>SYSTEMS INSTALLED</span></div>
            <div className="stat" data-reveal=""><b><span data-count="12.4" data-dec="1">0</span><i> GWh</i></b><span>GENERATED EVERY YEAR</span></div>
            <div className="stat" data-reveal=""><b><span data-count="96">0</span><i>%</i></b><span>AVERAGE BILL REDUCTION</span></div>
            <div className="stat" data-reveal=""><b><span data-count="10">0</span><i> YR</i></b><span>WORKMANSHIP WARRANTY</span></div>
          </div>
        </section>

        <section className="cta">
          <h2 data-reveal="">Your roof<br />could be next.</h2>
          <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Survey</a>
          <p className="fine" data-reveal="">SURVEYS ARE FREE — INSTALL SLOTS THIS MONTH: 7 — RESPONSE WITHIN 24H</p>
        </section>
      </main>
    </FullPage>
  );
}
