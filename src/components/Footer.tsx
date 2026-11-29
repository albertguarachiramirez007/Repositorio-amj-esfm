export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
        <div>
          <p className="font-medium text-stone-800">
            ESFM «Ángel Mendoza Justiniano» — Repositorio Académico Digital
          </p>
          <p className="mt-1 tabular-nums">
            © {currentYear} · Oruro, Estado Plurinacional de Bolivia
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 font-medium text-stone-600"
        >
          <a
            href="#inicio"
            className="hover:text-stone-900 transition-colors duration-150 whitespace-nowrap"
          >
            Inicio
          </a>
          <a
            href="#catalogo"
            className="hover:text-stone-900 transition-colors duration-150 whitespace-nowrap"
          >
            Catálogo
          </a>
          <a
            href="#areas"
            className="hover:text-stone-900 transition-colors duration-150 whitespace-nowrap"
          >
            Especialidades
          </a>
          <a
            href="#acerca"
            className="hover:text-stone-900 transition-colors duration-150 whitespace-nowrap"
          >
            Acerca del Archivo
          </a>
        </nav>
      </div>
    </footer>
  );
}
