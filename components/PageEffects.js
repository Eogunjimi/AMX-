import { ClientSync } from "@/components/ClientSync";
import { site } from "@/lib/site";

export function PageEffects() {
  return (
    <>
      <ClientSync />
      <div id="preloader" suppressHydrationWarning>
        <span className="pre-logo">
          <img src={site.logo} alt={site.name} width="115" height="48" />
        </span>
        <span id="preCount" suppressHydrationWarning>000</span>
      </div>
      <div id="cDot" />
      <div id="cRing" />
      <div id="progress" />
    </>
  );
}

export function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <div className="col" key={i}>
          <span className="num">{i + 1}</span>
        </div>
      ))}
    </div>
  );
}
