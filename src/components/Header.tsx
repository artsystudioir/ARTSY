import { useEffect, useRef, useState } from 'react';
import { Home, Languages, Menu, Music, Search, User, Volume2, VolumeX, X } from 'lucide-react';
import { ARTISTS, type Artist } from '../data/artists';
import { ARTWORKS, getArtworkCardPosition, type Artwork } from '../data/artworks';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtist } from '../i18n/data/artistsEn';
import { localizeArtwork } from '../i18n/data/artworksEn';
import { UI_COPY } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { sanitizeInput, type PublicUser } from '../utils/auth';
import { searchArtists, searchArtworks } from '../utils/gameLogic';
import { soundEngine } from '../utils/soundEngine';

export type AppView =
  | 'home'
  | 'detail'
  | 'history'
  | 'artists'
  | 'artist'
  | 'styles'
  | 'quiz'
  | 'jigsaw'
  | 'guess'
  | 'coloring'
  | 'music'
  | 'admin';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onSelectArtwork: (artworkId: string) => void;
  onSelectArtist: (artistId: string) => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  currentUser?: PublicUser | null;
  onOpenAuth?: (
    tab?: 'signin' | 'signup' | 'profile' | 'favorites' | 'archive' | 'quizzes' | 'accounts'
  ) => void;
}

export function Header({
  currentView,
  onNavigate,
  onSelectArtwork,
  onSelectArtist,
  onOpenAbout,
  onOpenContact,
  currentUser,
  onOpenAuth
}: HeaderProps) {
  const { lang, isRtl, toggleLang } = useLanguage();
  const copy = UI_COPY[lang].header;

  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);

  const cleanQuery = sanitizeInput(query);
  const results: Artwork[] = searchArtworks(cleanQuery, ARTWORKS);
  const artistResults: Artist[] = searchArtists(cleanQuery, ARTISTS);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) soundEngine.playTap();
  };

  return (
    <header className="w-full max-w-[1040px] mx-auto px-4 pt-3 pb-2 relative z-30">
      <div className="flex flex-wrap items-center justify-between gap-y-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-4 md:gap-y-0">
        {/* Start side: Home / Profile + Music + Hamburger Menu + Language Switcher */}
        <div className="order-1 flex items-center gap-0.5 sm:gap-2 shrink-0 md:justify-self-start">
          {currentView !== 'home' && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNavigate('home');
              }}
              aria-label={copy.backHomeAria}
              style={{ color: 'var(--ui-accent)' }}
              className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
            >
              <Home className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
            </button>
          )}

          {/* User / Account & Profile Icon Button (Always present in corner) */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              if (onOpenAuth) {
                onOpenAuth(currentUser ? 'favorites' : 'signin');
              } else {
                onOpenContact();
              }
            }}
            aria-label={
              currentUser
                ? copy.accountAriaUser(currentUser.displayName)
                : copy.accountAriaGuest
            }
            style={{ color: 'var(--ui-accent)' }}
            className="p-1 sm:p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors flex items-center justify-center shrink-0"
          >
            {currentUser?.avatar ? (
              <div
                style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border-2 bg-black/5 shrink-0 shadow-xs"
              >
                <img
                  src={resolveAssetUrl(currentUser.avatar)}
                  alt={currentUser.displayName}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <User className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('music');
            }}
            aria-label={copy.musicAria}
            style={{ color: 'var(--ui-accent)' }}
            className={`p-1.5 sm:p-2 rounded-full transition-colors ${
              currentView === 'music' ? 'bg-[var(--ui-card-bg)]' : 'hover:bg-[var(--ui-card-bg)]'
            }`}
          >
            <Music className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setMenuOpen((v) => !v);
            }}
            aria-label={copy.menuAria}
            aria-expanded={menuOpen}
            style={{ color: 'var(--ui-accent)' }}
            className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />}
          </button>

          {/* Top-Bar Language Switcher (Translate Icon) */}
          <button
            type="button"
            data-testid="language-switcher"
            onClick={() => {
              soundEngine.playTap();
              toggleLang();
            }}
            aria-label={copy.langSwitchAria}
            title={copy.langSwitchAria}
            style={{ color: 'var(--ui-accent)' }}
            className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors flex items-center gap-1 shrink-0"
          >
            <Languages className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
            <span className="text-[10px] sm:text-[11px] font-black tracking-wide leading-none">
              {copy.langBadge}
            </span>
          </button>
        </div>

        {/* Center: Iconic AR[head]SY Wordmark aligned directly above center of search box */}
        {(currentView === 'home' ||
          currentView === 'detail' ||
          currentView === 'history' ||
          currentView === 'artists' ||
          currentView === 'artist' ||
          currentView === 'styles' ||
          currentView === 'music') ? (
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onNavigate('home');
            }}
            aria-label={copy.logoAria}
            className="order-3 w-full flex flex-col items-center group focus:outline-none shrink-0 md:order-2 md:w-auto md:justify-self-center"
          >
            <div className="w-[116px] sm:w-[172px] h-[46px] sm:h-[69px] overflow-hidden mx-auto">
              <img
                src={resolveAssetUrl('/assets/aistudio/logo2_a40b83cb.png')}
                alt="آرت‌زی ARTSY"
                className="w-full h-auto block"
              />
            </div>
          </button>
        ) : (
          <div className="hidden md:block md:order-2" aria-hidden="true" />
        )}

        {/* End side: Mute audio toggle */}
        <div className="order-2 md:order-3 flex items-center gap-2 shrink-0 min-w-[40px] sm:min-w-[76px] justify-end md:justify-self-end">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? copy.unmuteAria : copy.muteAria}
            style={{ color: 'var(--ui-accent)' }}
            className="p-1.5 sm:p-2 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Centered Search Bar on Home (matching website_62987e65) */}
      {currentView === 'home' && (
        <div ref={searchRef} className="max-w-[380px] mx-auto mt-1.5 relative">
          <div className="relative flex items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              onFocus={() => {
                if (query.trim()) setDropdownOpen(true);
              }}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchAria}
              style={{ backgroundColor: 'var(--ui-search-bg)', borderColor: 'var(--ui-search-border)' }}
              className={`w-full h-10 border rounded-full ${
                isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'
              } text-sm text-[var(--ui-text-color)] placeholder:text-[#7A6D59] focus:outline-none focus:bg-[#FFF9E8] transition-colors shadow-xs`}
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: 'var(--ui-search-icon)', color: 'var(--ui-btn-text)' }}
              className={`absolute ${
                isRtl ? 'right-0.5' : 'left-0.5'
              } w-9 h-9 rounded-full flex items-center justify-center pointer-events-none`}
            >
              <Search className="w-4 h-4" strokeWidth={2.4} />
            </span>
          </div>

          {dropdownOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label={copy.searchResultsAria}
              style={{ backgroundColor: 'var(--art-frame-bg, #FAF2DC)', borderColor: 'var(--art-frame-border, #9D9676)' }}
              className="absolute left-0 right-0 top-full mt-1.5 border rounded-2xl shadow-lg max-h-80 overflow-y-auto z-50 backdrop-blur-md"
            >
              {results.length === 0 && artistResults.length === 0 ? (
                <div style={{ color: 'var(--ui-subtext)' }} className="p-4 text-center text-sm">
                  {copy.searchEmpty(query)}
                </div>
              ) : (
                <>
                  {artistResults.map((baseArtist) => {
                    const artist = localizeArtist(baseArtist, lang);
                    return (
                      <button
                        key={`artist-${artist.id}`}
                        type="button"
                        role="option"
                        onClick={() => {
                          soundEngine.playTap();
                          setDropdownOpen(false);
                          setQuery('');
                          onSelectArtist(artist.id);
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-start hover:bg-[var(--ui-card-bg)] border-b border-[var(--ui-card-border)] last:border-b-0 transition-colors"
                      >
                        <img
                          src={resolveAssetUrl(artist.portrait)}
                          alt={artist.name}
                          className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-[var(--ui-card-border)]"
                        />
                        <div className="min-w-0 flex-1">
                          <div style={{ color: 'var(--ui-text-color)' }} className="font-bold text-sm truncate">{artist.name}</div>
                          <div style={{ color: 'var(--ui-subtext)' }} className="text-xs truncate">
                            {copy.artistProfileLabel} · {artist.movement} · {artist.lifespan}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  {results.map((baseArt) => {
                    const art = localizeArtwork(baseArt, lang);
                    return (
                      <button
                        key={art.id}
                        type="button"
                        role="option"
                        onClick={() => {
                          soundEngine.playTap();
                          setDropdownOpen(false);
                          setQuery('');
                          onSelectArtwork(art.id);
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-start hover:bg-[var(--ui-card-bg)] border-b border-[var(--ui-card-border)] last:border-b-0 transition-colors"
                      >
                        <img
                          src={resolveAssetUrl(art.image)}
                          alt={art.title}
                          style={{ objectPosition: getArtworkCardPosition(art.id) }}
                          className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[var(--ui-card-border)]"
                        />
                        <div className="min-w-0 flex-1">
                          <div style={{ color: 'var(--ui-text-color)' }} className="font-bold text-sm truncate">{art.title}</div>
                          <div style={{ color: 'var(--ui-subtext)' }} className="text-xs truncate">
                            {art.artist} · {art.year} · {art.movement}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Navigation Drawer Menu */}
      {menuOpen && (
        <nav
          aria-label={copy.navAria}
          style={{ backgroundColor: 'var(--art-frame-bg, #FBF4E2)', borderColor: 'var(--art-frame-border, #9D9676)' }}
          className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-14 w-64 border rounded-2xl shadow-xl p-2 z-50 backdrop-blur-md`}
        >
          {[
            { label: copy.navHome, action: () => onNavigate('home') },
            ...(onOpenAuth
              ? [
                  {
                    label: currentUser
                      ? copy.navAccountUser(currentUser.displayName)
                      : copy.navAccountGuest,
                    action: () => onOpenAuth(currentUser ? 'favorites' : 'signin')
                  },
                  {
                    label: copy.navFavorites,
                    action: () => onOpenAuth('favorites')
                  },
                  {
                    label: copy.navArchive,
                    action: () => onOpenAuth('archive')
                  }
                ]
              : []),
            { label: copy.navHistory, action: () => onNavigate('history') },
            { label: copy.navStyles, action: () => onNavigate('styles') },
            { label: copy.navArtists, action: () => onNavigate('artists') },
            { label: copy.navQuiz, action: () => onNavigate('quiz') },
            { label: copy.navJigsaw, action: () => onNavigate('jigsaw') },
            { label: copy.navGuess, action: () => onNavigate('guess') },
            { label: copy.navColoring, action: () => onNavigate('coloring') },
            { label: copy.navMusic, action: () => onNavigate('music') },
            { label: copy.navAbout, action: onOpenAbout },
            { label: copy.navContact, action: onOpenContact }
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setMenuOpen(false);
                item.action();
              }}
              style={{ color: 'var(--ui-text-color)' }}
              className="w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[var(--ui-card-bg)] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
