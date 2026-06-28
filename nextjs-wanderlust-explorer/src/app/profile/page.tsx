"use client";

import { useFavorites } from "@/context/FavoritesContext";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-sky-700">
          Perfil
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
          Lea Moreau
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Product manager en Wanderlust Labs. Le encanta descubrir actividades
          autenticas, comparar rutas por categoria y guardar planes para futuros
          viajes.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
              Pais favorito
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">Croatia</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
              Presupuesto medio
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">70 EUR</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
              Estilo
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">Adventure</p>
          </div>
        </div>
      </article>

      <aside className="rounded-3xl border border-slate-200 bg-gradient-to-b from-sky-50 to-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
          Resumen
        </p>
        <p className="mt-2 text-5xl font-extrabold text-slate-900">{favoriteIds.length}</p>
        <p className="mt-2 text-slate-600">favoritos guardados actualmente</p>
      </aside>
    </section>
  );
}
