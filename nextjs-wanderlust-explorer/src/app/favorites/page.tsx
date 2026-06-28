"use client";

import Link from "next/link";
import { ExperienceCard } from "@/components/ExperienceCard";
import { useFavorites } from "@/context/FavoritesContext";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();

  const favoriteExperiences = experiences.filter((experience) =>
    favoriteIds.includes(experience.id)
  );

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky-700">
          Favoritos
        </p>
        <h1 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Tus experiencias guardadas
        </h1>
        <p className="text-slate-600">
          Has guardado <span className="font-bold">{favoriteExperiences.length}</span>{" "}
          experiencias para revisar luego.
        </p>
      </header>

      {favoriteExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          Aun no has guardado favoritos. <Link href="/experiences" className="font-semibold text-sky-700">Explora experiencias</Link>.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {favoriteExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </section>
  );
}
