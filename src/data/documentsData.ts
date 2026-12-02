export interface AcademicDocument {
  id: string;
  title: string;
  author: string;
  specialty: string;
  year: number;
  summary: string;
  downloadPath: string;
  fileName: string;
  fileFormat: 'DOCX' | 'PDF' | 'ODT';
  documentType?: string;
  keywords?: string[];
}

/**
 * Catálogo oficial de trabajos académicos de la ESFM "Ángel Mendoza Justiniano".
 *
 * Para agregar o actualizar documentos:
 * 1. Coloca el archivo (.docx o .pdf) dentro de la carpeta `public/docs/`.
 * 2. Añade un nuevo objeto en el arreglo `documentsData` con la ruta `/docs/nombre-del-archivo.ext`.
 */
export const documentsData: AcademicDocument[] = [
  {
    id: 'tomo-3-semillas-pedagogicas',
    title: 'Semillas Pedagógicas: Bitácoras de un maestro en formación en el área de Biología - Geografía (Tomo 3)',
    author: 'Colectivo de educadores "Pensar Epistémico" (Coord. Lic. Melanio Chipana Flores)',
    specialty: 'Biología - Geografía',
    year: 2026,
    summary: 'Compendio de investigaciones y ensayos elaborados en el marco de IEPC-PEC en unidades educativas de Oruro, abordando gamificación, biotextos interactivos, laboratorios físicos y virtuales, lectura comprensiva y rol docente.',
    downloadPath: '/docs/tomo-3-semillas-pedagogicas.pdf',
    fileName: 'tomo-3-semillas-pedagogicas.pdf',
    fileFormat: 'PDF',
    documentType: 'Revista Educativa',
    keywords: ['Biología - Geografía', 'Semillas Pedagógicas', 'IEPC-PEC', 'Oruro', 'Investigación Educativa']
  },
  {
    id: 'ESFM-AMJ-2026-001',
    title: 'Antagonismo identitario en Bolivia',
    author: 'ESFM «Ángel Mendoza Justiniano»',
    specialty: 'Ciencias Sociales',
    year: 2026,
    documentType: 'Ensayo de investigación',
    fileFormat: 'DOCX',
    fileName: 'Antagonismo-identitario-en-Bolivia.docx',
    downloadPath: '/docs/Antagonismo-identitario-en-Bolivia.docx',
    summary:
      'Análisis crítico sobre las tensiones históricas, culturales y sociopolíticas que configuran el antagonismo identitario en el contexto boliviano contemporáneo. A partir de una revisión de los discursos regionales, étnicos y comunitarios, el documento examina cómo la construcción de identidades colectivas incide en la convivencia democrática, la interculturalidad y los procesos pedagógicos en la formación docente.',
    keywords: [
      'Identidad',
      'Bolivia',
      'Interculturalidad',
      'Ciencias Sociales',
      'Sociología educativa',
    ],
  },
  {
    id: 'ESFM-AMJ-2026-002',
    title: 'Museo Histórico Ildefonso Murguía',
    author: 'ESFM «Ángel Mendoza Justiniano»',
    specialty: 'Ciencias Sociales',
    year: 2026,
    documentType: 'Documento patrimonial e histórico',
    fileFormat: 'DOCX',
    fileName: 'Museo-Historico-Ildefonso-Murguia.docx',
    downloadPath: '/docs/Museo-Historico-Ildefonso-Murguia.docx',
    summary:
      'Estudio documental y patrimonial sobre el Museo Histórico «Ildefonso Murguía» de la ciudad de Oruro. El trabajo aborda el valor histórico de sus colecciones, su importancia en la preservación de la memoria regional y nacional, y las posibilidades pedagógicas que ofrece como espacio educativo para la enseñanza de la historia en la formación de maestras y maestros.',
    keywords: [
      'Museo Histórico',
      'Ildefonso Murguía',
      'Oruro',
      'Patrimonio cultural',
      'Historia de Bolivia',
    ],
  },
  {
    id: 'ESFM-AMJ-2025-003',
    title: 'Percepción Histórica de la Guerra del Pacífico en la Formación Docente',
    author: 'Albert Alexander Guarachi Ramírez',
    specialty: 'Ciencias Sociales',
    year: 2025,
    documentType: 'Artículo de investigación',
    fileFormat: 'DOCX',
    fileName: 'Percepcion-sobre-la-Guerra-del-Pacifico.docx',
    downloadPath: '/docs/Percepcion-sobre-la-Guerra-del-Pacifico.docx',
    summary:
      'Estudio cuantitativo realizado con 31 estudiantes de la E.S.F.M. Ángel Mendoza Justiniano sobre la persistencia de narrativas míticas, causas geopolíticas y económicas de la Guerra del Pacífico y la viabilidad de un módulo de desmitificación histórica.',
    keywords: [
      'Guerra del Pacífico',
      'Desmitificación histórica',
      'Formación docente',
      'Ciencias Sociales',
      'Geopolítica',
    ],
  },
];

export const INSTITUTIONAL_SPECIALTIES: string[] = [
  'Ciencias Sociales',
  'Comunicación y Lenguajes',
  'Educación Primaria Comunitaria Vocacional',
  'Matemática',
  'Cosmovisiones, Filosofía y Psicología',
  'Ciencias Naturales: Biología - Geografía',
];
