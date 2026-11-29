import { ArrowRight } from 'lucide-react';
import {
  INSTITUTIONAL_SPECIALTIES,
  type AcademicDocument,
} from '../data/documentsData';

interface AreasSectionProps {
  documents: AcademicDocument[];
  onSelectSpecialty: (specialty: string) => void;
}

export function AreasSection({
  documents,
  onSelectSpecialty,
}: AreasSectionProps) {
  const allAreas = Array.from(
    new Set([
      ...documents.map((doc) => doc.specialty),
      ...INSTITUTIONAL_SPECIALTIES,
    ])
  );

  const countByArea = documents.reduce<Record<string, number>>((acc, doc) => {
    acc[doc.specialty] = (acc[doc.specialty] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <section id="areas" className="py-12 md:py-16 border-t border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
            Especialidades y Áreas Académicas
          </h2>
          <p className="mt-2 text-sm sm:text-base text-stone-600 leading-relaxed">
            Organización temática del repositorio según las especialidades de
            formación docente. Selecciona un área con documentos publicados para
            filtrar el catálogo.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allAreas.map((area) => {
            const count = countByArea[area] ?? 0;
            const hasDocs = count > 0;

            if (hasDocs) {
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => onSelectSpecialty(area)}
                  className="group text-left bg-[#F9F7F3] hover:bg-stone-100/90 border border-stone-200 hover:border-stone-300 rounded-md p-5 transition-colors duration-150 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
                >
                  <div>
                    <p className="text-xs font-mono text-[#8C2D19] tabular-nums">
                      {count} {count === 1 ? 'trabajo disponible' : 'trabajos disponibles'}
                    </p>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-stone-900">
                      {area}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 group-hover:text-stone-900">
                    Filtrar en catálogo
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            }

            return (
              <div
                key={area}
                className="bg-[#F9F7F3]/55 border border-stone-200/70 rounded-md p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-mono text-stone-400 tabular-nums">
                    0 trabajos · Próxima incorporación
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium text-stone-500">
                    {area}
                  </h3>
                </div>

                <span className="text-xs text-stone-400">
                  En proceso de catalogación
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
