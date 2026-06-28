import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { experiences } from "@/data/experiences";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  const galleryImages = [
    experience.imageUrl,
    `https://picsum.photos/seed/${experience.id}-b/900/600`,
    `https://picsum.photos/seed/${experience.id}-c/900/600`,
    `https://picsum.photos/seed/${experience.id}-d/900/600`,
  ];

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky-700">
            Experience Detail
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {experience.title}
          </h1>
          <p className="mt-2 text-slate-600">{experience.destination}</p>
        </div>
        <FavoriteButton id={experience.id} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className={`overflow-hidden rounded-2xl border border-slate-200 ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={`${experience.title} imagen ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="inline-flex rounded-full bg-rose-100 px-2 py-1 text-xs font-bold text-rose-700">
            Se agota facilmente
          </span>
          <p className="mt-3 text-sm text-slate-500">Desde</p>
          <p className="text-3xl font-extrabold text-slate-900">{experience.price} EUR</p>
          <p className="text-sm text-slate-500">por persona</p>

          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            <li className="rounded-xl bg-slate-50 px-3 py-2">Adultos x1</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">Seleccionar fecha</li>
            <li className="rounded-xl bg-slate-50 px-3 py-2">Espanol / Ingles</li>
          </ul>

          <button className="mt-4 w-full rounded-xl bg-sky-600 px-4 py-3 font-bold text-white transition hover:bg-sky-700">
            Ver disponibilidad
          </button>
        </aside>
      </div>

      <article className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Sobre esta experiencia</h2>
          <p className="mt-3 leading-7 text-slate-600">{experience.description}</p>
          <p className="mt-3 leading-7 text-slate-600">
            Actividad premium inspirada en patrones de detalle de GetYourGuide:
            foco en galeria, bloque de reserva lateral y beneficios claros.
          </p>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-900">
            Cancelacion gratuita hasta 24h antes.
          </div>
          <div className="rounded-2xl bg-slate-100 p-4 text-slate-800">
            Duracion estimada: 2 - 4 horas.
          </div>
          <div className="rounded-2xl bg-slate-100 p-4 text-slate-800">
            Valoracion media: ⭐ {experience.rating}
          </div>
        </div>
      </article>

      <Link
        href="/experiences"
        className="inline-flex rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-100"
      >
        Volver al explorador
      </Link>
    </section>
  );
}
