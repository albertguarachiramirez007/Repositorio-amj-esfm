interface HeaderProps {
  onExploreClick: () => void;
}

export function Header({ onExploreClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F9F7F3]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="font-serif text-base sm:text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 truncate max-w-[230px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19]"
        >
          SEMILLAS PEDAGÓGICAS
            <span className="block text-xs font-normal tracking-normal text-stone-600">
              Revista de investigación educativa
            </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#catalogo"
            className="hover:text-stone-900 underline-offset-4 hover:underline decoration-stone-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19]"
          >
            Catálogo
          </a>
          <a
            href="#areas"
            className="hover:text-stone-900 underline-offset-4 hover:underline decoration-stone-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19]"
          >
            Especialidades
          </a>
          <a
            href="#acerca"
            className="hover:text-stone-900 underline-offset-4 hover:underline decoration-stone-300 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C2D19]"
          >
            Acerca del Archivo
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExploreClick}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
          >
            Explorar catálogo
          </button>
        </div>
      </div>
    </header>
  );
}
