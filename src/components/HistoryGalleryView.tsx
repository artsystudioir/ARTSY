import { useState } from 'react';
import { ARTWORKS, getArtworkCardPosition } from '../data/artworks';
import {
  SURREALISM_MOVEMENT,
  MODERN_ART_MOVEMENT,
  IMPRESSIONISM_MOVEMENT,
  RENAISSANCE_MOVEMENT,
  BAROQUE_MOVEMENT,
  type ArtMovementInfo
} from '../data/movements';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtwork } from '../i18n/data/artworksEn';
import { localizeMovement } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';
import { LikeButton } from './LikeButton';

interface HistoryGalleryViewProps {
  onSelectArtwork: (id: string) => void;
  isLiked?: (artworkId: string) => boolean;
  onToggleLike?: (artworkId: string) => void;
}

const HISTORY_STYLE_FILTER_IDS = [
  'all',
  'renaissance',
  'baroque_classic',
  'impressionism',
  'modern_art',
  'surrealism'
] as const;

type HistoryStyleFilterId = (typeof HISTORY_STYLE_FILTER_IDS)[number];

function matchesHistoryStyle(movement: string, filter: HistoryStyleFilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'renaissance') return movement.includes('رنسانس');
  if (filter === 'baroque_classic') {
    return movement.includes('باروک') || movement.includes('نئوکلاسیسیسم');
  }
  if (filter === 'impressionism') return movement.includes('امپرسیونیسم');
  if (filter === 'modern_art') {
    return (
      movement.includes('مدرن') ||
      movement.includes('کوبیسم') ||
      movement.includes('فوویسم') ||
      movement.includes('اکسپرسیونیسم') ||
      movement.includes('انتزاع') ||
      movement.includes('نئوپلاستیسیسم')
    );
  }
  if (filter === 'surrealism') return movement.includes('سوررئالیسم');
  return (
    movement.includes('رمانتیسیسم') ||
    movement.includes('رئالیسم') ||
    movement.includes('آرت نوو') ||
    movement.includes('اوکی‌یوئه')
  );
}

const MOVEMENTS_MAP: Record<string, ArtMovementInfo> = {
  modern_art: MODERN_ART_MOVEMENT,
  impressionism: IMPRESSIONISM_MOVEMENT,
  renaissance: RENAISSANCE_MOVEMENT,
  baroque_classic: BAROQUE_MOVEMENT,
  surrealism: SURREALISM_MOVEMENT
};

export function HistoryGalleryView({
  onSelectArtwork,
  isLiked = () => false,
  onToggleLike = () => {}
}: HistoryGalleryViewProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].history;

  const [filter, setFilter] = useState<HistoryStyleFilterId>('all');

  // Filter using base Persian movement strings first, then localize for display
  const visibleArtworks = ARTWORKS
    .filter((art) => matchesHistoryStyle(art.movement, filter))
    .map((art) => localizeArtwork(art, lang));

  const rawActiveMovementInfo = MOVEMENTS_MAP[filter];
  const activeMovementInfo = rawActiveMovementInfo
    ? localizeMovement(rawActiveMovementInfo, lang)
    : undefined;

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-4 pb-10">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-black text-[#3E352B]">{copy.title}</h1>
        <p className="text-sm text-[#6C5F4E] mt-1">{copy.subtitle}</p>

        <div
          className="flex flex-wrap items-center justify-center gap-2 mt-4"
          role="tablist"
          aria-label={copy.filterAria}
        >
          {HISTORY_STYLE_FILTER_IDS.map((filterId) => (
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
                  : 'bg-[#DFD9B5] text-[#4D4438] border-[#A89B7C] hover:bg-[#D2C3A0]'
              }`}
            >
              {copy.filters[filterId]}
            </button>
          ))}
        </div>
      </div>

      {filter === 'all' && (
        <div className="space-y-3 mb-6">
          {[
            MODERN_ART_MOVEMENT,
            IMPRESSIONISM_MOVEMENT,
            RENAISSANCE_MOVEMENT,
            BAROQUE_MOVEMENT,
            SURREALISM_MOVEMENT
          ].map((baseMov) => {
            const mov = localizeMovement(baseMov, lang);
            return (
              <div
                key={mov.id}
                className="bg-[#EAE0C1] border border-[#9D9676] rounded-[22px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
              >
                <div className="text-start space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-black text-[#3E352B]">{mov.title}</h2>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#DFD9B5] border border-[#C3B693] text-[#444D36]">
                      {mov.era}
                    </span>
                  </div>
                  <p className="text-xs text-[#4E4436] leading-relaxed">{mov.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setFilter((mov.id === 'baroque' ? 'baroque_classic' : mov.id) as HistoryStyleFilterId);
                  }}
                  style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                  className="px-4 py-2 rounded-full text-xs font-bold transition-colors shrink-0"
                >
                  {copy.exploreMovement(lang === 'fa' ? mov.englishTitle : mov.title)}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeMovementInfo && (
        <section
          aria-label={copy.movementAria(activeMovementInfo.title)}
          className="mb-6 bg-[#EAE0C1] border border-[#9D9676] rounded-[24px] p-5 sm:p-6 text-start space-y-4 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C3B693] pb-3">
            <div>
              <h2 className="text-xl font-black text-[#3E352B]">{activeMovementInfo.title}</h2>
              <p className="text-xs font-semibold text-[#6C5F4E] mt-0.5">
                {activeMovementInfo.founder}
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#DFD9B5] border border-[#C3B693] text-[#444D36]">
              {activeMovementInfo.era}
            </span>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-[#3E352B] leading-[1.9]">
            {activeMovementInfo.history.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {activeMovementInfo.characteristics.map((item) => (
              <div
                key={item.title}
                className="bg-[#DFD9B5] border border-[#C3B693] rounded-[16px] p-3.5 shadow-xs"
              >
                <h3 className="text-xs sm:text-sm font-black text-[#444D36] mb-1">{item.title}</h3>
                <p className="text-xs text-[#4E4436] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div
        style={{
          backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="border rounded-[24px] p-5 sm:p-6 backdrop-blur-[2px] transition-colors duration-1000"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleArtworks.map((art) => (
            <div
              key={art.id}
              className="relative group bg-[#EAE0C1] border border-[#C3B693] rounded-[16px] overflow-hidden text-center hover:-translate-y-1 hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onSelectArtwork(art.id);
                }}
                className="w-full text-center focus:outline-none block"
              >
                <div className="w-full h-48 overflow-hidden bg-[#D5C9A8]">
                  <img
                    src={resolveAssetUrl(art.image)}
                    alt={art.title}
                    style={{ objectPosition: getArtworkCardPosition(art.id) }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <h2 className="text-base font-extrabold text-[#3E352B]">{art.title}</h2>
                  <p className="text-xs font-semibold text-[#5E5242] mt-0.5">
                    {art.artist} · {art.year}
                  </p>
                  <p className="text-[11px] text-[#7A6D59] mt-1">{art.movement}</p>
                </div>
              </button>
              <LikeButton
                artworkId={art.id}
                artworkTitle={art.title}
                isLiked={isLiked(art.id)}
                onToggleLike={onToggleLike}
                variant="floating"
                className="absolute top-2.5 right-2.5 z-10"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
