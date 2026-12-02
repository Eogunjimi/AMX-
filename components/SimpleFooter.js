import { site } from "@/lib/site";

export function SimpleFooter() {
  return (
    <footer>
      <a className="giant" href="/">AMX TECHNOLOGY</a>
      <div className="foot-grid">
        <div>
          <a className="foot-logo" href="/" aria-label={site.name}>
            <img src={site.logo} alt={site.name} width="124" height="52" loading="lazy" decoding="async" />
          </a>
          <p>{site.coreMessage}.</p>
        </div>
        <div>
          <a href="/systems">Services</a>
          <a href="/shop">Shop</a>
          <a href="/projects">Projects</a>
          <a href="/service-areas">Locations</a>
          <a href="/about">About</a>
        </div>
        <div>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={site.emailHref}>{site.email}</a>
          <span>{site.address}</span>
        </div>
      </div>
      <small>© 2026 {site.name}. ALL RIGHTS RESERVED.</small>
    </footer>
  );
}
