import { brandConfig } from "../config/brand";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "chef", label: "Chef" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B0A08] border-t border-[#C9A24D]/20 pt-12 pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#F7F3E9]/10">
          <div className="space-y-1.5">
            <p className="font-display text-2xl font-extrabold tracking-tight text-[#F7F3E9]">
              {brandConfig.name}
            </p>
            <p className="font-script text-xl text-[#C9A24D]">{brandConfig.tagline}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9486] pt-1">
              <span>{brandConfig.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#D4E426]">{brandConfig.foodCategory}</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-sm font-medium text-[#D6CFC3] hover:text-[#D4E426] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9C9486]">
          <p>&copy; 2026 {brandConfig.name}. All rights reserved.</p>
          <p className="text-[#C9A24D]/80">{brandConfig.instagram}</p>
        </div>
      </div>
    </footer>
  );
}
