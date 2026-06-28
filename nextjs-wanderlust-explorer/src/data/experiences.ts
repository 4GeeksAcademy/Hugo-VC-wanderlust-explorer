import type { Experience, ExperienceCategory } from "@/types/experience";

const categories: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const destinations = [
  "Bangkok, Thailand",
  "Split, Croatia",
  "Kyoto, Japan",
  "Lisbon, Portugal",
  "Cartagena, Colombia",
  "Marrakesh, Morocco",
  "Reykjavik, Iceland",
  "Cusco, Peru",
  "Cape Town, South Africa",
  "Queenstown, New Zealand",
  "Seville, Spain",
  "Bali, Indonesia",
  "Istanbul, Turkey",
  "Hanoi, Vietnam",
  "Mexico City, Mexico",
  "Dubrovnik, Croatia",
  "Medellin, Colombia",
  "Porto, Portugal",
  "Naples, Italy",
  "Valletta, Malta",
];

const titleFragments = [
  "Hidden Alleys Walk",
  "Sunset Kayak Escape",
  "Street Food Passport",
  "Ancient Legends Tour",
  "Coastal Cliff Adventure",
  "Market to Table Session",
  "Temple and Tea Experience",
  "Urban Photo Safari",
  "Island Boat Discovery",
  "Volcano Trail Journey",
  "Rooftop Culture Route",
  "Canyon and Waterfall Hike",
  "Artisan Neighborhood Ride",
  "Mindful Sunrise Session",
  "Night Bazaar Quest",
];

const descriptions = [
  "Vive una ruta guiada con expertos locales, historias autenticas y paradas memorables para conocer el destino desde dentro.",
  "Disfruta una experiencia inmersiva en grupos reducidos con vistas iconicas, ritmo flexible y recomendaciones exclusivas.",
  "Combina aventura y cultura en un recorrido preparado para viajeros curiosos que quieren algo mas que lo turistico.",
  "Ideal para primera visita o repetidores: actividad completa con enfoque practico, seguridad y momentos para fotos unicas.",
  "Conecta con la esencia local en una experiencia dinamica, bien valorada por viajeros y con una logistica sencilla.",
];

const seeds = [
  "mountain",
  "ocean",
  "city",
  "forest",
  "desert",
  "culture",
  "travel",
  "adventure",
  "sunset",
  "food",
];

export const experienceCategories = categories;
export const experienceDestinations = destinations;

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const category = categories[index % categories.length];
  const destination = destinations[index % destinations.length];
  const title = `${titleFragments[index % titleFragments.length]} in ${destination.split(",")[0]}`;
  const description = descriptions[index % descriptions.length];
  const rating = Number((4 + ((index % 10) / 20)).toFixed(1));
  const price = 35 + (index % 12) * 7;
  const imageSeed = seeds[index % seeds.length];

  return {
    id: `exp-${String(index + 1).padStart(3, "0")}`,
    title,
    description,
    category,
    destination,
    price,
    rating,
    imageUrl: `https://picsum.photos/seed/${imageSeed}-${index + 1}/900/600`,
  };
});
