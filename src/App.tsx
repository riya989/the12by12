import { useEffect, useState } from "react";
import { ChefSection } from "./components/ChefSection";
import { ContactSection } from "./components/ContactSection";
import { FeaturedSection } from "./components/FeaturedSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { LocationSection } from "./components/LocationSection";
import { MenuSection } from "./components/MenuSection";
import { MobileStickyBar } from "./components/MobileStickyBar";
import { Navbar } from "./components/Navbar";
import type { MenuFilter } from "./data/menu";

const SECTION_IDS = ["home", "menu", "chef", "location", "contact"];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>("all");
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 180;
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  const handleFeaturedCategorySelect = (filter: MenuFilter) => {
    setActiveFilter(filter);
    scrollToSection("menu");
  };

  return (
    <div className="min-h-screen bg-atmosphere text-[#F7F3E9]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onExploreMenu={() => scrollToSection("menu")}
          onFindLocation={() => scrollToSection("location")}
        />
        <FeaturedSection onSelectCategory={handleFeaturedCategorySelect} />
        <MenuSection activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <ChefSection />
        <LocationSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
      <MobileStickyBar activeSection={activeSection} onNavigate={scrollToSection} />
    </div>
  );
}
