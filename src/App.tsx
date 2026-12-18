import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArtistDetailView } from './components/ArtistDetailView';
import { ArtistsGalleryView } from './components/ArtistsGalleryView';
import { ArtStylesView } from './components/ArtStylesView';
import { ArtworkDetailView } from './components/ArtworkDetailView';
import { AuthModal } from './components/AuthModal';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import { ColoringGame } from './components/ColoringGame';
import { Footer } from './components/Footer';
import { GuessGame } from './components/GuessGame';
import { Header, type AppView } from './components/Header';
import { HistoryGalleryView } from './components/HistoryGalleryView';
import { HomeView } from './components/HomeView';
import { JigsawGame } from './components/JigsawGame';
import { AboutModal, ContactModal } from './components/Modals';
import { MusicView } from './components/MusicView';
import { PersistentMusicBar } from './components/PersistentMusicBar';
import { QuizView } from './components/QuizView';
import {
  BACKGROUND_ROTATION_INTERVAL_MS,
  IMPRESSIONIST_BACKGROUNDS,
  getNextBackgroundIndex
} from './data/backgrounds';
import { resolveAssetUrl } from './utils/assetUrl';
import {
  getAdminAuthToken,
  getCurrentUser,
  getGuestLikes,
  getGuestArchive,
  getArtworkLikeCount,
  isAdmin,
  isArtworkLiked,
  isArtworkArchived,
  toggleFavoriteArtwork,
  toggleArchiveArtwork,
  recordCompletedQuiz,
  type PublicUser
} from './utils/auth';
import { QUIZ_LEVELS } from './data/quizzes';
import { unlockNextQuizLevel } from './utils/gameLogic';
import {
  DEFAULT_MUSIC_TRACKS,
  canDeleteMusicTrack,
  deleteAudioBlob,
  deleteSharedTrackOnServer,
  deleteUploadedTrackById,
  fetchSharedTracksFromServer,
  getAllMusicTracks,
  getMusicPlaybackState,
  getNextTrackId,
  getPrevTrackId,
  getStoredUploadedTracks,
  loadAudioBlob,
  loadAudioBlobUrl,
  mergeSharedMusicTracks,
  saveMusicPlaybackState,
  saveUploadedTrack,
  uploadTrackToServer,
  type MusicTrack
} from './utils/musicStorage';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedArtworkId, setSelectedArtworkId] = useState<string>('starry_night');
  const [selectedArtistId, setSelectedArtistId] = useState<string>('van_gogh');
  const [selectedStyleId, setSelectedStyleId] = useState<string>('renaissance');
  const [activeQuizLevel, setActiveQuizLevel] = useState<number>(1);
  const [maxUnlockedQuizLevel, setMaxUnlockedQuizLevel] = useState<number>(1);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);

  // Authentication & Favorites/Archive state
  const [currentUser, setCurrentUser] = useState<PublicUser | null>(() => getCurrentUser());
  const [guestLikes, setGuestLikes] = useState<string[]>(() => getGuestLikes());
  const [guestArchive, setGuestArchive] = useState<string[]>(() => getGuestArchive());
  const [, setLikesVersion] = useState(0);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<
    'signin' | 'signup' | 'profile' | 'favorites' | 'archive' | 'quizzes' | 'accounts'
  >('signin');

  // Music section & persistent audio playback state
  const [tracks, setTracks] = useState<MusicTrack[]>(() => getAllMusicTracks());
  const [currentTrackId, setCurrentTrackId] = useState<string>(
    () => getMusicPlaybackState().currentTrackId
  );
  const [playerBarVisible, setPlayerBarVisible] = useState<boolean>(
    () => getMusicPlaybackState().playerBarVisible
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldAutoPlayRef = useRef(false);

  const activeTrack =
    tracks.find((t) => t.id === currentTrackId) ?? tracks[0] ?? DEFAULT_MUSIC_TRACKS[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBgIndex((prev) => getNextBackgroundIndex(prev, IMPRESSIONIST_BACKGROUNDS.length));
    }, BACKGROUND_ROTATION_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  // Hydrate existing local/IndexedDB tracks AND merge shared tracks from server without wiping anything
  useEffect(() => {
    let active = true;
    const syncSharedPlaylist = async () => {
      const localStored = getStoredUploadedTracks();
      const hydratedLocal = await Promise.all(
        localStored.map(async (track) => {
          if (!track.isBuiltIn && track.hasStoredBlob) {
            const blobUrl = await loadAudioBlobUrl(track.id);
            if (blobUrl) {
              return { ...track, audioUrl: blobUrl };
            }
          }
          return track;
        })
      );

      if (active) {
        setTracks((prev) => {
          const prevServer = prev.filter(
            (t) => !t.isBuiltIn && t.audioUrl.startsWith('/api/music/')
          );
          return mergeSharedMusicTracks(prevServer, hydratedLocal);
        });
      }

      const serverTracks = await fetchSharedTracksFromServer();
      if (!active || !serverTracks) return;

      // Sync any pre-existing local-only uploaded tracks up to shared server once so they are visible to all users
      const serverIds = new Set(serverTracks.map((t) => t.id));
      const syncedAdditions: MusicTrack[] = [];
      for (const localTrack of hydratedLocal) {
        if (serverIds.has(localTrack.id)) continue;
        let audioBlob: Blob | null = null;
        if (localTrack.hasStoredBlob) {
          audioBlob = await loadAudioBlob(localTrack.id);
        } else if (localTrack.audioUrl.startsWith('data:audio/')) {
          try {
            const resp = await fetch(localTrack.audioUrl);
            audioBlob = await resp.blob();
          } catch {
            audioBlob = null;
          }
        }
        if (audioBlob) {
          const uploaded = await uploadTrackToServer(
            localTrack,
            audioBlob,
            getAdminAuthToken()
          );
          if (uploaded) {
            syncedAdditions.push(uploaded);
          }
        }
      }

      if (active) {
        setTracks(
          mergeSharedMusicTracks([...syncedAdditions, ...serverTracks], hydratedLocal)
        );
      }
    };

    void syncSharedPlaylist();
    return () => {
      active = false;
    };
  }, [view, authModalOpen]);

  useEffect(() => {
    saveMusicPlaybackState({
      currentTrackId: activeTrack.id,
      playerBarVisible
    });
  }, [activeTrack.id, playerBarVisible]);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (audioEl.readyState >= 1 && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      setAudioDuration(audioEl.duration);
    }
    if (shouldAutoPlayRef.current) {
      shouldAutoPlayRef.current = false;
      audioEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeTrack.id, activeTrack.audioUrl]);

  const activeBg = IMPRESSIONIST_BACKGROUNDS[bgIndex] ?? IMPRESSIONIST_BACKGROUNDS[0];
  const frameThemeStyle = {
    '--art-frame-bg': activeBg.frameBg,
    '--art-frame-border': activeBg.frameBorder,
    '--ui-btn-bg': activeBg.buttonBg,
    '--ui-btn-text': activeBg.buttonText,
    '--ui-search-bg': activeBg.searchBg,
    '--ui-search-border': activeBg.searchBorder,
    '--ui-search-icon': activeBg.searchIcon,
    '--ui-text-color': activeBg.textColor,
    '--ui-accent': activeBg.accentColor,
    '--ui-card-bg': activeBg.cardBg,
    '--ui-card-border': activeBg.cardBorder,
    '--ui-subtext': activeBg.subtext
  } as CSSProperties;

  const navigateTo = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArtwork = (id: string) => {
    setSelectedArtworkId(id);
    navigateTo('detail');
  };

  const handleSelectArtist = (artistId: string) => {
    setSelectedArtistId(artistId);
    navigateTo('artist');
  };

  const handleSelectStyle = (styleId: string) => {
    setSelectedStyleId(styleId);
    navigateTo('styles');
  };

  const handleStartQuiz = (level: number) => {
    setActiveQuizLevel(level);
    navigateTo('quiz');
  };

  const checkIsLiked = (artworkId: string): boolean => {
    return isArtworkLiked(artworkId, currentUser, guestLikes);
  };

  const checkIsArchived = (artworkId: string): boolean => {
    return isArtworkArchived(artworkId, currentUser, guestArchive);
  };

  const handleToggleLike = (artworkId: string) => {
    const res = toggleFavoriteArtwork(artworkId, currentUser);
    if (currentUser) {
      setCurrentUser((prev) => (prev ? { ...prev, favorites: res.favorites } : null));
    } else {
      setGuestLikes(res.favorites);
    }
    setLikesVersion((v) => v + 1);
  };

  const handleToggleArchive = (artworkId: string) => {
    const res = toggleArchiveArtwork(artworkId, currentUser);
    if (currentUser) {
      setCurrentUser((prev) => (prev ? { ...prev, archive: res.archive } : null));
    } else {
      setGuestArchive(res.archive);
    }
  };

  const handleQuizComplete = (
    completedLevel: number,
    passed: boolean,
    score = 3,
    total = 4
  ) => {
    if (passed) {
      soundEngine.playCelebration();
      setCelebrationKey((k) => k + 1);
      setMaxUnlockedQuizLevel((prev) =>
        unlockNextQuizLevel(prev, completedLevel, true, QUIZ_LEVELS.length)
      );
    } else {
      soundEngine.playWrong();
    }

    // Persist completed quiz in active user account
    const quizRes = recordCompletedQuiz(
      {
        level: completedLevel,
        score,
        total,
        passed
      },
      currentUser
    );

    if (quizRes.user) {
      setCurrentUser(quizRes.user);
    }
  };

  const handleOpenAuth = (
    tab?: 'signin' | 'signup' | 'profile' | 'favorites' | 'archive' | 'quizzes' | 'accounts'
  ) => {
    setAuthModalTab(tab || (currentUser ? 'favorites' : 'signin'));
    setAuthModalOpen(true);
  };

  const handleSelectAndPlayTrack = (trackId: string) => {
    const audioEl = audioRef.current;
    if (trackId === activeTrack.id && audioEl) {
      setPlayerBarVisible(true);
      audioEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }
    const targetTrack = tracks.find((t) => t.id === trackId);
    shouldAutoPlayRef.current = true;
    setCurrentTrackId(trackId);
    setPlayerBarVisible(true);
    setAudioCurrentTime(0);
    setAudioDuration(targetTrack?.duration ?? 0);
  };

  const handleTogglePlay = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    setPlayerBarVisible(true);
    if (audioEl.paused) {
      audioEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audioEl.pause();
      setIsPlaying(false);
    }
  };

  const handleNextTrack = () => {
    const nextId = getNextTrackId(tracks, activeTrack.id);
    if (!nextId) return;
    const nextTrack = tracks.find((t) => t.id === nextId);
    shouldAutoPlayRef.current = true;
    setCurrentTrackId(nextId);
    setPlayerBarVisible(true);
    setAudioCurrentTime(0);
    setAudioDuration(nextTrack?.duration ?? 0);
  };

  const handlePrevTrack = () => {
    const prevId = getPrevTrackId(tracks, activeTrack.id);
    if (!prevId) return;
    const prevTrack = tracks.find((t) => t.id === prevId);
    shouldAutoPlayRef.current = true;
    setCurrentTrackId(prevId);
    setPlayerBarVisible(true);
    setAudioCurrentTime(0);
    setAudioDuration(prevTrack?.duration ?? 0);
  };

  const handleSeekAudio = (time: number) => {
    const audioEl = audioRef.current;
    if (!audioEl || !Number.isFinite(time)) return;
    const maxDur =
      Number.isFinite(audioEl.duration) && audioEl.duration > 0
        ? audioEl.duration
        : audioDuration;
    const clamped =
      maxDur > 0 ? Math.max(0, Math.min(time, maxDur)) : Math.max(0, time);
    if (audioEl.readyState >= 1) {
      audioEl.currentTime = clamped;
    }
    setAudioCurrentTime(clamped);
  };

  const handleAddTrack = (newTrack: MusicTrack) => {
    const updated = saveUploadedTrack(newTrack).map((t) =>
      t.id === newTrack.id ? newTrack : t
    );
    setTracks((prev) => {
      const existingUrlMap = new Map(prev.map((p) => [p.id, p.audioUrl]));
      return updated.map((item) =>
        item.id === newTrack.id
          ? newTrack
          : { ...item, audioUrl: existingUrlMap.get(item.id) || item.audioUrl }
      );
    });
    shouldAutoPlayRef.current = true;
    setCurrentTrackId(newTrack.id);
    setPlayerBarVisible(true);
    setAudioCurrentTime(0);
    setAudioDuration(newTrack.duration ?? 0);
  };

  const handleDeleteTrack = async (trackId: string): Promise<boolean> => {
    const targetTrack = tracks.find((t) => t.id === trackId);
    if (!targetTrack || !canDeleteMusicTrack(targetTrack, isAdmin(currentUser))) {
      return false;
    }

    const isServerTrack = targetTrack.audioUrl.startsWith('/api/music/');
    if (isServerTrack) {
      const serverRes = await deleteSharedTrackOnServer(trackId, getAdminAuthToken());
      if (!serverRes.ok) {
        return false;
      }
    } else {
      await deleteSharedTrackOnServer(trackId, getAdminAuthToken());
    }

    void deleteAudioBlob(trackId);
    deleteUploadedTrackById(trackId);

    setTracks((prev) => {
      const remaining = prev.filter((item) => item.id !== trackId);
      if (currentTrackId === trackId) {
        const fallbackId = remaining[0]?.id || DEFAULT_MUSIC_TRACKS[0].id;
        setCurrentTrackId(fallbackId);
        setIsPlaying(false);
        setAudioCurrentTime(0);
        setAudioDuration(remaining[0]?.duration ?? 0);
      }
      return remaining;
    });

    return true;
  };

  const handleClosePlayerBar = () => {
    const audioEl = audioRef.current;
    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    setIsPlaying(false);
    setPlayerBarVisible(false);
  };

  return (
    <div
      style={frameThemeStyle}
      data-bg-id={activeBg.id}
      data-bg-tone={activeBg.tone}
      className="relative min-h-screen flex flex-col text-[#3E352B]"
    >
      {/* Shared persistent HTML5 audio element across all views */}
      <audio
        ref={audioRef}
        src={activeTrack?.audioUrl ? resolveAssetUrl(activeTrack.audioUrl) : undefined}
        preload="metadata"
        onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setAudioDuration(e.currentTarget.duration)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleNextTrack}
      />

      {/* Fixed Impressionist painting background with smooth 2-minute crossfade */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F5E9C7]"
      >
        {IMPRESSIONIST_BACKGROUNDS.map((bg, i) => (
          <img
            key={bg.id}
            src={resolveAssetUrl(bg.image)}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover scale-[1.05] transition-opacity duration-1000 ease-in-out ${
              i === bgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div
          style={{ backgroundColor: activeBg.veilBg }}
          className="absolute inset-0 transition-colors duration-1000 ease-in-out"
        />
      </div>

      <CelebrationOverlay triggerKey={celebrationKey} />

      <div className="relative z-10 flex flex-col flex-1">
        {playerBarVisible && activeTrack && (
          <PersistentMusicBar
            track={activeTrack}
            isPlaying={isPlaying}
            currentTime={audioCurrentTime}
            duration={audioDuration}
            onTogglePlay={handleTogglePlay}
            onNext={handleNextTrack}
            onPrev={handlePrevTrack}
            onSeek={handleSeekAudio}
            onOpenMusicView={() => navigateTo('music')}
            onCloseBar={handleClosePlayerBar}
          />
        )}

        <Header
          currentView={view}
          onNavigate={navigateTo}
          onSelectArtwork={handleSelectArtwork}
          onSelectArtist={handleSelectArtist}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenContact={() => handleOpenAuth('signin')}
          currentUser={currentUser}
          onOpenAuth={handleOpenAuth}
        />

        <main className="flex-1">
          {view === 'home' && (
            <HomeView
              maxUnlockedQuizLevel={maxUnlockedQuizLevel}
              onSelectArtwork={handleSelectArtwork}
              onSelectArtist={handleSelectArtist}
              onSelectStyle={handleSelectStyle}
              onStartQuiz={handleStartQuiz}
              onNavigate={navigateTo}
              isLiked={checkIsLiked}
              onToggleLike={handleToggleLike}
            />
          )}

          {view === 'detail' && (
            <ArtworkDetailView
              artworkId={selectedArtworkId}
              onSelectArtwork={handleSelectArtwork}
              onSelectArtist={handleSelectArtist}
              isLiked={checkIsLiked(selectedArtworkId)}
              onToggleLike={handleToggleLike}
              likeCount={getArtworkLikeCount(selectedArtworkId)}
              isArchived={checkIsArchived(selectedArtworkId)}
              onToggleArchive={handleToggleArchive}
            />
          )}

          {view === 'history' && (
            <HistoryGalleryView
              onSelectArtwork={handleSelectArtwork}
              isLiked={checkIsLiked}
              onToggleLike={handleToggleLike}
            />
          )}

          {view === 'artists' && (
            <ArtistsGalleryView onSelectArtist={handleSelectArtist} />
          )}

          {view === 'styles' && (
            <ArtStylesView
              initialStyleId={selectedStyleId}
              onSelectArtist={handleSelectArtist}
            />
          )}

          {view === 'artist' && (
            <ArtistDetailView
              artistId={selectedArtistId}
              onSelectArtist={handleSelectArtist}
              onSelectArtwork={handleSelectArtwork}
              onBackToArtists={() => navigateTo('artists')}
              isLiked={checkIsLiked}
              onToggleLike={handleToggleLike}
            />
          )}

          {view === 'quiz' && (
            <QuizView
              level={activeQuizLevel}
              onComplete={handleQuizComplete}
              onBackHome={() => navigateTo('home')}
            />
          )}

          {view === 'jigsaw' && (
            <JigsawGame onCelebrate={() => setCelebrationKey((k) => k + 1)} />
          )}

          {view === 'guess' && (
            <GuessGame onCelebrate={() => setCelebrationKey((k) => k + 1)} />
          )}

          {view === 'coloring' && <ColoringGame />}

          {view === 'music' && activeTrack && (
            <MusicView
              tracks={tracks}
              currentTrack={activeTrack}
              isPlaying={isPlaying}
              currentTime={audioCurrentTime}
              duration={audioDuration}
              currentUser={currentUser}
              onSelectAndPlayTrack={handleSelectAndPlayTrack}
              onTogglePlay={handleTogglePlay}
              onNext={handleNextTrack}
              onPrev={handlePrevTrack}
              onSeek={handleSeekAudio}
              onAddTrack={handleAddTrack}
              onDeleteTrack={handleDeleteTrack}
            />
          )}
        </main>

        <Footer
          onNavigate={navigateTo}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenContact={() => handleOpenAuth('signin')}
        />
      </div>

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentUser={currentUser}
        onUserChange={(u) => {
          setCurrentUser(u);
          setGuestLikes(getGuestLikes());
          setGuestArchive(getGuestArchive());
        }}
        onSelectArtwork={handleSelectArtwork}
        onToggleLike={handleToggleLike}
        onToggleArchive={handleToggleArchive}
        tracks={tracks}
        onDeleteTrack={handleDeleteTrack}
        initialTab={authModalTab}
      />

      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
