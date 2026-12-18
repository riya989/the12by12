import { ArrowDownRight, MapPin } from "lucide-react";
import { useState } from "react";
import { brandConfig } from "../config/brand";

interface HeroSectionProps {
  onExploreMenu: () => void;
  onFindLocation: () => void;
}

export function HeroSection({ onExploreMenu, onFindLocation }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-20 pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left column: Brand statement & primary actions */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="animate-hero-up flex items-center gap-2.5 text-xs tracking-[0.16em] text-[#C9A24D] font-semibold">
              <span
                aria-hidden="true"
                className="inline-flex h-4 w-4 items-center justify-center border border-emerald-500/80 rounded-[2px] shrink-0"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>100% VEGETARIAN DESSERTS</span>
            </div>

            <div className="animate-hero-up animate-hero-delay-1 space-y-1.5 sm:space-y-2">
              <h1
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-[#F7F3E9] leading-[1.03]"
                style={{ textWrap: "balance" }}
              >
                {brandConfig.name}
              </h1>
              <p className="font-display text-lg sm:text-2xl font-semibold text-[#D6CFC3] tracking-tight">
                {brandConfig.subtitle}
              </p>
              <p className="font-script text-xl sm:text-3xl text-[#C9A24D] pt-0.5 sm:pt-1">
                {brandConfig.tagline}
              </p>
            </div>

            <p className="animate-hero-up animate-hero-delay-2 max-w-xl text-sm sm:text-lg leading-relaxed text-[#D6CFC3]">
              Indulge in delicious waffles and rich chocolate dessert bowls, freshly prepared to
              satisfy your sweet cravings.
            </p>

            <div className="animate-hero-up animate-hero-delay-3 flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4E426] px-6 py-3 text-sm font-bold text-[#0E0D0B] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#E3F145] hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3F145] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0B]"
              >
                <span>Explore Menu</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onFindLocation}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F7F3E9]/15 bg-[#171512] px-6 py-3 text-sm font-semibold text-[#F7F3E9] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#C9A24D]/50 hover:bg-[#1E1B16] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
              >
                <MapPin className="h-4 w-4 text-[#D4E426]" aria-hidden="true" />
                <span>Find Our Location</span>
              </button>
            </div>
          </div>

          {/* Right column: 4:3 rounded-3xl showcase */}
          <div className="lg:col-span-6 animate-hero-image">
            <div className="animate-float-slow relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#C9A24D]/25 bg-[#171512] shadow-2xl shadow-black/60">
              {!imageError ? (
                <img
                  src={brandConfig.heroImage}
                  alt="Freshly baked golden Belgian chocolate waffle sandwich beside a layered chocolate dessert bowl"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#221F1A] via-[#171512] to-[#0E0D0B] p-8 text-center">
                  <p className="font-script text-3xl text-[#C9A24D]">{brandConfig.tagline}</p>
                </div>
              )}

              {/* Measured dark gradient scrim for accessible overlay text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-[#0E0D0B]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm sm:text-base font-medium text-[#F7F3E9] tracking-wide">
                    Made for Chocolate Lovers.
                  </p>
                  <p className="text-xs text-[#D6CFC3] mt-0.5">
                    Freshly prepared waffles &amp; layered chocolate bowls
                  </p>
                </div>
                <span className="hidden sm:inline-block text-xs font-medium text-[#D4E426] whitespace-nowrap">
                  100% Veg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
