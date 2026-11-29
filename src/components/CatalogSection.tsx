import type { RefObject } from 'react';
import { Download, Eye, RotateCcw, Search, X } from 'lucide-react';
import type { AcademicDocument } from '../data/documentsData';

export type SortOption = 'year-desc' | 'title-asc' | 'author-asc';

interface CatalogSectionProps {
  documents: AcademicDocument[];
  totalCount: number;
  specialties: string[];
  years: number[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedSpecialty: string;
  onSpecialtyChange: (value: string) => void;
  selectedYear: string;
  onYearChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onSelectDocument: (doc: AcademicDocument) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function CatalogSection({
  documents,
  totalCount,
  specialties,
  years,
  searchQuery,
  onSearchChange,
  selectedSpecialty,
  onSpecialtyChange,
  selectedYear,
  onYearChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onSelectDocument,
  searchInputRef,
}: CatalogSectionProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSpecialty !== 'all' ||
    selectedYear !== 'all' ||
    sortBy !== 'year-desc';

  return (
    <section id="catalogo" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Catálogo de Trabajos Académicos
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600">
              Busca por título, autor o palabras clave, filtra por especialidad y
              descarga los archivos originales.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-stone-500 tabular-nums shrink-0">
            Mostrando {documents.length} de {totalCount}{' '}
            {totalCount === 1 ? 'documento' : 'documentos'}
          </p>
        </div>

        {/* Barra de búsqueda y filtros */}
        <div className="mt-6 bg-white border border-stone-200 rounded-md p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 relative">
              <label htmlFor="catalog-search" className="sr-only">
                Buscar trabajos académicos
              </label>
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar por título, autor, área o palabras clave..."
                className="w-full h-11 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-400 bg-[#F9F7F3] border border-stone-200 rounded-md focus:outline-none focus:border-[#8C2D19] focus:bg-white transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-stone-400 hover:text-stone-700 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="year-filter" className="sr-only">
                Filtrar por año
              </label>
              <select
                id="year-filter"
                value={selectedYear}
                onChange={(e) => onYearChange(e.target.value)}
                className="w-full h-11 px-3.5 text-sm text-stone-800 bg-[#F9F7F3] border border-stone-200 rounded-md focus:outline-none focus:border-[#8C2D19] focus:bg-white transition-colors duration-150 cursor-pointer"
              >
                <option value="all">Todos los años</option>
                {years.map((year) => (
                  <option key={year} value={String(year)}>
                    Año {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="sort-order" className="sr-only">
                Ordenar resultados
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="w-full h-11 px-3.5 text-sm text-stone-800 bg-[#F9F7F3] border border-stone-200 rounded-md focus:outline-none focus:border-[#8C2D19] focus:bg-white transition-colors duration-150 cursor-pointer"
              >
                <option value="year-desc">Orden: Más recientes</option>
                <option value="title-asc">Orden: Título (A–Z)</option>
                <option value="author-asc">Orden: Autor (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-100">
            <div
              role="group"
              aria-label="Filtrar por especialidad o área"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => onSpecialtyChange('all')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19] ${
                  selectedSpecialty === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80 hover:text-stone-900'
                }`}
              >
                Todas las áreas
              </button>
              {specialties.map((specialty) => {
                const isActive = selectedSpecialty === specialty;
                return (
                  <button
                    key={specialty}
                    type="button"
                    onClick={() => onSpecialtyChange(specialty)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19] ${
                      isActive
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80 hover:text-stone-900'
                    }`}
                  >
                    {specialty}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#8C2D19] hover:text-[#732312] hover:bg-[#8C2D19]/5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Restablecer filtros
              </button>
            )}
          </div>
        </div>

        {/* Lista de documentos */}
        {documents.length > 0 ? (
          <div className="mt-8 space-y-5">
            {documents.map((doc) => (
              <article
                key={doc.id}
                className="bg-white border border-stone-200 rounded-md p-6 md:p-8 transition-colors duration-150 hover:border-stone-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                  <div className="flex flex-wrap items-center gap-2 font-medium">
                    <span className="text-[#8C2D19]">{doc.specialty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{doc.year}</span>
                    {doc.documentType && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{doc.documentType}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>Archivo {doc.fileFormat}</span>
                  </div>

                  <span className="font-mono text-stone-400 tabular-nums">
                    {doc.id}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-stone-900 text-balance">
                  <button
                    type="button"
                    onClick={() => onSelectDocument(doc)}
                    className="text-left hover:text-[#8C2D19] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
                  >
                    {doc.title}
                  </button>
                </h3>

                <p className="mt-1.5 text-sm font-medium text-stone-700">
                  {doc.author}
                </p>

                <p className="mt-3.5 text-[15px] leading-relaxed text-stone-600 max-w-3xl">
                  {doc.summary}
                </p>

                {doc.keywords && doc.keywords.length > 0 && (
                  <p className="mt-4 text-xs text-stone-500">
                    <span className="font-medium text-stone-700">
                      Descriptores:{' '}
                    </span>
                    {doc.keywords.join(' · ')}
                  </p>
                )}

                <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={doc.downloadPath}
                      download={doc.fileName}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#8C2D19] hover:bg-[#732312] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      Descargar {doc.fileFormat}
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectDocument(doc)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      Ver ficha bibliográfica
                    </button>
                  </div>

                  <span className="font-mono text-xs text-stone-400 truncate max-w-xs">
                    {doc.fileName}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 bg-white border border-stone-200 rounded-md p-10 text-center">
            <p className="font-serif text-xl font-medium text-stone-900">
              No se encontraron documentos coincidentes
            </p>
            <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
              No hay trabajos académicos que coincidan con los términos de búsqueda
              o filtros seleccionados.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Limpiar búsqueda y filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
