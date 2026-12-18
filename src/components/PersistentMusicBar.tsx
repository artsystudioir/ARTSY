import { Music, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeMusicTrack } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY, formatAudioTimeLocalized } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { SITE_LOGO_AVATAR, type MusicTrack } from '../utils/musicStorage';

interface PersistentMusicBarProps {
  track: MusicTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onOpenMusicView: () => void;
  onCloseBar: () => void;
}

export function PersistentMusicBar({
  track,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onOpenMusicView,
  onCloseBar
}: PersistentMusicBarProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].music;
  const displayTrack = localizeMusicTrack(track, lang);

  const safeDuration =
    Number.isFinite(duration) && duration > 0
      ? duration
      : track.duration && Number.isFinite(track.duration)
        ? track.duration
        : 0;
  const progressPct = safeDuration > 0 ? Math.min(100, (currentTime / safeDuration) * 100) : 0;

  return (
    <div
      role="region"
      aria-label={copy.stickyBarAria}
      data-testid="persistent-music-bar"
      style={{
        backgroundColor: 'var(--art-frame-bg, rgba(234, 224, 193, 0.94))',
        borderColor: 'var(--art-frame-border, #9D9676)'
      }}
      className="sticky top-0 z-40 w-full border-b backdrop-blur-md shadow-sm transition-colors duration-500"
    >
      <div className="max-w-[1040px] mx-auto px-3 sm:px-4 py-2 flex items-center justify-between gap-2 sm:gap-4">
        {/* Track cover, title, artist, and static uploader badge */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenMusicView}
            aria-label={copy.openMusicAria(displayTrack.title)}
            className="flex items-center gap-2.5 min-w-0 text-start group focus:outline-none"
          >
            <div
              style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border shrink-0 shadow-xs bg-black/10"
            >
              <img
                src={resolveAssetUrl(displayTrack.coverUrl)}
                alt={displayTrack.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="min-w-0">
              <div
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="text-xs sm:text-sm font-black truncate"
              >
                {displayTrack.title}
              </div>
              <div
                style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
                className="text-[11px] font-semibold truncate"
              >
                {displayTrack.artist}
              </div>
            </div>
          </button>

          {/* Static uploader attribution only (non-clickable, no profile link) */}
          <div
            aria-label={copy.uploadedByAria(displayTrack.uploaderName)}
            style={{
              backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
              borderColor: 'var(--ui-card-border, #C3B693)',
              color: 'var(--ui-subtext, #6C5F4E)'
            }}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold shrink-0 select-none"
          >
            <span className="w-4 h-4 rounded-full overflow-hidden shrink-0 bg-[#FAF6E8] flex items-center justify-center border border-black/10">
              <img
                src={resolveAssetUrl(displayTrack.uploaderAvatar)}
                alt=""
                className={
                  displayTrack.isBuiltIn || displayTrack.uploaderAvatar === SITE_LOGO_AVATAR
                    ? 'w-[190%] max-w-none translate-y-[2%]'
                    : 'w-full h-full object-cover'
                }
              />
            </span>
            <span>
              {displayTrack.uploadedByAdmin && !displayTrack.isBuiltIn
                ? copy.uploadedByAdmin
                : displayTrack.uploaderName}
            </span>
          </div>
        </div>

        {/* Center/Left: Progress slider on sm+ */}
        <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[260px]">
          <span
            style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
            className="text-[11px] font-bold tabular-nums w-9 text-end shrink-0"
          >
            {formatAudioTimeLocalized(currentTime, lang)}
          </span>
          <input
            type="range"
            min={0}
            max={safeDuration || 100}
            step={0.1}
            value={safeDuration > 0 ? Math.min(currentTime, safeDuration) : 0}
            disabled={safeDuration === 0}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label={copy.seekMiniAria}
            className="w-full accent-[var(--ui-accent)] h-1.5 cursor-pointer"
          />
          <span
            style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
            className="text-[11px] font-bold tabular-nums w-9 text-start shrink-0"
          >
            {formatAudioTimeLocalized(safeDuration, lang)}
          </span>
        </div>

        {/* Transport controls (LTR order so SkipBack = Previous, SkipForward = Next) */}
        <div dir="ltr" className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            aria-label={copy.prevTrackAria}
            style={{ color: 'var(--ui-text-color, #3E352B)' }}
            className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? copy.pauseAria : copy.playAria}
            style={{
              backgroundColor: 'var(--ui-btn-bg, #444D36)',
              color: 'var(--ui-btn-text, #FAF8F0)'
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-sm hover:opacity-95 transition-opacity"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current translate-x-[1px]" />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label={copy.nextTrackAria}
            style={{ color: 'var(--ui-text-color, #3E352B)' }}
            className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Music Section Shortcut & Close Bar */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onOpenMusicView}
            aria-label={copy.musicSectionAria}
            style={{ color: 'var(--ui-accent, #7D938B)' }}
            className="p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            <Music className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={onCloseBar}
            aria-label={copy.closeBarAria}
            style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
            className="p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Slim visual progress indicator on mobile */}
      <div className="sm:hidden w-full h-0.5 bg-black/10 overflow-hidden">
        <div
          style={{
            width: `${progressPct}%`,
            backgroundColor: 'var(--ui-accent, #7D938B)'
          }}
          className="h-full transition-all duration-150"
        />
      </div>
    </div>
  );
}
