import { Compass, Home, UtensilsCrossed } from "lucide-react";

interface MobileStickyBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function MobileStickyBar({ activeSection, onNavigate }: MobileStickyBarProps) {
  const isHome = activeSection === "home" || activeSection === "featured";
  const isMenu = activeSection === "menu";
  const isDirections = activeSection === "location" || activeSection === "contact";

  return (
    <nav
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0E0D0B]/92 backdrop-blur-lg border-t border-[#F7F3E9]/12 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 divide-x divide-[#F7F3E9]/10">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className={`flex min-h-[52px] items-center justify-center gap-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4E426] ${
            isHome ? "text-[#D4E426]" : "text-[#D6CFC3] hover:text-[#F7F3E9]"
          }`}
        >
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("menu")}
          className={`flex min-h-[52px] items-center justify-center gap-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4E426] ${
            isMenu ? "text-[#D4E426]" : "text-[#D6CFC3] hover:text-[#F7F3E9]"
          }`}
        >
          <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Menu</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("location")}
          className={`flex min-h-[52px] items-center justify-center gap-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4E426] ${
            isDirections ? "text-[#D4E426]" : "text-[#D6CFC3] hover:text-[#F7F3E9]"
          }`}
        >
          <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Directions</span>
        </button>
      </div>
    </nav>
  );
}
