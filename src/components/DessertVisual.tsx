import { useState } from "react";
import type { MenuCategory } from "../data/menu";

interface DessertVisualProps {
  name: string;
  category: MenuCategory;
  image: string;
  imagePosition?: string;
  imageScale?: number;
}

export function DessertVisual({
  name,
  category,
  image,
  imagePosition = "center center",
  imageScale = 1,
}: DessertVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#221F1A] via-[#171512] to-[#0E0D0B] p-6 text-center">
        <span className="font-display text-base font-bold text-[#F7F3E9]">{name}</span>
        <span className="mt-1 text-xs text-[#C9A24D]">
          {category === "waffles" ? "Waffle's Flavours" : "Chocolate Dessert Bowl"}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#171512]">
      <div
        className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-105"
        style={{
          transform: imageScale !== 1 ? `scale(${imageScale})` : undefined,
          transformOrigin: imagePosition,
        }}
      >
        <img
          src={image}
          alt={`${name} — ${category === "waffles" ? "Waffle" : "Chocolate Dessert Bowl"}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/55 via-transparent to-transparent"
      />
    </div>
  );
}
