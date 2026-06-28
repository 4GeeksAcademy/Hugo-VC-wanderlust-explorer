"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Reserva planes recomendados por viajeros reales",
    subtitle: "Descubre actividades top por destino, estilo y presupuesto.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Encuentra experiencias unicas en minutos",
    subtitle: "Filtra por categoria, compara valoraciones y guarda favoritos.",
    image:
      "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Inspira tu proxima escapada desde una sola vista",
    subtitle: "Comparte enlaces con filtros para planear en equipo.",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1600&q=80",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero-shell relative overflow-hidden rounded-3xl p-6 text-white sm:p-10">
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.title}
          className={`hero-slide absolute inset-0 transition-opacity duration-700 ${
            slideIndex === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
          aria-hidden={slideIndex !== index}
        />
      ))}

      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-3xl space-y-6 text-center">
        <p className="inline-flex rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
          Wanderlust Labs
        </p>
        <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">
          {slides[index].title}
        </h1>
        <p className="text-base text-white/90 sm:text-lg">{slides[index].subtitle}</p>

        <div className="mx-auto flex max-w-md justify-center rounded-2xl bg-white/90 p-3">
          <Link
            href="/experiences"
            className="w-full rounded-xl bg-sky-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-sky-700"
          >
            Explorar experiencias
          </Link>
        </div>
      </div>
    </section>
  );
}
