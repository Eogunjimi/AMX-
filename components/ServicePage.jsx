import { JsonLd } from "@/components/JsonLd";
import { PreventDefaultForm } from "@/components/PreventDefaultForm";
import { ServiceChrome } from "@/components/ServiceChrome";
import { localBusinessProvider, site } from "@/lib/site";

export function serviceMetadata(service) {
  return {
    title: service.title,
    description: service.description,
    keywords: service.keywords,
    robots: "index, follow, max-image-preview:large",
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_NG",
      title: service.title,
      description: service.description,
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
    },
  };
}

export function ServicePage({ service }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.serviceName,
    description: service.description,
    serviceType: service.serviceType,
    areaServed: [
      { "@type": "City", name: "Lagos" },
      { "@type": "Country", name: "Nigeria" },
    ],
    provider: localBusinessProvider,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      areaServed: "Lagos, Nigeria",
    },
  };

  return (
    <ServiceChrome>
      <JsonLd data={jsonLd} />
      <main>
        <section className="sp-hero" style={{ "--hero": `url('${service.heroImage}')` }}>
          <div className="sp-hero-shade" />
          <div className="sp-hero-copy">
            <span className="eyebrow">{site.name} · LAGOS</span>
            <h1>{service.h1}</h1>
            <p>{service.intro}</p>
            <div className="sp-hero-actions">
              <a className="pill" href="#service-form">Get A Free Assessment</a>
              <a className="sp-call" href={site.phoneHref}>Call {site.phone}</a>
            </div>
            <div className="sp-hero-bottom">
              <div className="hero-badges-dark" data-reveal="">
                <div className="badge-dark">
                  <span className="ico"><svg className="gmark" aria-hidden="true" focusable="false"><use href="#ico-google" /></svg></span>
                  <span><b>4.9 <span className="stars">★★★★★</span></b><br />Based on 118 Reviews</span>
                </div>
                <div className="badge-dark">
                  <span className="ico fb">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <circle cx="12" cy="12" r="12" fill="#1877F2" />
                      <path fill="#fff" d="M16.671 15.469 17.203 12h-3.328V9.75c0-.949.465-1.874 1.956-1.874h1.513V4.922s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669V12H7.078v3.469h3.047V24a12.1 12.1 0 0 0 3.75 0v-8.531h2.796z" />
                    </svg>
                  </span>
                  <span><b>5.0 <span className="stars">★★★★★</span></b><br />Facebook Reviews</span>
                </div>
              </div>
              <div className="sp-count"><strong>50+</strong><span>SUCCESSFUL INSTALLATIONS</span></div>
            </div>
          </div>
        </section>

        <div className="sp-trust">
          <div><b>Free Assessment</b><span>NO-PRESSURE ADVICE</span></div>
          <div><b>Certified Installers</b><span>TRAINED LOCAL CREWS</span></div>
          <div><b>Genuine Equipment</b><span>VALID WARRANTIES</span></div>
          <div><b>After-Sales Support</b><span>WE STAY REACHABLE</span></div>
        </div>

        <div className="sp-layout">
          <div className="sp-content">
            <section className="sp-intro">
              <div className="sp-intro-title">
                <span className="eyebrow">WHY IT MATTERS</span>
                <h2>{service.whyTitle}</h2>
              </div>
              <img src={service.heroImage} alt={service.heroAlt} loading="lazy" />
              <div className="sp-intro-copy">
                {service.whyBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <a className="ghost" href="#service-form">GET YOUR FREE ASSESSMENT →</a>
              </div>
            </section>

            <section className="sp-included">
              <div className="sp-heading">
                <span className="eyebrow">COMPLETE SERVICE</span>
                <h2>{service.includedTitle}</h2>
              </div>
              <div className="sp-cards">
                {service.included.map(([letter, title, body]) => (
                  <article key={title}>
                    <span>{letter}</span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="sp-process-home">
              <div className="sp-heading">
                <span className="eyebrow">HOW WE WORK</span>
                <h2>{service.processTitle}</h2>
              </div>
              <div className="proc">
                {service.process.map(([title, body], index) => (
                  <div className="proc-step" data-reveal="" key={title}>
                    <span className="sq">{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="quote-sec on-dark sp-contact" id="contact">
              <div>
                <span className="eyebrow">START YOUR PROJECT</span>
                <h2>Get a system sized <em>right the first time</em></h2>
                <p>Stop guessing about inverter size, battery runtime and solar capacity. Tell us what you need to power and get a clear recommendation based on your property, usage and budget.</p>
                <a href={site.phoneHref}>CALL {site.phone}</a>
              </div>
              <div className="form-card">
                <form id="quoteForm" noValidate>
                  <h3>Request a free quote</h3>
                  <div className="f-grid">
                    <div className="f-field"><label htmlFor="qName">FULL NAME *</label><input id="qName" name="name" type="text" required autoComplete="name" /><span className="err">REQUIRED</span></div>
                    <div className="f-field"><label htmlFor="qPhone">PHONE *</label><input id="qPhone" name="phone" type="tel" required autoComplete="tel" /><span className="err">REQUIRED</span></div>
                    <div className="f-field"><label htmlFor="qEmail">EMAIL *</label><input id="qEmail" name="email" type="email" required autoComplete="email" /><span className="err">VALID EMAIL REQUIRED</span></div>
                    <div className="f-field"><label htmlFor="qCity">LOCATION</label><select id="qCity" name="city"><optgroup label="Lagos"><option>Lagos</option><option>Festac &amp; Amuwo</option><option>Lekki Phase 1</option><option>Ajah</option><option>Ikeja GRA</option><option>Sangotedo</option><option>Lekki Phase 2</option><option>Ikoyi</option><option>Victoria Island</option><option>Magodo</option><option>Yaba</option><option>Gbagada</option></optgroup><option>Abuja</option><option>Port Harcourt</option><option>Ibadan</option><option>Other</option></select><span className="err" /></div>
                    <div className="f-field full"><label htmlFor="qInterest">I&apos;M INTERESTED IN</label><select id="qInterest" name="interest"><option>{service.serviceName}</option><option>Residential Solar and Inverter Installation</option><option>Commercial Solar and Inverter Installation</option><option>Industrial Solar and Inverter Installation</option><option>Repairs and Troubleshooting</option><option>Custom System Design</option><option>Maintenance</option><option>Energy Consultation</option></select><span className="err" /></div>
                    <div className="f-field full"><label htmlFor="qMsg">ANYTHING ELSE?</label><textarea id="qMsg" name="message" rows="3" /><span className="err" /></div>
                  </div>
                  <button className="pill magnet" type="submit">Request My Quote</button>
                </form>
                <div className="form-success" id="formSuccess">
                  <div className="ok">✓</div>
                  <h4>Request received.</h4>
                  <p>Our team will call you within 24 hours with your free recommendation.</p>
                </div>
              </div>
            </section>

            <section className="faq on-dark sp-faq">
              <div className="sp-heading">
                <span className="eyebrow">QUESTIONS, ANSWERED</span>
                <h2>{service.faqTitle}</h2>
              </div>
              {service.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span>+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </section>
          </div>

          <aside className="sp-sidebar" id="service-form">
            <div className="sp-form">
              <span>FREE ENERGY ASSESSMENT</span>
              <h2>Get a solution built for you</h2>
              <p>Share a few details and our team will contact you.</p>
              <PreventDefaultForm>
                <input required placeholder="Full name" />
                <input required type="tel" placeholder="Phone number" />
                <select><option>{service.serviceName}</option></select>
                <textarea rows="3" placeholder="What do you need help with?" />
                <button className="pill" type="submit">Get My Free Quote</button>
              </PreventDefaultForm>
              <small>NO PRESSURE. CLEAR ADVICE. PRACTICAL OPTIONS.</small>
            </div>
          </aside>
        </div>
      </main>
    </ServiceChrome>
  );
}
