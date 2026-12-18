import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { featuredHighlights, type MenuFilter } from "../data/menu";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface FeaturedSectionProps {
  onSelectCategory: (filter: MenuFilter) => void;
}

export function FeaturedSection({ onSelectCategory }: FeaturedSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="featured"
      ref={ref}
      className={`scroll-mt-20 py-14 sm:py-20 border-t border-[#F7F3E9]/8 reveal-on-scroll ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F3E9]"
            style={{ textWrap: "balance" }}
          >
            A Little Something Sweet
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[#D6CFC3]">
            Discover your next favourite chocolate treat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredHighlights.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.targetFilter)}
              className="group text-left rounded-3xl border border-[#F7F3E9]/10 bg-[#171512] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[#C9A24D]/45 hover:bg-[#1B1814] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#221F1A]">
                {!failedImages[card.id] ? (
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [card.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#221F1A] to-[#171512] p-6 text-center">
                    <span className="font-display text-lg font-semibold text-[#C9A24D]">
                      {card.title}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/60 via-transparent to-transparent"
                />
              </div>

              <div className="pt-5 pb-1 px-1 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-[#F7F3E9] group-hover:text-[#D4E426] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9C9486]">
                    {card.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F7F3E9]/15 bg-[#1E1B16] text-[#F7F3E9] transition-all duration-200 group-hover:border-[#D4E426] group-hover:bg-[#D4E426] group-hover:text-[#0E0D0B]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
