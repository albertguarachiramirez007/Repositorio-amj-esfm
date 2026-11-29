import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { AcademicDocument } from '../data/documentsData';

interface DocumentModalProps {
  document: AcademicDocument | null;
  onClose: () => void;
}

export function DocumentModal({ document: doc, onClose }: DocumentModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!doc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const apaCitation = `${doc.author} (${doc.year}). ${doc.title}. Repositorio Académico ESFM «Ángel Mendoza Justiniano», Área de ${doc.specialty}.`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(apaCitation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-doc-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-stone-200 rounded-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-stone-200">
          <div>
            <p className="font-mono text-xs text-stone-500 tabular-nums">
              Ficha bibliográfica · {doc.id}
            </p>
            <h2
              id="modal-doc-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 text-balance"
            >
              {doc.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha bibliográfica"
            className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <dl className="divide-y divide-stone-100 border-y border-stone-200 text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-medium text-stone-500">Autoría</dt>
              <dd className="sm:col-span-2 text-stone-900 font-medium">
                {doc.author}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-medium text-stone-500">Especialidad / Área</dt>
              <dd className="sm:col-span-2 text-stone-900">{doc.specialty}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-medium text-stone-500">Año</dt>
              <dd className="sm:col-span-2 font-mono text-stone-900 tabular-nums">
                {doc.year}
              </dd>
            </div>
            {doc.documentType && (
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="font-medium text-stone-500">Tipo de documento</dt>
                <dd className="sm:col-span-2 text-stone-900">
                  {doc.documentType}
                </dd>
              </div>
            )}
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-medium text-stone-500">Archivo disponible</dt>
              <dd className="sm:col-span-2 font-mono text-xs text-stone-700 break-all">
                {doc.fileName} ({doc.fileFormat})
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Resumen
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-stone-700">
              {doc.summary}
            </p>
          </div>

          {doc.keywords && doc.keywords.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Palabras clave
              </h3>
              <p className="mt-2 text-sm text-stone-700">
                {doc.keywords.join(' · ')}
              </p>
            </div>
          )}

          <div className="bg-[#F9F7F3] border border-stone-200 rounded-md p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Referencia bibliográfica sugerida (APA)
              </h3>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C2D19] hover:text-[#732312] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Cita copiada
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copiar cita
                  </>
                )}
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone-700 select-all">
              {apaCitation}
            </p>
          </div>
        </div>

        <div className="p-6 sm:px-8 border-t border-stone-200 bg-[#F9F7F3] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:text-stone-900 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C2D19]"
          >
            Cerrar
          </button>

          <a
            href={doc.downloadPath}
            download={doc.fileName}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#8C2D19] hover:bg-[#732312] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Descargar archivo ({doc.fileFormat})
          </a>
        </div>
      </div>
    </div>
  );
}
