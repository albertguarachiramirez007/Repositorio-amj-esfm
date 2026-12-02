import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface HeroProps {
  totalDocuments: number;
  totalSpecialties: number;
  yearRangeLabel: string;
  onConsultCatalog: () => void;
}

export function Hero({
  totalDocuments,
  totalSpecialties,
  yearRangeLabel,
  onConsultCatalog,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="inicio" className="border-b border-stone-200 bg-[#F9F7F3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
                Oruro, Bolivia · Archivo Digital Institucional
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-stone-900 text-balance">
                Repositorio de Trabajos Académicos — Escuela Superior de
                Formación de Maestros «Ángel Mendoza Justiniano»
              </h1>

              <p className="mt-5 text-base md:text-lg leading-relaxed text-stone-600 max-w-xl">
                Espacio institucional de acceso abierto para la consulta, búsqueda y
                descarga directa de monografías, ensayos e investigaciones educativas
                desarrolladas en la ESFM «Ángel Mendoza Justiniano».
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onConsultCatalog}
                className="px-6 py-3 text-sm font-medium text-white bg-[#8C2D19] hover:bg-[#732312] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
              >
                Consultar catálogo
              </button>

              <a
                href="#areas"
                className="px-4 py-3 text-sm font-medium text-stone-700 hover:text-stone-900 underline underline-offset-4 decoration-stone-300 hover:decoration-stone-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
              >
                Ver áreas académicas
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[260px] lg:min-h-[340px] bg-stone-200 border border-stone-200 rounded-md overflow-hidden">
              {!imageError ? (
                <img
                  src="/src/assets/images/esfm_academic_archive_1795913544502.jpg"
                  alt="Sala de lectura y archivo documental académico de la ESFM Ángel Mendoza Justiniano"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-stone-100 to-stone-200 text-stone-600">
                  <BookOpen className="w-10 h-10 mb-3 text-stone-500" aria-hidden="true" />
                  <p className="font-serif text-lg font-medium text-stone-800">
                    Acervo Académico ESFM «Ángel Mendoza Justiniano»
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Consulta y descarga documental
                  </p>
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs font-serif italic text-stone-500">
              Fig. 1 — Acervo documental para la investigación y formación docente.
            </p>
          </div>
        </div>

        <dl className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <dt className="text-xs font-medium text-stone-500">
              Documentos publicados
            </dt>
            <dd className="mt-1 font-mono text-2xl font-medium text-stone-900 tabular-nums">
              {totalDocuments}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500">
              Especialidades con acervo
            </dt>
            <dd className="mt-1 font-mono text-2xl font-medium text-stone-900 tabular-nums">
              {totalSpecialties}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500">
              Periodo del catálogo
            </dt>
            <dd className="mt-1 font-mono text-2xl font-medium text-stone-900 tabular-nums">
              {yearRangeLabel}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500">
              Modalidad de acceso
            </dt>
            <dd className="mt-1 text-base font-medium text-stone-900">
              Consulta libre · Descarga directa
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
