"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ExperienceCard } from "@/components/ExperienceCard";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import {
  experiences,
  experienceCategories,
  experienceDestinations,
} from "@/data/experiences";
import { useExperiences } from "@/hooks/useExperiences";

function sortUnique(items: string[]) {
  return [...items].sort((a, b) => a.localeCompare(b));
}

export function ExperiencesExplorer() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const updateFilters = (next: {
    search?: string;
    category?: string;
    destination?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    const nextSearch = next.search ?? search;
    const nextCategory = next.category ?? category;
    const nextDestination = next.destination ?? destination;

    if (nextSearch.trim()) params.set("search", nextSearch.trim());
    else params.delete("search");

    if (nextCategory) params.set("category", nextCategory);
    else params.delete("category");

    if (nextDestination) params.set("destination", nextDestination);
    else params.delete("destination");

    const nextQuery = params.toString();
    router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
      scroll: false,
    });
  };

  const filteredExperiences = useExperiences(experiences, {
    search,
    category,
    destination,
  });

  const hasActiveFilters = useMemo(
    () => Boolean(search || category || destination),
    [search, category, destination]
  );

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky-700">
          Explorer
        </p>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Encuentra tu proxima experiencia
        </h1>
        <p className="max-w-2xl text-slate-600">
          Filtra por categoria y destino, busca por titulo y comparte la URL con
          la vista preconfigurada.
        </p>
      </header>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <SearchBar
          value={search}
          onChange={(value) => updateFilters({ search: value })}
        />
        <FilterBar
          categories={sortUnique(experienceCategories)}
          destinations={sortUnique(experienceDestinations)}
          selectedCategory={category}
          selectedDestination={destination}
          onCategoryChange={(value) => updateFilters({ category: value })}
          onDestinationChange={(value) => updateFilters({ destination: value })}
        />
      </div>

      <div className="flex items-center justify-between text-sm text-slate-600">
        <p>
          Mostrando <span className="font-bold">{filteredExperiences.length}</span>{" "}
          de {experiences.length} experiencias
        </p>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() => {
              updateFilters({ search: "", category: "", destination: "" });
            }}
            className="rounded-full border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 hover:bg-white"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      {filteredExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No se encontraron resultados
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </section>
  );
}
