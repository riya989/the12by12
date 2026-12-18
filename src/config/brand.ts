export interface BrandConfig {
  name: string;
  subtitle: string;
  tagline: string;
  foodCategory: string;
  phone: string;
  displayPhone: string;
  instagram: string;
  instagramUrl: string;
  latitude: number;
  longitude: number;
  dmsCoordinates: string;
  chefImage: string;
  heroImage: string;
}

export const brandConfig: BrandConfig = {
  name: "THE 12/12",
  subtitle: "Waffle's & Chocolate Bowl",
  tagline: "Sweet Moments. Better Moods.",
  foodCategory: "100% Vegetarian",
  phone: "+911234567890",
  displayPhone: "+91 1234567890",
  instagram: "@the_12by12",
  instagramUrl: "https://www.instagram.com/the_12by12/",
  latitude: 19.3593056,
  longitude: 72.8564167,
  dmsCoordinates: "19°21'33.5\"N 72°51'23.1\"E",
  chefImage: "/src/assets/images/chef_portrait_kitchen_1797601883867.jpg",
  heroImage: "/src/assets/images/hero_dessert_showcase_1797601883263.jpg",
};

export function buildDirectionsUrl(lat: number = brandConfig.latitude, lng: number = brandConfig.longitude): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
