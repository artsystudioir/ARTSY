import { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Palette, Puzzle, Search } from 'lucide-react';
import { ARTISTS } from '../data/artists';
import { ART_STYLES } from '../data/artStyles';
import { ARTWORKS, FEATURED_IDS, HISTORY_IDS, getArtworkCardPosition } from '../data/artworks';
import { QUIZ_LEVELS } from '../data/quizzes';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtStyle } from '../i18n/data/artStylesEn';
import { localizeArtist } from '../i18n/data/artistsEn';
import { localizeArtwork } from '../i18n/data/artworksEn';
import { localizeQuizLevel } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';
import type { AppView } from './Header';
import { LikeButton } from './LikeButton';

interface HomeViewProps {
  maxUnlockedQuizLevel: number;
  onSelectArtwork: (artworkId: string) => void;
  onSelectArtist: (artistId: string) => void;
  onSelectStyle?: (styleId: string) => void;
  onStartQuiz: (level: number) => void;
  onNavigate: (view: AppView) => void;
  isLiked?: (artworkId: string) => boolean;
  onToggleLike?: (artworkId: string) => void;
}

const HOME_ARTIST_PREVIEW_IDS = ['rubens', 'rembrandt', 'monet', 'kahlo'];
const HOME_STYLE_PREVIEW_IDS = ['renaissance', 'baroque', 'impressionism', 'surrealism', 'pop_art', 'miniature'];

export function HomeView({
  maxUnlockedQuizLevel,
  onSelectArtwork,
  onSelectArtist,
  onSelectStyle,
  onStartQuiz,
  onNavigate,
  isLiked = () => false,
  onToggleLike = () => {}
}: HomeViewProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].home;
  const arrowForward = UI_COPY[lang].arrowForward;

  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [historyIdx, setHistoryIdx] = useState(0);

  const featuredArtworks = FEATURED_IDS.map((id) =>
    localizeArtwork(ARTWORKS.find((a) => a.id === id) ?? ARTWORKS[0], lang)
  );
  const current = featuredArtworks[featuredIdx];
  const prevArt =
    featuredArtworks[(featuredIdx - 1 + featuredArtworks.length) % featuredArtworks.length];
  const nextArt = featuredArtworks[(featuredIdx + 1) % featuredArtworks.length];

  const historyArtworks = HISTORY_IDS.map((id) =>
    localizeArtwork(ARTWORKS.find((a) => a.id === id) ?? ARTWORKS[0], lang)
  );
  const visibleHistoryArtworks = [0, 1, 2].map(
    (offset) => historyArtworks[(historyIdx + offset) % historyArtworks.length]
  );

  return (
    <div className="max-w-[940px] mx-auto px-4 pt-5 pb-8 space-y-11">
      {/* =======================================================
          HERO SECTION (matching website_62987e65.jpg)
         ======================================================= */}
      <section aria-label={copy.heroSectionAria} className="relative pt-3 pb-3">
        <div
          dir="ltr"
          style={{
            backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
            borderColor: 'var(--art-frame-border, #9D9676)'
          }}
          className="relative border rounded-[24px] p-5 sm:p-7 flex flex-col md:flex-row items-center gap-6 backdrop-blur-[2px] transition-colors duration-1000"
        >
          {/* Left Sage Capsule overlapping vertically just like the Illustrator layout */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            style={{ backgroundColor: 'var(--ui-accent)' }}
            className="w-full max-w-[235px] md:w-[218px] md:min-h-[375px] shrink-0 text-white rounded-[115px] px-6 py-10 flex flex-col items-center justify-center text-center shadow-md md:-my-12 md:ml-1 z-10 transition-colors duration-1000"
          >
            <div className="w-[114px] h-[186px] overflow-hidden flex items-center justify-center mb-2">
              <img
                src={resolveAssetUrl('/assets/aistudio/logo_c7a0e443.png')}
                alt={UI_COPY[lang].siteName}
                className="w-[218%] max-w-none shrink-0"
              />
            </div>
            <p className="text-[13.5px] leading-[1.85] font-semibold text-[#FAF8F0]">
              {copy.heroTagline}
            </p>
          </div>

          {/* Right/Center Stacked Featured Artwork Deck */}
          <div dir={isRtl ? 'rtl' : 'ltr'} className="flex-1 w-full flex flex-col items-center">
            <div
              dir="ltr"
              className="relative w-full max-w-[620px] h-[200px] sm:h-[230px] flex items-center justify-center gap-0.5 sm:gap-2"
            >
              {/* Left Arrow */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setFeaturedIdx(
                    (featuredIdx - 1 + featuredArtworks.length) % featuredArtworks.length
                  );
                }}
                aria-label={copy.prevFeaturedAria}
                style={{ color: 'var(--ui-accent)' }}
                className="p-1 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors shrink-0 z-30"
              >
                <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2.5} />
              </button>

              <div className="flex items-center justify-center">
                {/* Left Back Card */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setFeaturedIdx(
                      (featuredIdx - 1 + featuredArtworks.length) % featuredArtworks.length
                    );
                  }}
                  aria-label={copy.showArtAria(prevArt.title)}
                  className="w-[78px] sm:w-[175px] h-[120px] sm:h-[160px] rounded-[10px] overflow-hidden border border-[#C7BA97] shadow-sm -mr-5 sm:-mr-9 opacity-90 hover:opacity-100 transition-all z-0"
                >
                  <img
                    src={resolveAssetUrl(prevArt.image)}
                    alt={prevArt.title}
                    style={{ objectPosition: getArtworkCardPosition(prevArt.id) }}
                    className="w-full h-full object-cover"
                  />
                </button>

                {/* Center Focal Painting */}
                <div className="relative z-20">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      onSelectArtwork(current.id);
                    }}
                    aria-label={copy.inspectArtAria(current.title)}
                    className="relative block w-[144px] sm:w-[255px] h-[155px] sm:h-[205px] rounded-[12px] overflow-hidden border-2 border-[#EFE6CA] shadow-lg hover:scale-[1.02] transition-transform"
                  >
                    <img
                      src={resolveAssetUrl(current.image)}
                      alt={current.title}
                      style={{ objectPosition: getArtworkCardPosition(current.id) }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <LikeButton
                    artworkId={current.id}
                    artworkTitle={current.title}
                    isLiked={isLiked(current.id)}
                    onToggleLike={onToggleLike}
                    variant="floating"
                    className="absolute top-2.5 right-2.5 z-30"
                  />
                </div>

                {/* Right Back Card */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setFeaturedIdx((featuredIdx + 1) % featuredArtworks.length);
                  }}
                  aria-label={copy.showArtAria(nextArt.title)}
                  className="w-[78px] sm:w-[175px] h-[120px] sm:h-[160px] rounded-[10px] overflow-hidden border border-[#C7BA97] shadow-sm -ml-5 sm:-ml-9 opacity-90 hover:opacity-100 transition-all z-10"
                >
                  <img
                    src={resolveAssetUrl(nextArt.image)}
                    alt={nextArt.title}
                    style={{ objectPosition: getArtworkCardPosition(nextArt.id) }}
                    className="w-full h-full object-cover"
                  />
                </button>
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setFeaturedIdx((featuredIdx + 1) % featuredArtworks.length);
                }}
                aria-label={copy.nextFeaturedAria}
                style={{ color: 'var(--ui-accent)' }}
                className="p-1 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors shrink-0 z-30"
              >
                <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2.5} />
              </button>
            </div>

            {/* Metadata + Primary CTA */}
            <div className="text-center mt-2">
              <h2 style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">{current.title}</h2>
              <p style={{ color: 'var(--ui-subtext)' }} className="text-xs sm:text-sm font-semibold mt-1">
                {current.artist}
                <span className="mx-2">·</span>
                {current.year}
                <span className="mx-2">·</span>
                {current.movement}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    onSelectArtwork(current.id);
                  }}
                  style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                  className="inline-flex items-center gap-2 px-7 py-1.5 rounded-full text-sm font-bold transition-colors shadow-xs"
                >
                  <span>{copy.exploreCta}</span>
                  <span aria-hidden="true">{arrowForward}</span>
                </button>
                <LikeButton
                  artworkId={current.id}
                  artworkTitle={current.title}
                  isLiked={isLiked(current.id)}
                  onToggleLike={onToggleLike}
                  variant="pill"
                />
              </div>

              {/* Pagination Dots */}
              <div className="flex items-center justify-center gap-2 mt-3" role="tablist" aria-label={copy.selectFeaturedAria}>
                {featuredArtworks.map((art, i) => (
                  <button
                    key={art.id}
                    type="button"
                    role="tab"
                    aria-selected={i === featuredIdx}
                    aria-label={art.title}
                    onClick={() => {
                      soundEngine.playTap();
                      setFeaturedIdx(i);
                    }}
                    className={`w-2.5 h-2.5 rounded-full border border-[#5B5242] transition-colors ${
                      i === featuredIdx ? 'bg-[#4E4638]' : 'bg-transparent hover:bg-[#B8AC8B]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          ART HISTORY SECTION (تاریخ هنر)
         ======================================================= */}
      <section aria-labelledby="section-history-title">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 id="section-history-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">
            {copy.historyTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('history');
            }}
            style={{ color: 'var(--ui-accent)' }}
            className="text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors"
          >
            <span>{copy.viewAll}</span>
            <span aria-hidden="true">{arrowForward}</span>
          </button>
        </div>

        <div
          style={{
            backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
            borderColor: 'var(--art-frame-border, #9D9676)'
          }}
          className="border rounded-[22px] p-3 sm:p-5 backdrop-blur-[2px] transition-colors duration-1000"
        >
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Previous set */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setHistoryIdx(
                  (historyIdx - 3 + historyArtworks.length) % historyArtworks.length
                );
              }}
              aria-label={copy.prevHistoryAria}
              style={{ color: 'var(--ui-accent)' }}
              className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
              ) : (
                <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
              )}
            </button>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
              {visibleHistoryArtworks.map((art) => (
                <div key={art.id} className="relative group text-center flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      onSelectArtwork(art.id);
                    }}
                    className="w-full text-center flex flex-col items-center focus:outline-none"
                  >
                    <div
                      style={{ borderColor: 'var(--ui-card-border)' }}
                      className="w-full h-[165px] rounded-[10px] overflow-hidden border shadow-xs"
                    >
                      <img
                        src={resolveAssetUrl(art.image)}
                        alt={art.title}
                        style={{ objectPosition: getArtworkCardPosition(art.id) }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 style={{ color: 'var(--ui-text-color)' }} className="mt-2.5 text-base font-extrabold transition-colors">
                      {art.title}
                    </h3>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs font-semibold">{art.artist}</p>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs tabular-nums">{art.year}</p>
                  </button>
                  <LikeButton
                    artworkId={art.id}
                    artworkTitle={art.title}
                    isLiked={isLiked(art.id)}
                    onToggleLike={onToggleLike}
                    variant="floating"
                    className="absolute top-2 right-2 z-20 scale-90"
                  />
                </div>
              ))}
            </div>

            {/* Next set */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setHistoryIdx((historyIdx + 3) % historyArtworks.length);
              }}
              aria-label={copy.nextHistoryAria}
              style={{ color: 'var(--ui-accent)' }}
              className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors shrink-0"
            >
              {isRtl ? (
                <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
              ) : (
                <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* =======================================================
          QUIZZES SECTION (آزمون‌ها)
         ======================================================= */}
      <section aria-labelledby="section-quizzes-title">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 id="section-quizzes-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">
            {copy.quizzesTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onStartQuiz(1);
            }}
            style={{ color: 'var(--ui-accent)' }}
            className="text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors"
          >
            <span>{copy.viewAll}</span>
            <span aria-hidden="true">{arrowForward}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {QUIZ_LEVELS.map((baseTier) => {
            const tier = localizeQuizLevel(baseTier, lang);
            const isUnlocked = tier.level <= maxUnlockedQuizLevel;
            return (
              <div
                key={tier.level}
                data-testid={`quiz-tier-${tier.level}`}
                data-unlocked={isUnlocked ? 'true' : 'false'}
                style={{
                  backgroundColor: isUnlocked ? 'var(--ui-card-bg)' : 'var(--art-frame-bg)',
                  borderColor: 'var(--ui-card-border)'
                }}
                className="rounded-[20px] border p-5 flex flex-col items-center text-center transition-all shadow-xs"
              >
                <span
                  style={{ color: isUnlocked ? 'var(--ui-text-color)' : 'var(--ui-subtext)' }}
                  className="text-2xl font-black tabular-nums leading-none mb-1.5"
                >
                  {formatNumber(tier.level, lang)}
                </span>
                <h3
                  style={{ color: isUnlocked ? 'var(--ui-text-color)' : 'var(--ui-subtext)' }}
                  className="text-lg font-extrabold mb-0.5"
                >
                  {tier.title}
                </h3>
                <p
                  style={{ color: 'var(--ui-subtext)' }}
                  className="text-xs mb-4"
                >
                  {tier.subtitle}
                </p>

                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      onStartQuiz(tier.level);
                    }}
                    style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                    className="px-7 py-1.5 rounded-full text-xs font-bold transition-colors"
                  >
                    {copy.quizStart}
                  </button>
                ) : (
                  <div
                    aria-label={copy.quizLockedAria(tier.title)}
                    style={{ color: 'var(--ui-subtext)' }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                  >
                    <Lock className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =======================================================
          GAMES SECTION (بازی‌ها)
         ======================================================= */}
      <section aria-labelledby="section-games-title">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 id="section-games-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">
            {copy.gamesTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('jigsaw');
            }}
            style={{ color: 'var(--ui-accent)' }}
            className="text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors"
          >
            <span>{copy.viewAll}</span>
            <span aria-hidden="true">{arrowForward}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('coloring');
            }}
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-[22px] py-9 px-4 flex flex-col items-center justify-center gap-4 hover:-translate-y-0.5 transition-all shadow-xs"
          >
            <Palette style={{ color: 'var(--ui-accent)' }} className="w-14 h-14" strokeWidth={1.6} />
            <span style={{ color: 'var(--ui-text-color)' }} className="text-lg font-black">{copy.gameColoring}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('guess');
            }}
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-[22px] py-9 px-4 flex flex-col items-center justify-center gap-4 hover:-translate-y-0.5 transition-all shadow-xs"
          >
            <Search style={{ color: 'var(--ui-accent)' }} className="w-14 h-14" strokeWidth={1.6} />
            <span style={{ color: 'var(--ui-text-color)' }} className="text-lg font-black">{copy.gameGuess}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('jigsaw');
            }}
            style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
            className="border rounded-[22px] py-9 px-4 flex flex-col items-center justify-center gap-4 hover:-translate-y-0.5 transition-all shadow-xs"
          >
            <Puzzle style={{ color: 'var(--ui-accent)' }} className="w-14 h-14" strokeWidth={1.6} />
            <span style={{ color: 'var(--ui-text-color)' }} className="text-lg font-black">{copy.gameJigsaw}</span>
          </button>
        </div>
      </section>

      {/* =======================================================
          ARTISTS SECTION (هنرمندان)
         ======================================================= */}
      <section aria-labelledby="section-artists-title">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 id="section-artists-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">
            {copy.artistsTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('artists');
            }}
            style={{ color: 'var(--ui-accent)' }}
            className="text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors"
          >
            <span>{copy.viewAll}</span>
            <span aria-hidden="true">{arrowForward}</span>
          </button>
        </div>

        <div
          style={{ backgroundColor: 'var(--art-frame-bg, #DFD9B5)', borderColor: 'var(--art-frame-border, #9D9676)' }}
          className="border rounded-[22px] p-4 sm:p-5 transition-colors duration-1000"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HOME_ARTIST_PREVIEW_IDS.map((artistId) => {
              const baseArtist = ARTISTS.find((a) => a.id === artistId) ?? ARTISTS[0];
              const artist = localizeArtist(baseArtist, lang);
              return (
                <button
                  key={artist.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    onSelectArtist(artist.id);
                  }}
                  style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
                  className="group border rounded-[16px] p-3.5 text-center flex flex-col items-center hover:-translate-y-0.5 hover:shadow-sm transition-all focus:outline-none"
                >
                  <div
                    style={{ borderColor: 'var(--ui-card-border)' }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 shadow-xs"
                  >
                    <img
                      src={resolveAssetUrl(artist.portrait)}
                      alt={artist.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 style={{ color: 'var(--ui-text-color)' }} className="mt-2.5 text-sm sm:text-base font-extrabold transition-colors">
                    {artist.name}
                  </h3>
                  <p style={{ color: 'var(--ui-subtext)' }} className="text-[11px] font-semibold mt-0.5">
                    {artist.movement}
                  </p>
                  <p style={{ color: 'var(--ui-subtext)' }} className="text-[11px] tabular-nums">{artist.lifespan}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNavigate('artists');
              }}
              style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
              className="inline-flex items-center gap-2 px-6 py-1.5 rounded-full text-xs font-bold transition-colors"
            >
              <span>{copy.viewAllArtists(formatNumber(ARTISTS.length, lang))}</span>
              <span aria-hidden="true">{arrowForward}</span>
            </button>
          </div>
        </div>
      </section>

      {/* =======================================================
          ART STYLES SECTION (سبک‌های هنری)
         ======================================================= */}
      <section aria-labelledby="section-styles-title">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 id="section-styles-title" style={{ color: 'var(--ui-text-color)' }} className="text-2xl font-black">
            {copy.stylesTitle}
          </h2>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('styles');
            }}
            style={{ color: 'var(--ui-accent)' }}
            className="text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors"
          >
            <span>{copy.viewAll}</span>
            <span aria-hidden="true">{arrowForward}</span>
          </button>
        </div>

        <div
          style={{ backgroundColor: 'var(--art-frame-bg, #DFD9B5)', borderColor: 'var(--art-frame-border, #9D9676)' }}
          className="border rounded-[22px] p-4 sm:p-5 transition-colors duration-1000"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOME_STYLE_PREVIEW_IDS.map((styleId) => {
              const baseStyle = ART_STYLES.find((s) => s.id === styleId) ?? ART_STYLES[0];
              const styleItem = localizeArtStyle(baseStyle, lang);
              return (
                <button
                  key={styleItem.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    if (onSelectStyle) {
                      onSelectStyle(styleItem.id);
                    } else {
                      onNavigate('styles');
                    }
                  }}
                  style={{ backgroundColor: 'var(--ui-card-bg)', borderColor: 'var(--ui-card-border)' }}
                  className="group border rounded-[16px] p-4 text-start flex flex-col justify-between gap-2.5 hover:-translate-y-0.5 hover:shadow-sm transition-all focus:outline-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 style={{ color: 'var(--ui-text-color)' }} className="text-base font-black">
                        {styleItem.name}
                      </h3>
                      {lang === 'fa' && (
                        <span dir="ltr" style={{ color: 'var(--ui-accent)' }} className="text-[11px] font-bold shrink-0">
                          {styleItem.englishName}
                        </span>
                      )}
                    </div>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed line-clamp-2">
                      {styleItem.tagline}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span style={{ color: 'var(--ui-subtext)' }} className="text-[11px] font-semibold truncate">
                      {copy.styleNotableCount(formatNumber(styleItem.artists.length, lang))}
                    </span>
                    <span style={{ color: 'var(--ui-accent)' }} className="text-[11px] font-extrabold shrink-0">
                      {copy.exploreStyleCta}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNavigate('styles');
              }}
              style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
              className="inline-flex items-center gap-2 px-6 py-1.5 rounded-full text-xs font-bold transition-colors"
            >
              <span>{copy.viewAllStyles(formatNumber(ART_STYLES.length, lang))}</span>
              <span aria-hidden="true">{arrowForward}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
