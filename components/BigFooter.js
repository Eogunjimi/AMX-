import { site } from "@/lib/site";

export function BigFooter() {
  return (
    <footer>
      <div className="foot-glow" aria-hidden="true" />
      <div className="giant" aria-hidden="true">AMX TECHNOLOGY</div>
      <div className="foot-cols">
        <div className="foot-brand">
          <a className="foot-logo" href="/" aria-label={site.name}>
            <img src={site.logo} alt={site.name} width="134" height="56" loading="lazy" decoding="async" />
          </a>
          <p className="blurb">{site.coreMessage}.</p>
          <div className="foot-clock">LAGOS <span id="lagosTime" suppressHydrationWarning>--:--:--</span> WAT</div>
        </div>
        <div>
          <h5>Menu</h5>
          <a href="/">Home</a><a href="/systems">Services</a><a href="/shop">Shop</a><a href="/projects">Projects</a><a href="/service-areas">Locations</a><a href="/about">About</a><a href="/advice">Advice</a><a href="/blog">Blog</a><a href="/contact">Contact</a>
        </div>
        <div>
          <h5>Services</h5>
          <a href="/residential-solar-inverter-installation">Residential Solar &amp; Inverter Installation</a><a href="/commercial-solar-inverter-installation">Commercial Solar &amp; Inverter Installation</a><a href="/industrial-solar-inverter-installation">Industrial Solar &amp; Inverter Installation</a><a href="/repairs-and-troubleshooting">Repairs &amp; Troubleshooting</a><a href="/custom-system-design">Custom System Design</a><a href="/maintenance">Maintenance</a><a href="/energy-consultation">Energy Consultation</a>
        </div>
        <div>
          <h5>Social</h5>
          <a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">X</a>
        </div>
        <div>
          <h5>Contact</h5>
          <a href={site.emailHref}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href="/contact">{site.address}</a>
          <p className="foot-line">Mon&ndash;Sat, 08:00&ndash;18:00</p>
          <div className="foot-connect">
            <h5>Connect with us now</h5>
            <a className="pill orange foot-quote magnet" href="/contact#quote">Get A Free Quote</a>
          </div>
        </div>
      </div>
      <div className="foot-base">
        <div className="fb-legal">
          <span className="foot-c" aria-hidden="true">C</span>
          <div>
            <p className="foot-legal">Unauthorized reproduction or use of our original content is prohibited. AMX TECHNOLOGY, founded by Akande Mutiu in Festac Town, Amuwo Odofin, Lagos, Nigeria. All system designs, yield models and survey data remain our intellectual property.</p>
            <div className="foot-policy">
              <a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookie Policy</a><a href="#">Warranty Terms</a>
            </div>
          </div>
        </div>
        <div className="fb-right">
          <div className="foot-meta">
            <span>&copy; 2026 AMX TECHNOLOGY</span>
            <a href="#top">BACK TO TOP &uarr;</a>
          </div>
          <div className="foot-year" aria-hidden="true">2026</div>
        </div>
      </div>
    </footer>
  );
}
