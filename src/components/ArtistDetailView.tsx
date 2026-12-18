import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ARTISTS, getNotableWorkCardPosition, getPortraitObjectPosition, type ArtistNotableWork } from '../data/artists';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtist } from '../i18n/data/artistsEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';
import { LikeButton } from './LikeButton';

interface ArtistDetailViewProps {
  artistId: string;
  onSelectArtist: (artistId: string) => void;
  onSelectArtwork: (artworkId: string) => void;
  onBackToArtists: () => void;
  isLiked?: (artworkId: string) => boolean;
  onToggleLike?: (artworkId: string) => void;
}

export function ArtistDetailView({
  artistId,
  onSelectArtist,
  onSelectArtwork,
  onBackToArtists,
  isLiked = () => false,
  onToggleLike = () => {}
}: ArtistDetailViewProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].artistDetail;

  const idx = Math.max(
    0,
    ARTISTS.findIndex((a) => a.id === artistId)
  );
  const artist = localizeArtist(ARTISTS[idx], lang);
  const [previewWorkId, setPreviewWorkId] = useState<string | null>(null);
  const previewWork = previewWorkId
    ? artist.works.find((w) => w.id === previewWorkId) ?? null
    : null;

  const handlePrev = () => {
    soundEngine.playTap();
    setPreviewWorkId(null);
    const prevIdx = (idx - 1 + ARTISTS.length) % ARTISTS.length;
    onSelectArtist(ARTISTS[prevIdx].id);
  };

  const handleNext = () => {
    soundEngine.playTap();
    setPreviewWorkId(null);
    const nextIdx = (idx + 1) % ARTISTS.length;
    onSelectArtist(ARTISTS[nextIdx].id);
  };

  const handleOpenWork = (work: ArtistNotableWork) => {
    soundEngine.playTap();
    if (work.artworkId) {
      onSelectArtwork(work.artworkId);
    } else {
      setPreviewWorkId(work.id);
    }
  };

  return (
    <div className="max-w-[820px] mx-auto px-4 pt-4 pb-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBackToArtists();
          }}
          className="text-xs sm:text-sm font-bold text-[#6C5E4D] hover:text-[#3E352B] flex items-center gap-1 transition-colors"
        >
          <span aria-hidden="true">{UI_COPY[lang].arrowBack}</span>
          <span>{copy.backToArtists}</span>
        </button>

        <span className="text-xs font-bold text-[#7A6D59] tabular-nums">
          {copy.counter(formatNumber(idx + 1, lang), formatNumber(ARTISTS.length, lang))}
        </span>
      </div>

      <article className="bg-[#DFD9B5]/65 border border-[#C3B693] rounded-[26px] overflow-hidden shadow-sm">
        {/* Top Hero Portrait & Prev/Next Arrows matching ArtworkDetailView */}
        <div className="p-5 sm:p-8 pb-6 bg-[#EFE3C2]/70">
          <div className="text-center mb-4">
            <span className="inline-block px-4 py-1 rounded-full bg-[#DFD9B5] border border-[#B5A888] text-xs font-extrabold text-[#444D36]">
              {copy.styleBadge(artist.movement)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={copy.prevAria}
              className="p-2 rounded-full text-[#4D4438] hover:bg-[#DFD9B5] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronRight className="w-8 h-8" strokeWidth={2.6} />
              ) : (
                <ChevronLeft className="w-8 h-8" strokeWidth={2.6} />
              )}
            </button>

            <div className="w-[210px] sm:w-[240px] h-[250px] sm:h-[285px] mx-auto rounded-[18px] overflow-hidden border-2 border-[#C7BA97] shadow-md bg-[#E8DCC0]">
              <img
                src={resolveAssetUrl(artist.portrait)}
                alt={artist.name}
                style={{ objectPosition: getPortraitObjectPosition(artist.id) }}
                className="w-full h-full object-cover"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={copy.nextAria}
              className="p-2 rounded-full text-[#4D4438] hover:bg-[#DFD9B5] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronLeft className="w-8 h-8" strokeWidth={2.6} />
              ) : (
                <ChevronRight className="w-8 h-8" strokeWidth={2.6} />
              )}
            </button>
          </div>

          <div className="text-center mt-5">
            <h1 className="text-3xl font-black text-[#3E352B]">{artist.name}</h1>
            {lang === 'fa' && (
              <p className="text-sm font-bold text-[#6C5F4E] mt-1" dir="ltr">
                {artist.englishName}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
              <span className="px-5 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B]">
                {artist.origin}
              </span>
              <span className="px-5 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B]">
                {artist.movement}
              </span>
              <span className="px-5 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B] tabular-nums">
                {artist.lifespan}
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C4B793]" />

        {/* Biography */}
        <div className="p-6 sm:px-10 sm:py-7 bg-[#F5E9C7]/85 space-y-3 text-sm sm:text-[15px] leading-[1.9] text-[#3E352B] text-justify">
          <h2 className="text-xl font-black text-[#3E352B] mb-2">{copy.bioHeading}</h2>
          {artist.biography.map((para, pIdx) => (
            <p key={pIdx}>{para}</p>
          ))}
        </div>

        <div className="border-t border-[#C4B793]" />

        {/* Artist Notable Works List */}
        <div className="p-6 sm:px-10 sm:py-7 bg-[#EFE3C2]/70">
          <h2 className="text-xl font-black text-[#3E352B] mb-4">
            {copy.worksHeading(artist.name)}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {artist.works.map((work) => (
              <div
                key={work.id}
                className="relative group bg-[#EAE0C1] border border-[#C3B693] rounded-[14px] overflow-hidden text-start flex flex-col hover:-translate-y-0.5 hover:border-[#444D36] hover:shadow-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => handleOpenWork(work)}
                  className="w-full text-start flex flex-col focus:outline-none flex-1"
                >
                  <div className="w-full h-[160px] overflow-hidden bg-[#D5C9A8]">
                    <img
                      src={resolveAssetUrl(work.image)}
                      alt={work.title}
                      style={{ objectPosition: getNotableWorkCardPosition(work.id) }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-[#3E352B] group-hover:text-[#1E2C5E] transition-colors">
                        {work.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-[#6C5F4E] mt-0.5 tabular-nums">
                        {work.year} · {work.medium}
                      </p>
                    </div>
                    <p className="text-xs text-[#4E4436] leading-relaxed line-clamp-2">
                      {work.description.split('\n\n')[0]}
                    </p>
                    <div className="text-[11px] font-bold text-[#444D36] pt-1">
                      {work.artworkId ? copy.readFullStory : copy.readDetails}
                    </div>
                  </div>
                </button>
                {work.artworkId && (
                  <LikeButton
                    artworkId={work.artworkId}
                    artworkTitle={work.title}
                    isLiked={isLiked(work.artworkId)}
                    onToggleLike={onToggleLike}
                    variant="floating"
                    className="absolute top-2.5 right-2.5 z-10 scale-90"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Work Detail Modal for works not separately listed in ArtworkDetailView */}
      {previewWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setPreviewWorkId(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto bg-[#F5E9C7] border-2 border-[#9D9676] rounded-[24px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setPreviewWorkId(null);
              }}
              aria-label={copy.closePreviewAria}
              className={`sticky top-3 ${
                isRtl ? 'float-left ml-3' : 'float-right mr-3'
              } mt-3 z-10 p-1.5 rounded-full bg-[#F5E9C7]/95 text-[#3E352B] hover:bg-[#DFD9B5] shadow-xs`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full bg-[#EFE3C2] p-4 pb-2 flex items-center justify-center">
              <div className="inline-flex rounded-[12px] overflow-hidden border border-[#C7BA97] shadow-sm bg-[#E8DCC0]">
                <img
                  src={resolveAssetUrl(previewWork.image)}
                  alt={previewWork.title}
                  className="block max-w-full max-h-[320px] sm:max-h-[360px] w-auto h-auto"
                />
              </div>
            </div>

            <div className="p-5 sm:p-6 text-start space-y-2.5">
              <h3 id="work-preview-title" className="text-xl font-black text-[#3E352B]">
                {previewWork.title}
              </h3>
              <p className="text-xs font-bold text-[#6C5F4E]">
                {artist.name} · {previewWork.year} · {previewWork.medium}
              </p>
              <p className="text-xs font-semibold text-[#5E5242]" dir="ltr">
                {previewWork.museum}
              </p>
              <div className="space-y-2.5 pt-1 text-sm text-[#3E352B] leading-[1.85] text-justify">
                {previewWork.description.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
