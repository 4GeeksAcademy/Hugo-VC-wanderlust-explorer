import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-14 border-t border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <p className="font-display text-xl font-extrabold text-slate-900">
            Wanderlust Explorer
          </p>
          <p className="max-w-sm text-sm leading-6 text-slate-600">
            Plataforma para descubrir experiencias memorables, comparar opciones
            y guardar favoritos para tu proximo viaje.
          </p>
          <Link
            href="/experiences"
            className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Explorar experiencias
          </Link>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Producto
          </p>
          <nav className="mt-4 space-y-2 text-sm text-slate-700">
            <Link href="/experiences" className="block hover:text-slate-900">
              Explorador
            </Link>
            <Link href="/favorites" className="block hover:text-slate-900">
              Favoritos
            </Link>
            <Link href="/profile" className="block hover:text-slate-900">
              Perfil
            </Link>
          </nav>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Recursos
          </p>
          <nav className="mt-4 space-y-2 text-sm text-slate-700">
            <a
              href="https://www.tripadvisor.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-slate-900"
            >
              TripAdvisor
            </a>
            <a
              href="https://www.getyourguide.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-slate-900"
            >
              GetYourGuide
            </a>
            <Link href="/" className="block hover:text-slate-900">
              Home
            </Link>
          </nav>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Contacto
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <p>hello@wanderlustlabs.travel</p>
            <p>Madrid, Spain</p>
            <p>Lun - Vie, 09:00 - 18:00</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} Wanderlust Explorer. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <span>Privacidad</span>
            <span>Terminos</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
