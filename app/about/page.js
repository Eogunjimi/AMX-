import { FullPage } from "@/components/FullPage";
import { site } from "@/lib/site";

export const metadata = {
  title: `ABOUT — ${site.name} | ${site.coreMessage}`,
  description: `Meet founder ${site.owner} and the ${site.name} team at ${site.address}. ${site.coreMessage}.`,
};

export default function AboutPage() {
  return (
    <FullPage>
      <main>

  <section className="page-hero">
    <span className="crumb">( HOME <i>/</i> ABOUT )</span>
    <h1>About<span className="dot">.</span></h1>
    <p className="intro">{site.coreMessage}. Led by founder {site.owner} in Festac Town, Lagos, {site.name} engineers, installs and supports custom solar, inverter and lithium battery systems built to perform.</p>
    <div className="ph-row">
      <span>FESTAC TOWN — <b>LAGOS</b></span>
      <span>FOUNDER: <b>AKANDE MUTIU</b></span>
      <span><b>24/7</b> GUARANTEED ENERGY</span>
      <a className="ghost" href="/contact#quote">Book A Free Assessment</a>
    </div>
  </section>

  <p className="statement" data-reveal="">ENSURING EVERY HOME AND BUSINESS RUNS ON <em>RELIABLE, GUARANTEED ENERGY.</em></p>

  <section className="story">
    <div className="col" data-reveal="">
      <h4>( Mission )</h4>
      <p>{site.name} was founded by {site.owner} with one clear commitment: ensuring every home and business runs on reliable, guaranteed energy — free from noisy generators, rising fuel bills and unpredictable grid outages.</p>
    </div>
    <div className="col" data-reveal="">
      <h4>( Crew )</h4>
      <p>Based at {site.address}, our engineers, electricians and certified installers handle every project in-house — from the initial appliance load audit to neat cabling, protection and commissioning.</p>
    </div>
    <div className="col" data-reveal="">
      <h4>( Promise )</h4>
      <p>Transparent quotes, honest sizing, Tier-1 panels, smart hybrid inverters and LiFePO4 batteries backed by solid warranties. When {site.name} designs and installs your power system, we stand behind every watt.</p>
    </div>
  </section>

  <section className="about-teaser" style={{paddingTop: "0"}}>
    <figure className="left" data-reveal="">
      <div className="house-clip"><img src="/img/team.jpg" alt={`${site.owner} and the ${site.name} team`} /></div>
      <figcaption>THE CREW — {site.addressUpper}</figcaption>
    </figure>
    <div className="right">
      <span className="eyebrow" data-reveal="">LEADERSHIP &amp; CRAFT</span>
      <h2 data-reveal="">Led from the front by <em>{site.owner}.</em></h2>
      <p data-reveal="">Every {site.name} system is sized from a real appliance audit, engineered to match your load and backup hours, and signed off under {site.owner}&apos;s technical oversight. We grow by referral — most new projects come from satisfied homeowners and businesses introducing neighbours and colleagues.</p>
      <ul className="checks" data-reveal="">
        <li>FOUNDER-LED QUALITY CONTROL</li>
        <li>TRAINED &amp; CERTIFIED CREWS</li>
        <li>TIER-1 MATERIALS ONLY</li>
        <li>REFERRAL-DRIVEN GROWTH</li>
      </ul>
      <a className="ghost magnet" href="/projects" data-reveal="">See The Work →</a>
    </div>
  </section>

  <div className="marquee dark" aria-hidden="true">
    <div className="marquee-track">
      <span>HONESTY FIRST</span><span>ENGINEERED PROPERLY</span><span>LASTING CARE</span><span>GUARANTEED ENERGY</span>
      <span>HONESTY FIRST</span><span>ENGINEERED PROPERLY</span><span>LASTING CARE</span><span>GUARANTEED ENERGY</span>
    </div>
  </div>

  <div className="sec-head">
    <h2 data-reveal="">What {site.name} <em>stands for</em></h2>
    <p className="note" data-reveal="">FOUR PROMISES ON<br />EVERY INSTALLATION</p>
  </div>
  <section className="values">
    <div className="value" data-reveal=""><span className="glyph">A</span><h3>Accountable honesty</h3><p>Fixed quotes, honest load models and no surprise line-items. Ever.</p></div>
    <div className="value" data-reveal=""><span className="glyph">M</span><h3>Measured engineering</h3><p>Every array and battery bank sized to the kWh against your real load profile.</p></div>
    <div className="value" data-reveal=""><span className="glyph">X</span><h3>Zero-excuse support</h3><p>Valid warranties, clean workmanship and responsive after-sales care whenever you call.</p></div>
    <div className="value" data-reveal="">
      <span className="glyph"><svg width="56" height="56" viewBox="0 0 56 56" fill="none" strokeWidth="2"><path d="M8 26L28 8l20 18M14 24v24h28V24M24 48V34h8v14" /></svg></span>
      <h3>Reliable, guaranteed energy</h3><p>{site.coreMessage} — treated with the same care as our own.</p>
    </div>
  </section>

  <div className="sec-head">
    <h2 data-reveal="">How it goes</h2>
    <p className="note" data-reveal="">ASSESSMENT TO<br />SWITCH-ON</p>
  </div>
  <section className="proc">
    <div className="proc-step" data-reveal=""><span className="sq">1</span><h3>Assess</h3><p>Appliance &amp; site audit</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">2</span><h3>Design</h3><p>Sized to your load</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">3</span><h3>Approve</h3><p>Clear fixed quote</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">4</span><h3>Install</h3><p>Neat, tidy &amp; tested</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">5</span><h3>Activate</h3><p>Switch-on &amp; handover</p></div>
    <div className="proc-step" data-reveal=""><span className="sq">6</span><h3>Support</h3><p>Long-term care</p></div>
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
    <h2 data-reveal="">Come talk<br />with our team.</h2>
    <a className="pill magnet" href="/contact#quote" data-reveal="">Book A Survey</a>
    <p className="fine" data-reveal="">{site.addressUpper} — {site.phone}</p>
  </section>

</main>
    </FullPage>
  );
}
