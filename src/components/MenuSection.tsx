import { Star } from "lucide-react";
import {
  filterMenuData,
  formatRupees,
  type BowlMenuItem,
  type MenuFilter,
  type WaffleMenuItem,
} from "../data/menu";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { DessertVisual } from "./DessertVisual";

interface MenuSectionProps {
  activeFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

const FILTER_TABS: Array<{ id: MenuFilter; label: string }> = [
  { id: "all", label: "All Menu" },
  { id: "waffles", label: "Waffle's Flavours" },
  { id: "bowls", label: "Chocolate Dessert Bowl" },
  { id: "specials", label: "Specials" },
];

function WaffleCard({ item }: { item: WaffleMenuItem }) {
  const isSinglePrice = item.sandwichPrice === null;

  return (
    <article
      data-testid="waffle-menu-card"
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#F7F3E9]/10 bg-[#171512] transition-all duration-200 hover:-translate-y-1 hover:border-[#C9A24D]/45 hover:bg-[#1B1814]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <DessertVisual
          name={item.name}
          category="waffles"
          image={item.image}
          imagePosition={item.imagePosition}
          imageScale={item.imageScale}
        />
        {item.bestSeller && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0E0D0B]/90 border border-[#D4E426]/60 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#D4E426] backdrop-blur-sm">
            <Star className="h-3 w-3 fill-[#D4E426] text-[#D4E426]" aria-hidden="true" />
            <span>BEST SELLER</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5">
        <div className="space-y-1.5">
          <h4 className="font-display text-lg sm:text-xl font-bold text-[#F7F3E9] group-hover:text-[#D4E426] transition-colors">
            {item.name}
          </h4>
          <p className="text-sm leading-relaxed text-[#9C9486]">{item.description}</p>
        </div>

        {/* Waffle Pricing System: Candy vs Sandwich (or single price for final 2 strawberry items) */}
        <div className="pt-4 border-t border-[#F7F3E9]/10">
          {isSinglePrice ? (
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#9C9486]">
                Candy Serve
              </span>
              <span className="font-display text-xl font-bold text-[#D4E426] tabular-nums">
                {formatRupees(item.candyPrice)}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 divide-x divide-[#F7F3E9]/10">
              <div className="pr-3">
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#9C9486]">
                  Candy
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-[#D4E426] tabular-nums">
                  {formatRupees(item.candyPrice)}
                </span>
              </div>
              <div className="pl-4">
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#9C9486]">
                  Sandwich
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-[#F7F3E9] tabular-nums">
                  {formatRupees(item.sandwichPrice!)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function BowlCard({ item }: { item: BowlMenuItem }) {
  return (
    <article
      data-testid="bowl-menu-card"
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#C9A24D]/20 bg-[#1B1814] transition-all duration-200 hover:-translate-y-1 hover:border-[#D4E426]/50 hover:bg-[#221F1A]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <DessertVisual
          name={item.name}
          category="bowls"
          image={item.image}
          imagePosition={item.imagePosition}
          imageScale={item.imageScale}
        />
        {item.bestSeller && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0E0D0B]/90 border border-[#D4E426]/60 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#D4E426] backdrop-blur-sm">
            <Star className="h-3 w-3 fill-[#D4E426] text-[#D4E426]" aria-hidden="true" />
            <span>BEST SELLER</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-5">
        <div className="space-y-1.5">
          <h4 className="font-display text-lg sm:text-xl font-bold text-[#F7F3E9] group-hover:text-[#D4E426] transition-colors">
            {item.name}
          </h4>
          <p className="text-sm leading-relaxed text-[#9C9486]">{item.description}</p>
        </div>

        {/* Bowl Pricing System: Regular vs Large */}
        <div className="pt-4 border-t border-[#C9A24D]/15 grid grid-cols-2 divide-x divide-[#F7F3E9]/10">
          <div className="pr-3">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#9C9486]">
              Regular
            </span>
            <span className="mt-0.5 block font-display text-lg font-bold text-[#D4E426] tabular-nums">
              {formatRupees(item.regularPrice)}
            </span>
          </div>
          <div className="pl-4">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#9C9486]">
              Large
            </span>
            <span className="mt-0.5 block font-display text-lg font-bold text-[#F7F3E9] tabular-nums">
              {formatRupees(item.largePrice)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({ activeFilter, onFilterChange }: MenuSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const { waffles, bowls } = filterMenuData(activeFilter);

  return (
    <section
      id="menu"
      ref={ref}
      className={`py-16 sm:py-24 border-t border-[#F7F3E9]/8 reveal-on-scroll ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Menu header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F3E9]"
              style={{ textWrap: "balance" }}
            >
              Explore Our Menu
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#D6CFC3]">
              Made with chocolate. Served with love.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#F7F3E9]/10 bg-[#171512] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] ${
                    isSelected
                      ? "bg-[#D4E426] text-[#0E0D0B] shadow-sm"
                      : "text-[#D6CFC3] hover:bg-[#221F1A] hover:text-[#F7F3E9]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-16">
          {/* Category A: Waffle's Flavours */}
          {waffles.length > 0 && (
            <div aria-labelledby="waffles-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-8 border-b border-[#C9A24D]/25">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24D]">
                    Category A
                  </span>
                  <h3
                    id="waffles-heading"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#F7F3E9]"
                  >
                    Waffle&apos;s Flavours
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9C9486]">
                  Candy &amp; Sandwich styles · {waffles.length} flavours
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {waffles.map((item) => (
                  <WaffleCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Category B: Chocolate Dessert Bowl */}
          {bowls.length > 0 && (
            <div aria-labelledby="bowls-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-8 border-b border-[#C9A24D]/25">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A24D]">
                    Category B
                  </span>
                  <h3
                    id="bowls-heading"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#F7F3E9]"
                  >
                    Chocolate Dessert Bowl
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#9C9486]">
                  Regular &amp; Large servings · {bowls.length} bowls
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {bowls.map((item) => (
                  <BowlCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
