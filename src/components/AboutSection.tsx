export function AboutSection() {
  return (
    <section
      id="acerca"
      className="py-12 md:py-16 border-t border-stone-200 bg-[#F9F7F3]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Acerca del Repositorio Institucional
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[15px] leading-relaxed text-stone-600 max-w-2xl">
            <p>
              Este repositorio reúne trabajos académicos, ensayos críticos y
              producción investigativa vinculados a la Escuela Superior de
              Formación de Maestros «Ángel Mendoza Justiniano», con el propósito de
              preservar y difundir el conocimiento pedagógico y social generado en
              la comunidad educativa.
            </p>
            <p>
              La plataforma está concebida como un archivo de consulta pública y
              descarga gratuita para estudiantes, docentes e investigadores. La
              incorporación y actualización de documentos en el catálogo es
              administrada exclusivamente por el responsable del repositorio para
              garantizar la integridad y curaduría bibliográfica de cada archivo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
