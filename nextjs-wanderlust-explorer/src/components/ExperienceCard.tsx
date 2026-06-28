import Link from "next/link";
import type { Experience } from "@/types/experience";
import { FavoriteButton } from "@/components/FavoriteButton";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.imageUrl}
          alt={experience.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-700">
              {experience.category}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">
              {experience.title}
            </h3>
          </div>
          <FavoriteButton id={experience.id} />
        </div>

        <p className="text-sm text-slate-600">{experience.description}</p>

        <div className="flex items-center justify-between text-sm text-slate-700">
          <span>{experience.destination}</span>
          <span className="font-semibold">⭐ {experience.rating}</span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-3">
          <span className="text-base font-bold text-slate-900">{experience.price} EUR</span>
          <Link
            href={`/experiences/${experience.id}`}
            className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
