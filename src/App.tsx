import { useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AreasSection } from './components/AreasSection';
import { CatalogSection, type SortOption } from './components/CatalogSection';
import { DocumentModal } from './components/DocumentModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { documentsData, type AcademicDocument } from './data/documentsData';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('year-desc');
  const [activeDocument, setActiveDocument] =
    useState<AcademicDocument | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const specialties = useMemo(() => {
    const unique = new Set(documentsData.map((doc) => doc.specialty));
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'es'));
  }, []);

  const years = useMemo(() => {
    const unique = new Set(documentsData.map((doc) => doc.year));
    return Array.from(unique).sort((a, b) => b - a);
  }, []);

  const yearRangeLabel = useMemo(() => {
    if (years.length === 0) return '—';
    const minYear = years[years.length - 1];
    const maxYear = years[0];
    return minYear === maxYear ? String(maxYear) : `${minYear}–${maxYear}`;
  }, [years]);

  const filteredDocuments = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery.trim());

    const filtered = documentsData.filter((doc) => {
      if (
        selectedSpecialty !== 'all' &&
        doc.specialty !== selectedSpecialty
      ) {
        return false;
      }

      if (selectedYear !== 'all' && String(doc.year) !== selectedYear) {
        return false;
      }

      if (!normalizedQuery) return true;

      const searchableText = normalizeText(
        [
          doc.title,
          doc.author,
          doc.specialty,
          doc.summary,
          doc.documentType ?? '',
          ...(doc.keywords ?? []),
        ].join(' ')
      );

      return searchableText.includes(normalizedQuery);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title, 'es');
      }
      if (sortBy === 'author-asc') {
        return a.author.localeCompare(b.author, 'es');
      }
      if (b.year !== a.year) {
        return b.year - a.year;
      }
      return a.title.localeCompare(b.title, 'es');
    });
  }, [searchQuery, selectedSpecialty, selectedYear, sortBy]);

  const scrollToCatalog = (focusSearch = false) => {
    const catalogElement = document.getElementById('catalogo');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusSearch) {
      window.setTimeout(() => {
        searchInputRef.current?.focus({ preventScroll: true });
      }, 250);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSpecialty('all');
    setSelectedYear('all');
    setSortBy('year-desc');
  };

  const handleSelectAreaFromSection = (specialty: string) => {
    setSelectedSpecialty(specialty);
    scrollToCatalog(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F3] text-stone-900">
      <Header onExploreClick={() => scrollToCatalog(true)} />

      <main className="flex-1">
        <Hero
          totalDocuments={documentsData.length}
          totalSpecialties={specialties.length}
          yearRangeLabel={yearRangeLabel}
          onConsultCatalog={() => scrollToCatalog(true)}
        />

        <CatalogSection
          documents={filteredDocuments}
          totalCount={documentsData.length}
          specialties={specialties}
          years={years}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSpecialty={selectedSpecialty}
          onSpecialtyChange={setSelectedSpecialty}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectDocument={setActiveDocument}
          searchInputRef={searchInputRef}
        />

        <AreasSection
          documents={documentsData}
          onSelectSpecialty={handleSelectAreaFromSection}
        />

        <AboutSection />
      </main>

      <Footer />

      <DocumentModal
        document={activeDocument}
        onClose={() => setActiveDocument(null)}
      />
    </div>
  );
}
