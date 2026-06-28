"use client";

interface FilterBarProps {
  categories: string[];
  destinations: string[];
  selectedCategory: string;
  selectedDestination: string;
  onCategoryChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
}

export function FilterBar({
  categories,
  destinations,
  selectedCategory,
  selectedDestination,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Categoria
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-sky-500"
        >
          <option value="">Todas las categorias</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Destino
        <select
          value={selectedDestination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-sky-500"
        >
          <option value="">Todos los destinos</option>
          {destinations.map((destination) => (
            <option key={destination} value={destination}>
              {destination}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
