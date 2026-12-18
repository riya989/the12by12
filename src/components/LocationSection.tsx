import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Compass, ExternalLink, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { brandConfig, buildDirectionsUrl } from "../config/brand";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function LocationSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const directionsUrl = buildDirectionsUrl();

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) {
      return;
    }

    const map = L.map(container, {
      center: [brandConfig.latitude, brandConfig.longitude],
      zoom: 16,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const customPin = L.divIcon({
      className: "the-1212-map-pin",
      html: `
        <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
          <div style="background:#0E0D0B;border:2px solid #D4E426;color:#F7F3E9;padding:4px 10px;border-radius:10px;font-family:'Bricolage Grotesque',sans-serif;font-weight:700;font-size:12px;white-space:nowrap;box-shadow:0 8px 20px rgba(0,0,0,0.6);">
            THE 12/12
          </div>
          <div style="width:12px;height:12px;border-radius:9999px;background:#D4E426;border:2px solid #0E0D0B;margin-top:4px;box-shadow:0 0 0 4px rgba(212,228,38,0.28);"></div>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    const marker = L.marker([brandConfig.latitude, brandConfig.longitude], {
      icon: customPin,
    }).addTo(map);

    marker.bindPopup(
      `<div style="font-family:'Plus Jakarta Sans',sans-serif;padding:2px 4px;">
        <strong style="color:#D4E426;font-size:13px;">THE 12/12</strong><br/>
        <span style="color:#D6CFC3;font-size:12px;">Waffle's &amp; Chocolate Bowl</span>
      </div>`
    );

    return () => {
      map.remove();
    };
  }, []);

  return (
    <section
      id="location"
      ref={ref}
      className={`scroll-mt-20 py-16 sm:py-24 border-t border-[#F7F3E9]/8 reveal-on-scroll ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F3E9]"
            style={{ textWrap: "balance" }}
          >
            Find Your Sweet Spot
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#D6CFC3]">
            Visit THE 12/12 and enjoy your favourite waffles and chocolate bowls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive Dark Leaflet OpenStreetMap */}
          <div className="lg:col-span-8">
            <div className="dark-leaflet-container relative h-[340px] sm:h-[400px] lg:h-[420px] w-full overflow-hidden rounded-3xl border border-[#C9A24D]/25 bg-[#171512]">
              <div
                ref={mapContainerRef}
                data-testid="leaflet-map"
                aria-label="Interactive OpenStreetMap showing THE 12/12 location"
                className="h-full w-full z-10"
              />
            </div>
          </div>

          {/* Location Info Card */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-[#F7F3E9]/10 bg-[#171512] p-6 sm:p-8 gap-6">
            <div className="space-y-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4E426]/30 bg-[#1E1B16] text-[#D4E426]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#F7F3E9]">
                  {brandConfig.name}
                </h3>
                <p className="mt-1 text-sm text-[#D6CFC3]">{brandConfig.subtitle}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#F7F3E9]/10">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#9C9486]">
                    Coordinates
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F7F3E9] tabular-nums">
                    {brandConfig.dmsCoordinates}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#9C9486] tabular-nums">
                    {brandConfig.latitude}, {brandConfig.longitude}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#9C9486]">
                    Food Category
                  </span>
                  <span className="mt-1 block text-sm text-[#D6CFC3]">
                    {brandConfig.foodCategory}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4E426] px-5 py-3 text-sm font-bold text-[#0E0D0B] whitespace-nowrap transition-all duration-150 hover:bg-[#E3F145] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3F145]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
