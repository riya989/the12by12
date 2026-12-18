import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { brandConfig } from "../config/brand";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "chef", label: "Chef" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-[#0E0D0B]/90 backdrop-blur-md border-b border-[#F7F3E9]/10 shadow-lg shadow-black/25"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("home");
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F7F3E9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] rounded"
        >
          {brandConfig.name}
        </a>

        {/* Zone 2: Desktop center navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6CFC3]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] rounded ${
                  isActive ? "text-[#D4E426]" : "text-[#D6CFC3] hover:text-[#F7F3E9]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#D4E426] transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action on desktop, hamburger toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("menu");
            }}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#D4E426] px-4 py-2 text-xs font-bold tracking-wide text-[#0E0D0B] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#E3F145] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3F145] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0B]"
          >
            Explore Menu
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[#F7F3E9]/15 bg-[#171512]/90 text-[#F7F3E9] transition-colors hover:border-[#D4E426]/50 hover:text-[#D4E426] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#F7F3E9]/10 bg-[#171512]/98 backdrop-blur-xl px-4 py-4 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex items-center justify-between min-h-[44px] rounded-xl px-4 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#221F1A] text-[#D4E426]"
                      : "text-[#D6CFC3] hover:bg-[#1E1B16] hover:text-[#F7F3E9]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#D4E426]">Current</span>}
                </a>
              );
            })}
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("menu");
              }}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-xl bg-[#D4E426] px-5 py-3 text-sm font-bold text-[#0E0D0B] transition-colors hover:bg-[#E3F145]"
            >
              Explore Menu
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
