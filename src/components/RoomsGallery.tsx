import { useState } from 'react';
import { Maximize2, X, Building2 } from 'lucide-react';
import { SPACE_PHOTOS, type SpacePhoto } from '../data/hostelData';

type FilterCategory = 'all' | 'rooms' | 'mess' | 'study';

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'mess', label: 'Mess' },
  { id: 'study', label: 'Study Room' },
];

export function RoomsGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedPhoto, setSelectedPhoto] = useState<SpacePhoto | null>(null);

  const visiblePhotos =
    activeFilter === 'all'
      ? SPACE_PHOTOS
      : SPACE_PHOTOS.filter((item) => item.category === activeFilter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="rooms" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#EA580C] tracking-wide mb-2">
              Hostel Infrastructure
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B3B75] tracking-tight text-balance">
              Rooms, Dining Mess & Study Facilities
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Inspect our clean, well-maintained residential wings, hygienic stainless-steel dining hall, and quiet library designed for focused academic life.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter hostel spaces"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B3B75] text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visiblePhotos.map((space) => {
            const hasFailed = Boolean(failedImages[space.id]);
            return (
              <article
                key={space.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden group">
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-blue-50 text-slate-600">
                      <Building2 className="w-10 h-10 text-[#0B3B75] mb-3" />
                      <p className="text-base font-semibold text-slate-800">{space.title}</p>
                      <p className="text-sm text-slate-500 mt-1">{space.specs}</p>
                    </div>
                  ) : (
                    <img
                      src={space.imageSrc}
                      alt={`${space.title} at Government Girls Hostel, Karnataka`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(space.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(space)}
                    aria-label={`View larger photo of ${space.title}`}
                    className="absolute bottom-3 right-3 min-h-[40px] px-3.5 py-2 rounded-md bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Photo</span>
                  </button>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span className="text-[#EA580C] font-semibold">{space.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Government Girls Hostel</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{space.title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {space.caption}
                    </p>
                  </div>

                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                    {space.specs}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-[#EA580C]">
                  {selectedPhoto.categoryLabel} · Government Girls Hostel, Karnataka
                </p>
                <h3 className="text-lg font-bold text-slate-900">{selectedPhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-100 aspect-[4/3] max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              {failedImages[selectedPhoto.id] ? (
                <div className="p-8 text-center text-slate-600">
                  <Building2 className="w-12 h-12 mx-auto text-[#0B3B75] mb-3" />
                  <p className="font-semibold">{selectedPhoto.title}</p>
                </div>
              ) : (
                <img
                  src={selectedPhoto.imageSrc}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-slate-900"
                />
              )}
            </div>
            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-slate-700">{selectedPhoto.caption}</p>
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                {selectedPhoto.specs}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
