import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  History,
  Layers,
  Users,
  X
} from 'lucide-react';
import { ARTISTS, getPortraitObjectPosition } from '../data/artists';
import {
  ART_STYLES,
  type ArtStyleEntry,
  type StyleArtistProfile
} from '../data/artStyles';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtStyle } from '../i18n/data/artStylesEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

interface ArtStylesViewProps {
  initialStyleId?: string;
  onSelectArtist: (artistId: string) => void;
}

function getArtistMonogram(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1);
  return `${parts[0].slice(0, 1)}‌${parts[parts.length - 1].slice(0, 1)}`;
}

function StyleArtistProfileModal({
  artistProfile,
  styleName,
  onClose
}: {
  artistProfile: StyleArtistProfile;
  styleName: string;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].stylesView;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`style-artist-modal-title-${artistProfile.id}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto border rounded-[24px] p-5 sm:p-7 space-y-5 shadow-2xl"
      >
        {/* Header */}
        <div
          style={{ borderColor: 'var(--ui-card-border)' }}
          className="flex items-start justify-between gap-4 pb-4 border-b"
        >
          <div className="flex items-center gap-4 min-w-0">
            {artistProfile.portrait ? (
              <img
                src={resolveAssetUrl(artistProfile.portrait)}
                alt={artistProfile.name}
                style={{
                  objectPosition: artistProfile.portraitPosition || 'center 20%',
                  borderColor: 'var(--ui-card-border)'
                }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 shrink-0 shadow-sm"
              />
            ) : (
              <div
                style={{
                  backgroundColor: 'var(--ui-card-bg)',
                  borderColor: 'var(--ui-card-border)',
                  color: 'var(--ui-accent)'
                }}
                className="w-20 h-20 rounded-full border-2 flex items-center justify-center shrink-0 text-xl font-black"
                aria-hidden="true"
              >
                {getArtistMonogram(artistProfile.name)}
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id={`style-artist-modal-title-${artistProfile.id}`}
                  style={{ color: 'var(--ui-text-color)' }}
                  className="text-xl sm:text-2xl font-black"
                >
                  {artistProfile.name}
                </h2>
                <span
                  style={{
                    backgroundColor: 'var(--ui-card-bg)',
                    borderColor: 'var(--ui-card-border)',
                    color: 'var(--ui-accent)'
                  }}
                  className="text-[11px] font-bold px-2.5 py-0.5 rounded-full border"
                >
                  {copy.modalStyleBadge(styleName)}
                </span>
              </div>
              {lang === 'fa' && (
                <p
                  dir="ltr"
                  style={{ color: 'var(--ui-subtext)' }}
                  className="text-xs font-bold text-right"
                >
                  {artistProfile.englishName}
                </p>
              )}
              <p
                style={{ color: 'var(--ui-subtext)' }}
                className="text-xs font-bold tabular-nums"
              >
                {artistProfile.lifespan} · {artistProfile.origin}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onClose();
            }}
            aria-label={copy.modalCloseAria}
            style={{
              backgroundColor: 'var(--ui-card-bg)',
              borderColor: 'var(--ui-card-border)',
              color: 'var(--ui-text-color)'
            }}
            className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0 hover:opacity-85 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Role & Contribution */}
        <div
          style={{
            backgroundColor: 'var(--ui-card-bg)',
            borderColor: 'var(--ui-card-border)'
          }}
          className="border rounded-[18px] p-4 space-y-2"
        >
          <p
            style={{ color: 'var(--ui-accent)' }}
            className="text-sm font-black"
          >
            {artistProfile.role}
          </p>
          {artistProfile.contribution && (
            <p
              style={{ color: 'var(--ui-text-color)' }}
              className="text-xs sm:text-sm font-semibold leading-[1.9]"
            >
              {artistProfile.contribution}
            </p>
          )}
        </div>

        {/* Full Biography */}
        <div
          style={{
            backgroundColor: 'var(--ui-card-bg)',
            borderColor: 'var(--ui-card-border)'
          }}
          className="border rounded-[18px] p-4 sm:p-5 space-y-2.5"
        >
          <h3
            style={{ color: 'var(--ui-text-color)' }}
            className="text-sm sm:text-base font-black"
          >
            {copy.modalBioHeading}
          </h3>
          <div
            style={{ color: 'var(--ui-subtext)' }}
            className="space-y-2.5 text-xs sm:text-sm leading-[1.95]"
          >
            {(artistProfile.fullBio && artistProfile.fullBio.length > 0
              ? artistProfile.fullBio
              : [artistProfile.bio]
            ).map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Verified Artworks */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <BookOpen
              style={{ color: 'var(--ui-accent)' }}
              className="w-4 h-4 shrink-0"
            />
            <h3
              style={{ color: 'var(--ui-text-color)' }}
              className="text-sm sm:text-base font-black"
            >
              {copy.modalWorksHeading}
            </h3>
          </div>

          <div className="space-y-4">
            {artistProfile.keyWorks.map((work, wIdx) => (
              <article
                key={`${work.title}-${wIdx}`}
                style={{
                  backgroundColor: 'var(--ui-card-bg)',
                  borderColor: 'var(--ui-card-border)'
                }}
                className="border rounded-[18px] overflow-hidden shadow-xs"
              >
                {work.image && (
                  <div
                    style={{
                      backgroundColor: 'var(--art-frame-bg)',
                      borderColor: 'var(--ui-card-border)'
                    }}
                    className="border-b p-3 flex items-center justify-center"
                  >
                    <img
                      src={resolveAssetUrl(work.image)}
                      alt={work.title}
                      loading="lazy"
                      className="max-h-72 sm:max-h-80 w-auto rounded-[12px] object-contain shadow-xs"
                    />
                  </div>
                )}

                <div className="p-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4
                      style={{ color: 'var(--ui-text-color)' }}
                      className="text-sm sm:text-base font-black"
                    >
                      {work.title}
                    </h4>
                    <span
                      style={{ color: 'var(--ui-accent)' }}
                      className="text-xs font-extrabold tabular-nums"
                    >
                      {work.year}
                    </span>
                  </div>

                  {(work.medium || work.museum) && (
                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                      {work.medium && (
                        <span
                          style={{
                            backgroundColor: 'var(--art-frame-bg)',
                            borderColor: 'var(--ui-card-border)',
                            color: 'var(--ui-subtext)'
                          }}
                          className="px-2.5 py-0.5 rounded-full border"
                        >
                          {work.medium}
                        </span>
                      )}
                      {work.museum && (
                        <span
                          style={{
                            backgroundColor: 'var(--art-frame-bg)',
                            borderColor: 'var(--ui-card-border)',
                            color: 'var(--ui-subtext)'
                          }}
                          className="px-2.5 py-0.5 rounded-full border"
                        >
                          {work.museum}
                        </span>
                      )}
                    </div>
                  )}

                  <p
                    style={{ color: 'var(--ui-subtext)' }}
                    className="text-xs sm:text-sm leading-[1.9]"
                  >
                    {work.description || work.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onClose();
            }}
            style={{
              backgroundColor: 'var(--ui-btn-bg)',
              color: 'var(--ui-btn-text)'
            }}
            className="px-5 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity shadow-xs"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
}

function ArtStyleCard({
  styleItem,
  index,
  onSelectArtist,
  onOpenStyleArtist
}: {
  styleItem: ArtStyleEntry;
  index: number;
  onSelectArtist: (artistId: string) => void;
  onOpenStyleArtist: (artistId: string, styleId: string) => void;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].stylesView;

  return (
    <article
      id={`art-style-${styleItem.id}`}
      aria-labelledby={`style-heading-${styleItem.id}`}
      style={{
        backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
        borderColor: 'var(--art-frame-border, #9D9676)'
      }}
      className="border rounded-[24px] p-5 sm:p-7 space-y-6 transition-colors duration-1000 backdrop-blur-[2px] shadow-xs"
    >
      {/* Style Title & Metadata Header */}
      <header
        style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
        className="border-b pb-4 flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: 'var(--ui-btn-bg)',
                color: 'var(--ui-btn-text)'
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black tabular-nums shrink-0 shadow-xs"
            >
              {formatNumber(index + 1, lang)}
            </span>
            <div>
              <h2
                id={`style-heading-${styleItem.id}`}
                style={{ color: 'var(--ui-text-color)' }}
                className="text-xl sm:text-2xl font-black"
              >
                {copy.styleHeading(styleItem.name)}
              </h2>
              {lang === 'fa' && (
                <p
                  dir="ltr"
                  style={{ color: 'var(--ui-subtext)' }}
                  className="text-xs font-bold text-right"
                >
                  {styleItem.englishName}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: 'var(--ui-card-bg)',
                borderColor: 'var(--ui-card-border)',
                color: 'var(--ui-accent)'
              }}
              className="text-xs font-bold px-3 py-1 rounded-full border"
            >
              {styleItem.era}
            </span>
            <span
              style={{
                backgroundColor: 'var(--ui-card-bg)',
                borderColor: 'var(--ui-card-border)',
                color: 'var(--ui-text-color)'
              }}
              className="text-xs font-semibold px-3 py-1 rounded-full border"
            >
              {styleItem.region}
            </span>
          </div>
        </div>

        <p
          style={{ color: 'var(--ui-text-color)' }}
          className="text-sm sm:text-base font-bold leading-relaxed"
        >
          {styleItem.tagline}
        </p>
      </header>

      {/* 1. Background / پیش‌زمینه سبک */}
      <section
        aria-label={`${copy.backgroundTitle}: ${styleItem.name}`}
        style={{
          backgroundColor: 'var(--ui-card-bg)',
          borderColor: 'var(--ui-card-border)'
        }}
        className="border rounded-[20px] p-4 sm:p-5 space-y-2.5 shadow-xs"
      >
        <div className="flex items-center gap-2">
          <Compass
            style={{ color: 'var(--ui-accent)' }}
            className="w-5 h-5 shrink-0"
            strokeWidth={2.2}
          />
          <h3
            style={{ color: 'var(--ui-text-color)' }}
            className="text-base sm:text-lg font-black"
          >
            {copy.backgroundTitle}
          </h3>
        </div>
        <div
          style={{ color: 'var(--ui-subtext)' }}
          className="space-y-2.5 text-xs sm:text-sm leading-[1.95]"
        >
          {styleItem.background.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 2. History & Emergence / تاریخچه و دلیل به وجود آمدن سبک */}
      <section
        aria-label={`${copy.historyTitle}: ${styleItem.name}`}
        style={{
          backgroundColor: 'var(--ui-card-bg)',
          borderColor: 'var(--ui-card-border)'
        }}
        className="border rounded-[20px] p-4 sm:p-5 space-y-2.5 shadow-xs"
      >
        <div className="flex items-center gap-2">
          <History
            style={{ color: 'var(--ui-accent)' }}
            className="w-5 h-5 shrink-0"
            strokeWidth={2.2}
          />
          <h3
            style={{ color: 'var(--ui-text-color)' }}
            className="text-base sm:text-lg font-black"
          >
            {copy.historyTitle}
          </h3>
        </div>
        <div
          style={{ color: 'var(--ui-subtext)' }}
          className="space-y-2.5 text-xs sm:text-sm leading-[1.95]"
        >
          {styleItem.historyAndOrigins.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 3. How to Recognize / نحوه شناخت سبک */}
      <section
        aria-label={`${copy.recognitionTitle}: ${styleItem.name}`}
        style={{
          backgroundColor: 'var(--ui-card-bg)',
          borderColor: 'var(--ui-card-border)'
        }}
        className="border rounded-[20px] p-4 sm:p-5 space-y-4 shadow-xs"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Eye
              style={{ color: 'var(--ui-accent)' }}
              className="w-5 h-5 shrink-0"
              strokeWidth={2.2}
            />
            <h3
              style={{ color: 'var(--ui-text-color)' }}
              className="text-base sm:text-lg font-black"
            >
              {copy.recognitionTitle}
            </h3>
          </div>
          <p
            style={{ color: 'var(--ui-subtext)' }}
            className="text-xs sm:text-sm leading-relaxed"
          >
            {styleItem.recognitionGuide.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {styleItem.recognitionGuide.pillars.map((pillar, pIdx) => (
            <div
              key={`${pillar.title}-${pIdx}`}
              style={{
                backgroundColor: 'var(--art-frame-bg)',
                borderColor: 'var(--ui-card-border)'
              }}
              className="border rounded-[16px] p-3.5 space-y-1"
            >
              <h4
                style={{ color: 'var(--ui-text-color)' }}
                className="text-xs sm:text-sm font-black flex items-center gap-1.5"
              >
                <Layers
                  style={{ color: 'var(--ui-accent)' }}
                  className="w-4 h-4 shrink-0"
                />
                <span>{pillar.title}</span>
              </h4>
              <p
                style={{ color: 'var(--ui-subtext)' }}
                className="text-xs leading-[1.8]"
              >
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: 'var(--art-frame-bg)',
            borderColor: 'var(--ui-card-border)'
          }}
          className="border rounded-[16px] p-3.5 space-y-2"
        >
          <div
            style={{ color: 'var(--ui-text-color)' }}
            className="text-xs font-black flex items-center gap-1.5"
          >
            <CheckCircle2
              style={{ color: 'var(--ui-accent)' }}
              className="w-4 h-4 shrink-0"
            />
            <span>{copy.quickSignsTitle}</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {styleItem.recognitionGuide.quickChecklist.map((item, cIdx) => (
              <li
                key={`${cIdx}-${item}`}
                style={{ color: 'var(--ui-subtext)' }}
                className="text-xs flex items-start gap-2 leading-relaxed"
              >
                <span
                  style={{ color: 'var(--ui-accent)' }}
                  className="font-black mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Prominent Artists Below Style / پروفایل هنرمندان برجسته این سبک */}
      <section
        aria-label={copy.prominentArtistsTitle(styleItem.name)}
        className="space-y-3 pt-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <Users
              style={{ color: 'var(--ui-accent)' }}
              className="w-5 h-5 shrink-0"
              strokeWidth={2.2}
            />
            <h3
              style={{ color: 'var(--ui-text-color)' }}
              className="text-base sm:text-lg font-black"
            >
              {copy.prominentArtistsTitle(styleItem.name)}
            </h3>
          </div>
          <span
            style={{ color: 'var(--ui-subtext)' }}
            className="text-xs font-bold tabular-nums"
          >
            {copy.artistsCount(formatNumber(styleItem.artists.length, lang))}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {styleItem.artists.map((artistProfile) => {
            const linkedArtist = artistProfile.linkedArtistId
              ? ARTISTS.find((a) => a.id === artistProfile.linkedArtistId)
              : undefined;

            return (
              <div
                key={artistProfile.id}
                style={{
                  backgroundColor: 'var(--ui-card-bg)',
                  borderColor: 'var(--ui-card-border)'
                }}
                className="border rounded-[18px] p-4 flex flex-col justify-between gap-3.5 shadow-xs"
              >
                <div className="space-y-3">
                  {/* Artist Header */}
                  <div
                    style={{ borderColor: 'var(--ui-card-border)' }}
                    className="flex items-center gap-3 pb-3 border-b"
                  >
                    {linkedArtist ? (
                      <img
                        src={resolveAssetUrl(linkedArtist.portrait)}
                        alt={artistProfile.name}
                        style={{
                          objectPosition: getPortraitObjectPosition(linkedArtist.id),
                          borderColor: 'var(--ui-card-border)'
                        }}
                        className="w-16 h-16 rounded-full object-cover border-2 shrink-0 shadow-xs"
                      />
                    ) : artistProfile.portrait ? (
                      <img
                        src={resolveAssetUrl(artistProfile.portrait)}
                        alt={artistProfile.name}
                        loading="lazy"
                        style={{
                          objectPosition: artistProfile.portraitPosition || 'center 20%',
                          borderColor: 'var(--ui-card-border)'
                        }}
                        className="w-16 h-16 rounded-full object-cover border-2 shrink-0 shadow-xs"
                      />
                    ) : (
                      <div
                        style={{
                          backgroundColor: 'var(--art-frame-bg)',
                          borderColor: 'var(--ui-card-border)',
                          color: 'var(--ui-accent)'
                        }}
                        className="w-16 h-16 rounded-full border-2 flex items-center justify-center shrink-0 text-base font-black shadow-xs"
                        aria-hidden="true"
                      >
                        {getArtistMonogram(artistProfile.name)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h4
                        style={{ color: 'var(--ui-text-color)' }}
                        className="text-sm sm:text-base font-black truncate"
                      >
                        {artistProfile.name}
                      </h4>
                      {lang === 'fa' && (
                        <p
                          dir="ltr"
                          style={{ color: 'var(--ui-subtext)' }}
                          className="text-[11px] font-semibold truncate text-right"
                        >
                          {artistProfile.englishName}
                        </p>
                      )}
                      <p
                        style={{ color: 'var(--ui-subtext)' }}
                        className="text-[11px] font-bold mt-0.5 tabular-nums"
                      >
                        {artistProfile.lifespan} · {artistProfile.origin}
                      </p>
                    </div>
                  </div>

                  {/* Role & Bio */}
                  <div className="space-y-1.5">
                    <div
                      style={{ color: 'var(--ui-accent)' }}
                      className="text-xs font-extrabold leading-relaxed"
                    >
                      {artistProfile.role}
                    </div>
                    <p
                      style={{ color: 'var(--ui-subtext)' }}
                      className="text-xs leading-[1.85]"
                    >
                      {artistProfile.bio}
                    </p>
                  </div>

                  {/* Key Works */}
                  <div className="space-y-1.5">
                    <div
                      style={{ color: 'var(--ui-text-color)' }}
                      className="text-[11px] font-black flex items-center gap-1"
                    >
                      <BookOpen
                        style={{ color: 'var(--ui-accent)' }}
                        className="w-3.5 h-3.5"
                      />
                      <span>{copy.keyWorksHeading}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {artistProfile.keyWorks.map((work, wIdx) => (
                        <li
                          key={`${work.title}-${wIdx}`}
                          style={{
                            backgroundColor: 'var(--art-frame-bg)',
                            borderColor: 'var(--ui-card-border)'
                          }}
                          className="border rounded-[12px] px-3 py-2 text-[11px] leading-relaxed flex items-start gap-2.5"
                        >
                          {!linkedArtist && work.image && (
                            <img
                              src={resolveAssetUrl(work.image)}
                              alt={work.title}
                              loading="lazy"
                              style={{ borderColor: 'var(--ui-card-border)' }}
                              className="w-11 h-11 rounded-[8px] object-cover border shrink-0 mt-0.5 shadow-xs"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <span
                              style={{ color: 'var(--ui-text-color)' }}
                              className="font-extrabold"
                            >
                              {work.title}
                            </span>
                            <span
                              style={{ color: 'var(--ui-accent)' }}
                              className="mx-1.5 font-bold tabular-nums"
                            >
                              ({work.year})
                            </span>
                            <span style={{ color: 'var(--ui-subtext)' }}>
                              — {work.note}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {linkedArtist ? (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        onSelectArtist(linkedArtist.id);
                      }}
                      style={{
                        backgroundColor: 'var(--ui-btn-bg)',
                        color: 'var(--ui-btn-text)'
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-opacity hover:opacity-90 shadow-xs"
                    >
                      <span>{copy.viewFullProfile}</span>
                      <span aria-hidden="true">{UI_COPY[lang].arrowForward}</span>
                    </button>
                  </div>
                ) : (
                  (artistProfile.fullBio ||
                    artistProfile.keyWorks.some((w) => w.image || w.description)) && (
                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playTap();
                          onOpenStyleArtist(artistProfile.id, styleItem.id);
                        }}
                        style={{
                          backgroundColor: 'var(--ui-btn-bg)',
                          color: 'var(--ui-btn-text)'
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-opacity hover:opacity-90 shadow-xs"
                      >
                        <span>{copy.viewFullProfile}</span>
                        <span aria-hidden="true">{UI_COPY[lang].arrowForward}</span>
                      </button>
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}

export function ArtStylesView({
  initialStyleId,
  onSelectArtist
}: ArtStylesViewProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].stylesView;

  const [selectedStyleId, setSelectedStyleId] = useState<string>(
    initialStyleId && ART_STYLES.some((s) => s.id === initialStyleId)
      ? initialStyleId
      : ART_STYLES[0].id
  );
  const [showAll, setShowAll] = useState<boolean>(false);
  const [activeStyleArtistIds, setActiveStyleArtistIds] = useState<{
    artistId: string;
    styleId: string;
  } | null>(null);

  useEffect(() => {
    if (initialStyleId && ART_STYLES.some((s) => s.id === initialStyleId)) {
      setSelectedStyleId(initialStyleId);
      setShowAll(false);
    }
  }, [initialStyleId]);

  const localizedStyles = ART_STYLES.map((s) => localizeArtStyle(s, lang));
  const activeIdx = Math.max(
    0,
    localizedStyles.findIndex((s) => s.id === selectedStyleId)
  );
  const activeStyle = localizedStyles[activeIdx] ?? localizedStyles[0];
  const prevStyle =
    localizedStyles[(activeIdx - 1 + localizedStyles.length) % localizedStyles.length];
  const nextStyle = localizedStyles[(activeIdx + 1) % localizedStyles.length];

  const activeModalData = activeStyleArtistIds
    ? (() => {
        const st = localizedStyles.find((s) => s.id === activeStyleArtistIds.styleId);
        const ap = st?.artists.find((a) => a.id === activeStyleArtistIds.artistId);
        return st && ap ? { artist: ap, styleName: st.name } : null;
      })()
    : null;

  const handlePickStyle = (styleId: string) => {
    soundEngine.playTap();
    setSelectedStyleId(styleId);
    setShowAll(false);
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-4 pb-12 space-y-6">
      {/* Page Title & Mode Switcher */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-[#3E352B]">{copy.pageTitle}</h1>
        <p className="text-sm text-[#6C5F4E] max-w-2xl mx-auto leading-relaxed">
          {copy.pageSubtitle(formatNumber(ART_STYLES.length, lang))}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setShowAll((v) => !v);
            }}
            style={{
              backgroundColor: showAll ? 'var(--ui-btn-bg)' : 'var(--ui-card-bg)',
              color: showAll ? 'var(--ui-btn-text)' : 'var(--ui-text-color)',
              borderColor: showAll ? 'var(--ui-btn-bg)' : 'var(--ui-card-border)'
            }}
            className="px-4 py-1.5 rounded-full text-xs font-bold border transition-colors shadow-xs"
          >
            {showAll
              ? copy.backToSingle
              : copy.showAllStyles(formatNumber(ART_STYLES.length, lang))}
          </button>
        </div>

        {/* All 16 Styles Navigation Selector */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
          role="tablist"
          aria-label={copy.stylesTabAria}
        >
          {localizedStyles.map((styleItem, idx) => {
            const isSelected = !showAll && styleItem.id === activeStyle.id;
            return (
              <button
                key={styleItem.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handlePickStyle(styleItem.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  isSelected
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] border-[var(--ui-btn-bg)] shadow-xs'
                    : 'bg-[var(--ui-card-bg)] text-[var(--ui-text-color)] border-[var(--ui-card-border)] hover:opacity-90'
                }`}
              >
                <span className={`tabular-nums opacity-75 ${isRtl ? 'ml-1' : 'mr-1'}`}>
                  {formatNumber(idx + 1, lang)}.
                </span>
                {styleItem.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Style Content */}
      {showAll ? (
        <div className="space-y-8">
          {localizedStyles.map((styleItem, idx) => (
            <ArtStyleCard
              key={styleItem.id}
              styleItem={styleItem}
              index={idx}
              onSelectArtist={onSelectArtist}
              onOpenStyleArtist={(artistId, styleId) =>
                setActiveStyleArtistIds({ artistId, styleId })
              }
            />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          <ArtStyleCard
            styleItem={activeStyle}
            index={activeIdx}
            onSelectArtist={onSelectArtist}
            onOpenStyleArtist={(artistId, styleId) =>
              setActiveStyleArtistIds({ artistId, styleId })
            }
          />

          {/* Sequential Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                handlePickStyle(prevStyle.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                backgroundColor: 'var(--ui-card-bg)',
                borderColor: 'var(--ui-card-border)',
                color: 'var(--ui-text-color)'
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold hover:opacity-90 transition-opacity shadow-xs"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{copy.prevStyle(prevStyle.name)}</span>
            </button>

            <span
              style={{ color: 'var(--ui-subtext)' }}
              className="text-xs font-bold tabular-nums"
            >
              {copy.pagination(formatNumber(activeIdx + 1, lang), formatNumber(localizedStyles.length, lang))}
            </span>

            <button
              type="button"
              onClick={() => {
                handlePickStyle(nextStyle.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                backgroundColor: 'var(--ui-card-bg)',
                borderColor: 'var(--ui-card-border)',
                color: 'var(--ui-text-color)'
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold hover:opacity-90 transition-opacity shadow-xs"
            >
              <span>{copy.nextStyle(nextStyle.name)}</span>
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {activeModalData && (
        <StyleArtistProfileModal
          artistProfile={activeModalData.artist}
          styleName={activeModalData.styleName}
          onClose={() => setActiveStyleArtistIds(null)}
        />
      )}
    </div>
  );
}
