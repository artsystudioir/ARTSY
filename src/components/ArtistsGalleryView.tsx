import { useState } from 'react';
import { ARTISTS, getPortraitObjectPosition } from '../data/artists';
import { SURREALISM_MOVEMENT, MINIATURE_MOVEMENT } from '../data/movements';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtist } from '../i18n/data/artistsEn';
import { localizeMovement } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

interface ArtistsGalleryViewProps {
  onSelectArtist: (artistId: string) => void;
}

const MOVEMENT_FILTER_IDS = [
  'all',
  'miniature',
  'renaissance',
  'baroque',
  'romantic_real',
  'modern',
  'surrealism'
] as const;

type MovementFilterId = (typeof MOVEMENT_FILTER_IDS)[number];

function matchesMovementFilter(movement: string, filter: MovementFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'miniature') {
    return movement.includes('نگارگری');
  }
  if (filter === 'renaissance') {
    return movement.includes('رنسانس');
  }
  if (filter === 'baroque') {
    return movement.includes('باروک') || movement.includes('نئوکلاسیسیسم');
  }
  if (filter === 'romantic_real') {
    return movement.includes('رمانتیسیسم') || movement.includes('رئالیسم');
  }
  if (filter === 'surrealism') {
    return movement.includes('سوررئالیسم');
  }
  return (
    movement.includes('امپرسیونیسم') ||
    movement.includes('اکسپرسیونیسم') ||
    movement.includes('مدرن') ||
    movement.includes('کوبیسم') ||
    movement.includes('فوویسم') ||
    movement.includes('فوتوریسم') ||
    movement.includes('دادائیسم') ||
    movement.includes('پاپ‌آرت') ||
    movement.includes('مینیمالیسم') ||
    movement.includes('سوررئالیسم') ||
    movement.includes('آرت نوو') ||
    movement.includes('اوکی‌یوئه')
  );
}

export function ArtistsGalleryView({ onSelectArtist }: ArtistsGalleryViewProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].artistsGallery;

  const [filter, setFilter] = useState<MovementFilterId>('all');

  const filteredArtists = ARTISTS
    .filter((a) => matchesMovementFilter(a.movement, filter))
    .map((a) => localizeArtist(a, lang));

  const surrealismMov = localizeMovement(SURREALISM_MOVEMENT, lang);
  const miniatureMov = localizeMovement(MINIATURE_MOVEMENT, lang);

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-4 pb-10">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-black text-[#3E352B]">{copy.title}</h1>
        <p className="text-sm text-[#6C5F4E] mt-1">
          {copy.subtitle(formatNumber(ARTISTS.length, lang))}
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label={copy.filterAria}
        >
          {MOVEMENT_FILTER_IDS.map((filterId) => (
            <button
              key={filterId}
              type="button"
              role="tab"
              aria-selected={filter === filterId}
              onClick={() => {
                soundEngine.playTap();
                setFilter(filterId);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                filter === filterId
                  ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] border-[var(--ui-btn-bg)]'
                  : 'bg-[var(--ui-card-bg)] text-[var(--ui-text-color)] border-[var(--ui-card-border)] hover:opacity-90'
              }`}
            >
              {copy.filters[filterId]}
            </button>
          ))}
        </div>
      </div>

      {filter === 'surrealism' && (
        <section
          aria-label={copy.surrealismAria}
          style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
          className="mb-5 border rounded-[22px] p-5 text-start space-y-2.5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 style={{ color: 'var(--ui-text-color)' }} className="text-lg font-black">{surrealismMov.title}</h2>
            <span
              style={{ backgroundColor: 'var(--art-frame-bg)', borderColor: 'var(--art-frame-border)', color: 'var(--ui-accent)' }}
              className="text-xs font-bold px-3 py-1 rounded-full border"
            >
              {surrealismMov.era}
            </span>
          </div>
          <p style={{ color: 'var(--ui-subtext)' }} className="text-xs sm:text-sm leading-relaxed">
            {surrealismMov.summary}
          </p>
        </section>
      )}

      {filter === 'miniature' && (
        <section
          aria-label={copy.miniatureAria}
          style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
          className="mb-5 border rounded-[22px] p-5 text-start space-y-2.5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 style={{ color: 'var(--ui-text-color)' }} className="text-lg font-black">{miniatureMov.title}</h2>
            <span
              style={{ backgroundColor: 'var(--art-frame-bg)', borderColor: 'var(--art-frame-border)', color: 'var(--ui-accent)' }}
              className="text-xs font-bold px-3 py-1 rounded-full border"
            >
              {miniatureMov.era}
            </span>
          </div>
          <p style={{ color: 'var(--ui-subtext)' }} className="text-xs sm:text-sm leading-relaxed">
            {miniatureMov.summary}
          </p>
        </section>
      )}

      <div
        style={{ backgroundColor: 'var(--art-frame-bg)', borderColor: 'var(--art-frame-border)' }}
        className="border rounded-[24px] p-5 sm:p-6 transition-colors duration-1000 backdrop-blur-[2px]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredArtists.map((artist) => (
            <button
              key={artist.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onSelectArtist(artist.id);
              }}
              style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
              className="group border rounded-[18px] overflow-hidden text-start flex flex-col hover:-translate-y-1 hover:shadow-md transition-all"
            >
              <div
                style={{
                  backgroundColor: 'var(--art-frame-bg)',
                  borderColor: 'var(--ui-card-border)',
                  color: 'var(--ui-accent)'
                }}
                className="w-full px-4 py-1.5 border-b text-[11px] font-extrabold flex items-center justify-between gap-2"
              >
                <span className="truncate">{artist.movement}</span>
                <span
                  style={{ color: 'var(--ui-subtext)' }}
                  className="text-[10px] font-semibold shrink-0"
                >
                  {artist.origin}
                </span>
              </div>

              <div style={{ borderColor: 'var(--ui-card-border)' }} className="p-4 flex items-center gap-3.5 border-b">
                <img
                  src={resolveAssetUrl(artist.portrait)}
                  alt={artist.name}
                  style={{ objectPosition: getPortraitObjectPosition(artist.id), borderColor: 'var(--ui-card-border)' }}
                  className="w-18 h-18 rounded-full object-cover border-2 shrink-0 shadow-xs group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0 flex-1">
                  <h2 style={{ color: 'var(--ui-text-color)' }} className="text-base font-black truncate">
                    {artist.name}
                  </h2>
                  {lang === 'fa' && (
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-[11px] font-semibold truncate" dir="ltr">
                      {artist.englishName}
                    </p>
                  )}
                  <p style={{ color: 'var(--ui-subtext)' }} className="text-xs font-bold mt-0.5 tabular-nums">
                    {artist.lifespan}
                  </p>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed line-clamp-2">
                  {artist.summary}
                </p>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    style={{ backgroundColor: 'var(--art-frame-bg)', borderColor: 'var(--art-frame-border)', color: 'var(--ui-text-color)' }}
                    className="px-2.5 py-1 rounded-full border text-[11px] font-bold truncate"
                  >
                    {artist.movement}
                  </span>
                  <span style={{ color: 'var(--ui-accent)' }} className="text-[11px] font-extrabold shrink-0">
                    {copy.worksCount(formatNumber(artist.works.length, lang))}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
