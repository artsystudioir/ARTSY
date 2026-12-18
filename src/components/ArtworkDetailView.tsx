import { useEffect, useRef, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { getPortraitObjectPosition } from '../data/artists';
import { ARTWORKS } from '../data/artworks';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtwork } from '../i18n/data/artworksEn';
import { UI_COPY } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';
import { LikeButton } from './LikeButton';

const THUMB_BOX_ASPECT = 1.5;

function getCenteredCropTransform(
  posX: number,
  posY: number,
  scale: number,
  coverX = 1,
  coverY = 1
) {
  const maxTx = Math.max(0, 50 - 50 / (scale * coverX));
  const maxTy = Math.max(0, 50 - 50 / (scale * coverY));
  const tx = Math.max(-maxTx, Math.min(maxTx, 50 - posX));
  const ty = Math.max(-maxTy, Math.min(maxTy, 50 - posY));
  return {
    transformOrigin: '50% 50%',
    transform: `scale(${scale}) translate(${tx}%, ${ty}%)`
  };
}

interface ArtworkDetailViewProps {
  artworkId: string;
  onSelectArtwork: (id: string) => void;
  onSelectArtist: (artistId: string) => void;
  isLiked?: boolean;
  onToggleLike?: (artworkId: string) => void;
  likeCount?: number;
  isArchived?: boolean;
  onToggleArchive?: (artworkId: string) => void;
}

export function ArtworkDetailView({
  artworkId,
  onSelectArtwork,
  onSelectArtist,
  isLiked = false,
  onToggleLike = () => {},
  likeCount,
  isArchived = false,
  onToggleArchive = () => {}
}: ArtworkDetailViewProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].detail;

  const idx = Math.max(
    0,
    ARTWORKS.findIndex((a) => a.id === artworkId)
  );
  const art = localizeArtwork(ARTWORKS[idx], lang);
  const [activeCrop, setActiveCrop] = useState<number | null>(null);
  const [imgAspect, setImgAspect] = useState<number>(1.33);
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setActiveCrop(null);
    const imgEl = heroImgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
      setImgAspect(imgEl.naturalWidth / imgEl.naturalHeight);
    }
  }, [art.id]);

  const handlePrev = () => {
    soundEngine.playTap();
    setActiveCrop(null);
    const prevIdx = (idx - 1 + ARTWORKS.length) % ARTWORKS.length;
    onSelectArtwork(ARTWORKS[prevIdx].id);
  };

  const handleNext = () => {
    soundEngine.playTap();
    setActiveCrop(null);
    const nextIdx = (idx + 1) % ARTWORKS.length;
    onSelectArtwork(ARTWORKS[nextIdx].id);
  };

  const selectedCropData = activeCrop !== null ? art.crops[activeCrop] : null;
  const isWideForThumb = imgAspect >= THUMB_BOX_ASPECT;
  const thumbCoverX = isWideForThumb ? imgAspect / THUMB_BOX_ASPECT : 1;
  const thumbCoverY = isWideForThumb ? 1 : THUMB_BOX_ASPECT / imgAspect;

  const artImageUrl = resolveAssetUrl(art.image);

  const handleDownloadArtwork = async () => {
    soundEngine.playTap();
    try {
      const response = await fetch(artImageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `artsy-${art.id}.jpg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch {
      const a = document.createElement('a');
      a.href = artImageUrl;
      a.download = `${art.title}.jpg`;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleToggleArchive = () => {
    soundEngine.playTap();
    onToggleArchive(art.id);
  };

  return (
    <div className="max-w-[820px] mx-auto px-4 pt-4 pb-8">
      <article
        style={{
          backgroundColor: 'var(--art-frame-bg, rgba(223, 217, 181, 0.78))',
          borderColor: 'var(--art-frame-border, #C3B693)'
        }}
        className="border rounded-[26px] overflow-hidden shadow-sm backdrop-blur-[2px] transition-colors duration-1000"
      >
        {/* Top Hero Image & Navigation Arrows (matching page_explain_art_bbaf7106.jpg) */}
        <div ref={heroContainerRef} className="p-5 sm:p-8 pb-6 bg-[#EFE3C2]/40">
          <div className="flex items-center justify-between gap-2 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={copy.prevArtAria}
              className="p-2 rounded-full text-[#4D4438] hover:bg-[#DFD9B5] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronRight className="w-8 h-8" strokeWidth={2.6} />
              ) : (
                <ChevronLeft className="w-8 h-8" strokeWidth={2.6} />
              )}
            </button>

            <div className="flex-1 flex items-center justify-center min-w-0">
              <div className="relative inline-flex items-center justify-center max-w-full rounded-[14px] overflow-hidden border border-[#C7BA97] shadow-md bg-[#E8DCC0]">
                <LikeButton
                  artworkId={art.id}
                  artworkTitle={art.title}
                  isLiked={isLiked}
                  onToggleLike={onToggleLike}
                  likeCount={likeCount}
                  variant="floating"
                  className="absolute top-3 right-3 z-20"
                />
                <img
                  ref={heroImgRef}
                  src={artImageUrl}
                  alt={art.title}
                  onLoad={(e) => {
                    const { naturalWidth, naturalHeight } = e.currentTarget;
                    if (naturalWidth > 0 && naturalHeight > 0) {
                      setImgAspect(naturalWidth / naturalHeight);
                    }
                  }}
                  style={
                    selectedCropData
                      ? getCenteredCropTransform(
                          selectedCropData.posX,
                          selectedCropData.posY,
                          selectedCropData.scale
                        )
                      : undefined
                  }
                  className="block max-w-full max-h-[340px] sm:max-h-[430px] w-auto h-auto transition-transform duration-500 ease-out"
                />
                {selectedCropData && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setActiveCrop(null);
                    }}
                    className={`absolute bottom-3 ${
                      isRtl ? 'left-3' : 'right-3'
                    } px-3 py-1 rounded-full bg-[#3E352B]/85 text-[#F5E9C7] text-xs font-bold hover:bg-[#3E352B]`}
                  >
                    {copy.showFullPainting}
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={copy.nextArtAria}
              className="p-2 rounded-full text-[#4D4438] hover:bg-[#DFD9B5] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronLeft className="w-8 h-8" strokeWidth={2.6} />
              ) : (
                <ChevronRight className="w-8 h-8" strokeWidth={2.6} />
              )}
            </button>
          </div>

          {/* Title, Artist · Year, and Actions + Metadata Pills */}
          <div className="text-center mt-5">
            <h1 className="text-3xl font-black text-[#3E352B]">{art.title}</h1>
            <p className="text-base font-bold text-[#5E5242] mt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onSelectArtist(art.artistId);
                }}
                className="underline decoration-[#9D9676] underline-offset-4 hover:text-[#1E2C5E] transition-colors"
              >
                {art.artist}
              </button>
              <span className="mx-2">·</span>
              {art.year}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-4">
              <LikeButton
                artworkId={art.id}
                artworkTitle={art.title}
                isLiked={isLiked}
                onToggleLike={onToggleLike}
                likeCount={likeCount}
                variant="pill"
              />

              <button
                type="button"
                onClick={handleToggleArchive}
                aria-label={
                  isArchived
                    ? copy.removeArchiveAria(art.title)
                    : copy.addArchiveAria(art.title)
                }
                aria-pressed={isArchived}
                style={{
                  backgroundColor: isArchived ? 'var(--ui-accent, #444D36)' : 'var(--ui-card-bg, #DFD9B5)',
                  borderColor: isArchived ? 'transparent' : 'var(--ui-card-border, #C3B693)',
                  color: isArchived ? '#FFFFFF' : 'var(--ui-text-color, #3E352B)'
                }}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 hover:scale-[1.03] active:scale-95 shadow-xs"
              >
                <Bookmark
                  className={`w-4 h-4 ${isArchived ? 'fill-white text-white' : 'text-current'}`}
                  strokeWidth={2.2}
                />
                <span>{isArchived ? copy.inArchive : copy.addToArchive}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadArtwork}
                aria-label={copy.downloadAria(art.title)}
                style={{
                  backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                  borderColor: 'var(--ui-card-border, #C3B693)',
                  color: 'var(--ui-text-color, #3E352B)'
                }}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200 hover:scale-[1.03] active:scale-95 shadow-xs"
              >
                <Download className="w-4 h-4" strokeWidth={2.2} />
                <span>{copy.downloadLabel}</span>
              </button>

              <span className="px-4 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B]">
                {art.movement}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B]">
                {art.medium}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#D9CEB2] border border-[#B5A888] text-xs font-bold text-[#3E352B]" dir="ltr">
                {art.museum}
              </span>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#C4B793]" />

        {/* Curated Historical Narrative */}
        <div className="p-6 sm:px-10 sm:py-7 bg-[#F5E9C7]/85 space-y-3 text-sm sm:text-[15px] leading-[1.9] text-[#3E352B] text-justify">
          {art.paragraphs.map((para, pIdx) => (
            <p key={pIdx}>{para}</p>
          ))}
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#C4B793]" />

        {/* A Closer Look (نگاهی دقیق‌تر) - 3 genuine zoomed regions */}
        <div className="p-6 sm:px-10 sm:py-7 bg-[#EFE3C2]/70">
          <h2 className="text-xl font-black text-[#3E352B] mb-4">{copy.closerLookHeading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {art.crops.map((crop, cIdx) => {
              const isSelected = activeCrop === cIdx;
              const thumbScale = isWideForThumb
                ? crop.scale
                : Math.max(1.25, crop.scale / Math.sqrt(thumbCoverY));
              return (
                <button
                  key={`${art.id}-crop-${cIdx}`}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    const nextCrop = isSelected ? null : cIdx;
                    setActiveCrop(nextCrop);
                    if (nextCrop !== null) {
                      heroContainerRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                      });
                    }
                  }}
                  className={`group rounded-[12px] overflow-hidden border-2 text-start transition-all ${
                    isSelected
                      ? 'border-[#444D36] ring-2 ring-[#444D36]/30'
                      : 'border-[#D9CEB2] hover:border-[#9D9676]'
                  }`}
                >
                  <div className="w-full aspect-[3/2] overflow-hidden bg-[#D5C9A8] flex items-center justify-center">
                    <img
                      src={artImageUrl}
                      alt={crop.title}
                      style={getCenteredCropTransform(
                        crop.posX,
                        crop.posY,
                        thumbScale,
                        thumbCoverX,
                        thumbCoverY
                      )}
                      className={`${
                        isWideForThumb ? 'h-full w-auto' : 'w-full h-auto'
                      } max-w-none shrink-0 group-hover:brightness-105 transition-all`}
                    />
                  </div>
                  <div className="px-3 py-2 bg-[#E5DAB9] text-xs font-bold text-[#3E352B]">
                    {crop.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Artist Bio Strip matching mockup (links to dedicated Artist Profile) */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onSelectArtist(art.artistId);
          }}
          aria-label={copy.viewProfileAria(art.artist)}
          className="w-full text-start bg-[#CFC4A3] hover:bg-[#C6BA96] border-t border-[#B9AD8A] px-6 sm:px-10 py-4 flex items-center gap-4 transition-colors group"
        >
          <img
            src={resolveAssetUrl(art.artistAvatar)}
            alt={art.artist}
            style={{ objectPosition: getPortraitObjectPosition(art.artistId) }}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#EFE6CA] shrink-0 shadow-xs"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-black text-[#3E352B] group-hover:text-[#1E2C5E] transition-colors">
                {art.artist}
              </h3>
              <span className="text-xs font-extrabold text-[#444D36] shrink-0">
                {copy.profileAndWorks}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#4E4436] leading-relaxed">{art.artistBio}</p>
          </div>
        </button>
      </article>
    </div>
  );
}
