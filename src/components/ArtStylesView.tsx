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
  Users
} from 'lucide-react';
import { ARTISTS, getPortraitObjectPosition } from '../data/artists';
import { ART_STYLES, type ArtStyleEntry } from '../data/artStyles';
import { resolveAssetUrl } from '../utils/assetUrl';
import { toPersianDigits } from '../utils/gameLogic';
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

function ArtStyleCard({
  styleItem,
  index,
  onSelectArtist
}: {
  styleItem: ArtStyleEntry;
  index: number;
  onSelectArtist: (artistId: string) => void;
}) {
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
              {toPersianDigits(index + 1)}
            </span>
            <div>
              <h2
                id={`style-heading-${styleItem.id}`}
                style={{ color: 'var(--ui-text-color)' }}
                className="text-xl sm:text-2xl font-black"
              >
                سبک {styleItem.name}
              </h2>
              <p
                dir="ltr"
                style={{ color: 'var(--ui-subtext)' }}
                className="text-xs font-bold text-right"
              >
                {styleItem.englishName}
              </p>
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
        aria-label={`پیش‌زمینه سبک ${styleItem.name}`}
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
            پیش‌زمینه سبک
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
        aria-label={`تاریخچه و دلیل به وجود آمدن سبک ${styleItem.name}`}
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
            تاریخچه و دلیل به وجود آمدن سبک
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
        aria-label={`نحوه شناخت سبک ${styleItem.name}`}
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
              نحوه شناخت سبک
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
          {styleItem.recognitionGuide.pillars.map((pillar) => (
            <div
              key={pillar.title}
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
            <span>نشانه‌های تشخیص سریع در یک نگاه:</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {styleItem.recognitionGuide.quickChecklist.map((item) => (
              <li
                key={item}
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
        aria-label={`هنرمندان برجسته سبک ${styleItem.name}`}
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
              هنرمندان برجسته سبک {styleItem.name}
            </h3>
          </div>
          <span
            style={{ color: 'var(--ui-subtext)' }}
            className="text-xs font-bold tabular-nums"
          >
            {toPersianDigits(styleItem.artists.length)} هنرمند شاخص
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
                      <p
                        dir="ltr"
                        style={{ color: 'var(--ui-subtext)' }}
                        className="text-[11px] font-semibold truncate text-right"
                      >
                        {artistProfile.englishName}
                      </p>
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
                      <span>آثار شاخص:</span>
                    </div>
                    <ul className="space-y-1">
                      {artistProfile.keyWorks.map((work) => (
                        <li
                          key={work.title}
                          style={{
                            backgroundColor: 'var(--art-frame-bg)',
                            borderColor: 'var(--ui-card-border)'
                          }}
                          className="border rounded-[12px] px-3 py-2 text-[11px] leading-relaxed"
                        >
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
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {linkedArtist && (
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
                      <span>مشاهده پروفایل کامل و آثار</span>
                      <span aria-hidden="true">←</span>
                    </button>
                  </div>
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
  const [selectedStyleId, setSelectedStyleId] = useState<string>(
    initialStyleId && ART_STYLES.some((s) => s.id === initialStyleId)
      ? initialStyleId
      : ART_STYLES[0].id
  );
  const [showAll, setShowAll] = useState<boolean>(false);

  useEffect(() => {
    if (initialStyleId && ART_STYLES.some((s) => s.id === initialStyleId)) {
      setSelectedStyleId(initialStyleId);
      setShowAll(false);
    }
  }, [initialStyleId]);

  const activeIdx = Math.max(
    0,
    ART_STYLES.findIndex((s) => s.id === selectedStyleId)
  );
  const activeStyle = ART_STYLES[activeIdx] ?? ART_STYLES[0];
  const prevStyle = ART_STYLES[(activeIdx - 1 + ART_STYLES.length) % ART_STYLES.length];
  const nextStyle = ART_STYLES[(activeIdx + 1) % ART_STYLES.length];

  const handlePickStyle = (styleId: string) => {
    soundEngine.playTap();
    setSelectedStyleId(styleId);
    setShowAll(false);
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-4 pb-12 space-y-6">
      {/* Page Title & Mode Switcher */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-[#3E352B]">سبک‌های هنری</h1>
        <p className="text-sm text-[#6C5F4E] max-w-2xl mx-auto leading-relaxed">
          آشنایی جامع با {toPersianDigits(ART_STYLES.length)} سبک و مکتب برجسته تاریخ هنر؛ شامل پیش‌زمینه فکری و اجتماعی، تاریخچه و دلیل پیدایش، راهنمای شناخت بصری و معرفی هنرمندان شاخص هر سبک.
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
              ? 'بازگشت به نمایش تکی سبک'
              : `نمایش یکجای همه ${toPersianDigits(ART_STYLES.length)} سبک`}
          </button>
        </div>

        {/* All 16 Styles Navigation Selector */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
          role="tablist"
          aria-label="فهرست سبک‌های هنری"
        >
          {ART_STYLES.map((styleItem, idx) => {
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
                <span className="tabular-nums opacity-75 ml-1">
                  {toPersianDigits(idx + 1)}.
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
          {ART_STYLES.map((styleItem, idx) => (
            <ArtStyleCard
              key={styleItem.id}
              styleItem={styleItem}
              index={idx}
              onSelectArtist={onSelectArtist}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          <ArtStyleCard
            styleItem={activeStyle}
            index={activeIdx}
            onSelectArtist={onSelectArtist}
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
              <ChevronRight className="w-4 h-4" />
              <span>سبک قبلی: {prevStyle.name}</span>
            </button>

            <span
              style={{ color: 'var(--ui-subtext)' }}
              className="text-xs font-bold tabular-nums"
            >
              {toPersianDigits(activeIdx + 1)} از {toPersianDigits(ART_STYLES.length)}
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
              <span>سبک بعدی: {nextStyle.name}</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
