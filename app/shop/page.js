import { FullPage } from "@/components/FullPage";
import { orderHref, products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata = {
  title: `SHOP — ${site.name} | Solar panels, inverters, batteries & Itel Power Tank`,
  description: `Shop solar panels, hybrid inverters, lithium batteries and the Itel Power Tank from ${site.name} in Festac Town, Lagos. Genuine equipment, expert sizing and nationwide delivery across Nigeria.`,
  keywords: `buy solar panels Nigeria, solar inverter price Lagos, lithium battery Nigeria, Itel Power Tank price, solar shop Festac Lagos, ${site.name}`,
  robots: "index, follow, max-image-preview:large",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    title: `Shop Solar Panels, Inverters & Batteries | ${site.name}`,
    description: `Genuine solar panels, hybrid inverters, lithium batteries and the Itel Power Tank — supplied, sized and installed by ${site.name}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Shop Solar Panels, Inverters & Batteries | ${site.name}`,
    description: `Genuine solar panels, hybrid inverters, lithium batteries and the Itel Power Tank — supplied, sized and installed by ${site.name}.`,
  },
};

export default function ShopPage() {
  return (
    <FullPage>
      <main>
        <section className="page-hero">
          <span className="crumb">( HOME <i>/</i> SHOP )</span>
          <h1>Shop<span className="dot">.</span></h1>
          <p className="intro">
            The same Tier-1 equipment we install on our own projects — now
            available to order. Buy the unit on its own, or let us size it
            against your appliances and deliver a system that works the first
            time.
          </p>
          <div className="ph-row">
            <span><b>04</b> PRODUCT LINES</span>
            <span>GENUINE <b>TIER-1</b> EQUIPMENT</span>
            <span>NATIONWIDE <b>DELIVERY</b></span>
          </div>
        </section>

        <section className="shop-grid" aria-label="Products">
          {products.map((product) => (
            <article className="shop-card" id={product.slug} key={product.slug}>
              <div className="shop-card-img">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  width="800"
                  height="600"
                />
                <span className="prod-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </span>
              </div>
              <div className="shop-card-body">
                <h2>{product.name}</h2>
                <span className="shop-cat-sub">{product.shortLabel}</span>
                <p className="shop-summary">{product.summary}</p>
                <dl className="shop-specs">
                  {product.specs.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="shop-buy">
                  <span className="shop-price">{product.price}</span>
                  <a
                    className="pill magnet shop-order"
                    href={orderHref(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order ${product.name} on WhatsApp`}
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="shop-help on-dark">
          <div>
            <span className="eyebrow" data-reveal="">NOT SURE WHAT TO BUY?</span>
            <h2 data-reveal="">We size it <em>before</em> you spend.</h2>
            <p data-reveal="">
              Tell us the appliances you want to run and for how long. We will
              recommend the right panels, inverter and battery — no
              over-selling, no guesswork.
            </p>
          </div>
          <div className="shop-help-actions" data-reveal="">
            <a className="pill orange magnet" href="/contact#quote">Get A Free Quote</a>
            <a className="ghost on-dark magnet" href={site.phoneHref}>Call {site.phone}</a>
          </div>
        </section>

        <section className="faq on-dark" data-acc="">
          <div className="head">
            <h2 data-reveal="">Buying from<br />the shop.</h2>
          </div>
          <div className="faq-item">
            <button className="faq-q">Do you deliver outside Lagos?<span className="plus">+</span></button>
            <div className="faq-a">
              <p>
                Yes. We deliver and install nationwide, including Abuja, Port
                Harcourt and Ibadan. Delivery cost depends on your location and
                is confirmed with your quote before you pay.
              </p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-q">Can I buy the equipment without installation?<span className="plus">+</span></button>
            <div className="faq-a">
              <p>
                Yes. Every product can be supplied on its own for pickup or
                delivery. If you would rather have it installed, our certified
                crew will fit, test and commission the system for you.
              </p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-q">How do I get a price?<span className="plus">+</span></button>
            <div className="faq-a">
              <p>
                Tap <strong>Order Now</strong> on any product to chat with us on
                WhatsApp, or request a free quote. Pricing depends on capacity,
                brand and quantity, so we confirm the exact figure and
                availability before you commit.
              </p>
            </div>
          </div>
          <div className="faq-item">
            <button className="faq-q">Are these products covered by warranty?<span className="plus">+</span></button>
            <div className="faq-a">
              <p>
                Every unit carries a valid manufacturer warranty, and anything
                we install is backed by our workmanship guarantee and local
                after-sales support from the {site.name} team.
              </p>
            </div>
          </div>
        </section>

        <section className="cta">
          <h2 data-reveal="">Power up.<br />Order today.</h2>
          <a
            className="pill magnet"
            href={orderHref("solar equipment")}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal=""
          >
            Chat On WhatsApp
          </a>
          <p className="fine" data-reveal="">
            MON–SAT 08:00–18:00 WAT — {site.addressUpper} — RESPONSE WITHIN 24H
          </p>
        </section>
      </main>
    </FullPage>
  );
}
