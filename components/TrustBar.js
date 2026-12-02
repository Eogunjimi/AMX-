const brands = [
  { name: "Felicity Solar", src: "/img/brands/felicity.png", width: 600, height: 180 },
  { name: "SRNE Solar", src: "/img/brands/srne.png", width: 266, height: 88 },
  { name: "Vanyo", src: "/img/brands/vanyo.png", width: 272, height: 163 },
  { name: "SMS Energy", src: "/img/brands/sms.png", width: 230, height: 44 },
  { name: "Itel", src: "/img/brands/itel.png", width: 478, height: 260 },
];

function BrandSet({ duplicate = false }) {
  return (
    <div className="trust-group" aria-hidden={duplicate || undefined}>
      {brands.map((brand) => (
        <div className="t-logo t-logo--brand" key={brand.name}>
          <div className="t-brand">
            <img
              src={brand.src}
              alt={duplicate ? "" : `${brand.name} logo`}
              width={brand.width}
              height={brand.height}
              decoding="async"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Trusted certifications & brand partners">
      <div className="trust-head">
        <span className="eyebrow" style={{ margin: "0" }}>CERTIFIED &amp; ACCREDITED</span>
        <span className="trust-line" aria-hidden="true" />
        <span className="trust-note">BUILT TO SPEC · BACKED BY THE BEST</span>
      </div>
      <div className="trust-grid">
        <BrandSet />
        <BrandSet duplicate />
      </div>
    </section>
  );
}