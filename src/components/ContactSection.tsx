import { Compass, Instagram, Phone } from "lucide-react";
import { brandConfig, buildDirectionsUrl } from "../config/brand";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function ContactSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const directionsUrl = buildDirectionsUrl();

  return (
    <section
      id="contact"
      ref={ref}
      className={`scroll-mt-20 py-16 sm:py-24 border-t border-[#F7F3E9]/8 reveal-on-scroll ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C9A24D]/25 bg-[#171512] p-8 sm:p-12 text-center shadow-2xl shadow-black/40">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24D]">
              {brandConfig.name} · {brandConfig.subtitle}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F3E9]"
              style={{ textWrap: "balance" }}
            >
              Got a Sweet Craving?
            </h2>
            <p className="text-base sm:text-lg text-[#D6CFC3]">
              Drop by and enjoy something delicious.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-[#F7F3E9]/10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#9C9486]">
                Phone
              </span>
              <a
                href={`tel:${brandConfig.phone}`}
                className="mt-1 inline-block font-display text-lg font-bold text-[#F7F3E9] hover:text-[#D4E426] transition-colors tabular-nums"
              >
                {brandConfig.displayPhone}
              </a>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#9C9486]">
                Instagram
              </span>
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-display text-lg font-bold text-[#F7F3E9] hover:text-[#D4E426] transition-colors"
              >
                {brandConfig.instagram}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <a
              href={`tel:${brandConfig.phone}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4E426] px-6 py-3 text-sm font-bold text-[#0E0D0B] whitespace-nowrap transition-all duration-150 hover:bg-[#E3F145] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3F145]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={brandConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F7F3E9]/15 bg-[#1E1B16] px-6 py-3 text-sm font-semibold text-[#F7F3E9] whitespace-nowrap transition-all duration-150 hover:border-[#C9A24D]/50 hover:bg-[#221F1A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
            >
              <Instagram className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
              <span>Follow on Instagram</span>
            </a>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F7F3E9]/15 bg-[#1E1B16] px-6 py-3 text-sm font-semibold text-[#F7F3E9] whitespace-nowrap transition-all duration-150 hover:border-[#D4E426]/50 hover:bg-[#221F1A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
            >
              <Compass className="h-4 w-4 text-[#D4E426]" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
