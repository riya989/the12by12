import { useState } from "react";
import { brandConfig } from "../config/brand";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function ChefSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="chef"
      ref={ref}
      className={`scroll-mt-20 py-16 sm:py-24 border-t border-[#F7F3E9]/8 reveal-on-scroll ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-3xl border border-[#C9A24D]/25 bg-[#171512] shadow-2xl shadow-black/50">
              {!imageError ? (
                <img
                  src={brandConfig.chefImage}
                  alt="Illustrative portrait of a young adult Indian male pastry chef in a kitchen apron"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#221F1A] to-[#171512] p-8 text-center">
                  <span className="font-script text-3xl text-[#C9A24D]">Our Chef</span>
                  <span className="mt-2 text-xs text-[#9C9486]">
                    Crafted with chocolate &amp; care
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D4E426]">
                    Our Chef
                  </p>
                  <p className="mt-0.5 text-xs text-[#D6CFC3]">
                    Illustrative kitchen portrait
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24D]">
              Our Chef
            </p>

            <div className="space-y-3">
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F3E9]"
                style={{ textWrap: "balance" }}
              >
                The Person Behind The Sweetness
              </h2>
              <p className="font-script text-2xl sm:text-3xl text-[#C9A24D]">
                Every dessert has a little story.
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#D6CFC3]">
              From preparing delicious waffles to creating rich chocolate bowls, our chef brings
              passion and creativity to every serving. Every treat is made to bring a smile to
              your face.
            </p>

            <div className="pt-4 border-t border-[#F7F3E9]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9C9486]">
              <span>100% Vegetarian Kitchen</span>
              <span aria-hidden="true">·</span>
              <span>Freshly Prepared Waffles</span>
              <span aria-hidden="true">·</span>
              <span>Signature Chocolate Bowls</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
