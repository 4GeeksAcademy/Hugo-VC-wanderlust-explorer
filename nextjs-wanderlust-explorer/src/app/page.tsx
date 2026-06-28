import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";

export default function Home() {
  return (
    <section className="space-y-10">
      <HeroCarousel />

      <div className="grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">
            Descubre
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            100 experiencias curadas
          </h2>
          <p className="mt-2 text-slate-600">
            Desde aventuras costeras hasta rutas culturales con guias locales.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">
            Filtra
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            Busqueda conectada a URL
          </h2>
          <p className="mt-2 text-slate-600">
            Comparte enlaces con busqueda y filtros ya aplicados.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">
            Guarda
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900">
            Favoritos en un solo click
          </h2>
          <p className="mt-2 text-slate-600">
            Marca experiencias y consultalas en tu lista personal.
          </p>
        </article>
      </div>

      <div className="flex justify-center">
        <Link
          href="/experiences"
          className="rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-700"
        >
          Explorar experiencias
        </Link>
      </div>
    </section>
  );
}
