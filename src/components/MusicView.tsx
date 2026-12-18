import { useRef, useState, type FormEvent } from 'react';
import {
  Disc3,
  ImagePlus,
  Music,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Trash2,
  Upload
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeMusicTrack } from '../i18n/data/gamesAndMovementsEn';
import {
  UI_COPY,
  formatAudioTimeLocalized,
  formatNumber,
  translateMusicError
} from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import {
  CURATED_AVATARS,
  getAdminAuthToken,
  isAdmin,
  refreshAdminAuthToken,
  sanitizeInput,
  type PublicUser
} from '../utils/auth';
import {
  DEFAULT_GUEST_UPLOADER_AVATAR,
  DEFAULT_TRACK_COVER,
  SITE_LOGO_AVATAR,
  canDeleteMusicTrack,
  persistUploadedAudioSource,
  prepareCoverArtDataUrl,
  readAudioFileDuration,
  uploadTrackToServer,
  validateAudioDuration,
  validateAudioFile,
  validateImageFile,
  type MusicTrack
} from '../utils/musicStorage';
import { soundEngine } from '../utils/soundEngine';

interface MusicViewProps {
  tracks: MusicTrack[];
  currentTrack: MusicTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  currentUser: PublicUser | null;
  onSelectAndPlayTrack: (trackId: string) => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onAddTrack: (track: MusicTrack) => void;
  onDeleteTrack: (trackId: string) => Promise<boolean> | boolean | void;
}

export function MusicView({
  tracks,
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  currentUser,
  onSelectAndPlayTrack,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onAddTrack,
  onDeleteTrack
}: MusicViewProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].music;
  const displayCurrentTrack = localizeMusicTrack(currentTrack, lang);

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [guestUploaderName, setGuestUploaderName] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioDurationSec, setAudioDurationSec] = useState<number | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>('');
  const [error, setError] = useState('');
  const [addedTrackTitle, setAddedTrackTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [pendingDeleteTrackId, setPendingDeleteTrackId] = useState<string | null>(null);
  const [adminConfirmPassword, setAdminConfirmPassword] = useState('');
  const [adminConfirmError, setAdminConfirmError] = useState('');

  const audioInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const safeDuration =
    Number.isFinite(duration) && duration > 0
      ? duration
      : currentTrack.duration && Number.isFinite(currentTrack.duration)
        ? currentTrack.duration
        : 0;

  const handleAudioChange = async (file: File | null) => {
    setError('');
    setAddedTrackTitle('');
    setAudioDurationSec(null);
    if (!file) {
      setAudioFile(null);
      return;
    }
    const validation = validateAudioFile(file);
    if (!validation.valid) {
      setError(validation.error || 'فایل صوتی معتبر نیست.');
      setAudioFile(null);
      return;
    }
    const detectedDuration = await readAudioFileDuration(file);
    const durationValidation = validateAudioDuration(detectedDuration);
    if (!durationValidation.valid) {
      setError(durationValidation.error || 'مدت‌زمان فایل صوتی بیش از حد مجاز است.');
      setAudioFile(null);
      if (audioInputRef.current) audioInputRef.current.value = '';
      return;
    }
    setAudioDurationSec(detectedDuration);
    setAudioFile(file);
  };

  const handleCoverChange = async (file: File | null) => {
    setError('');
    if (!file) {
      setCoverPreview('');
      return;
    }
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error || 'تصویر کاور معتبر نیست.');
      return;
    }
    try {
      const prepared = await prepareCoverArtDataUrl(file);
      setCoverPreview(prepared);
    } catch {
      setError('بارگذاری تصویر کاور با خطا مواجه شد.');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setAddedTrackTitle('');

    const cleanTitle = sanitizeInput(title, 80);
    const cleanArtist = sanitizeInput(artist, 80);
    if (!cleanTitle) {
      setError('لطفاً عنوان ترانه را وارد کنید.');
      return;
    }
    if (!cleanArtist) {
      setError('لطفاً نام خواننده یا هنرمند را وارد کنید.');
      return;
    }
    if (!audioFile) {
      setError('لطفاً فایل صوتی را انتخاب کنید.');
      return;
    }

    setUploading(true);
    try {
      const trackId = `track_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const { audioUrl, hasStoredBlob } = await persistUploadedAudioSource(trackId, audioFile);

      const uploaderIsAdmin = isAdmin(currentUser);
      const uploaderName = currentUser
        ? currentUser.displayName
        : sanitizeInput(guestUploaderName, 40) || 'مهمان آرت‌زی';
      const uploaderAvatar =
        currentUser?.avatar || CURATED_AVATARS[1]?.url || DEFAULT_GUEST_UPLOADER_AVATAR;

      const createdTrack: MusicTrack = {
        id: trackId,
        title: cleanTitle,
        artist: cleanArtist,
        coverUrl: coverPreview || DEFAULT_TRACK_COVER,
        audioUrl,
        uploaderName,
        uploaderAvatar,
        isBuiltIn: false,
        uploadedByAdmin: uploaderIsAdmin,
        hasStoredBlob,
        duration: audioDurationSec ?? undefined,
        createdAt: new Date().toISOString()
      };

      const serverTrack = await uploadTrackToServer(
        createdTrack,
        audioFile,
        getAdminAuthToken(),
        audioFile.name
      );
      const finalTrack: MusicTrack = serverTrack
        ? {
            ...createdTrack,
            ...serverTrack,
            audioUrl: serverTrack.audioUrl || createdTrack.audioUrl,
            uploadedByAdmin: uploaderIsAdmin || Boolean(serverTrack.uploadedByAdmin)
          }
        : createdTrack;

      onAddTrack(finalTrack);
      soundEngine.playSnap();
      setTitle('');
      setArtist('');
      setGuestUploaderName('');
      setAudioFile(null);
      setAudioDurationSec(null);
      setCoverPreview('');
      if (audioInputRef.current) audioInputRef.current.value = '';
      if (coverInputRef.current) coverInputRef.current.value = '';
      setAddedTrackTitle(createdTrack.title);
    } catch {
      setError('افزودن فایل صوتی با خطا روبه‌رو شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 pt-3 pb-12 space-y-6">
      <div className="text-center">
        <h1
          style={{ color: 'var(--ui-text-color, #3E352B)' }}
          className="text-3xl font-black"
        >
          {copy.pageTitle}
        </h1>
        <p
          style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
          className="text-sm mt-1"
        >
          {copy.pageSubtitle}
        </p>
      </div>

      {/* Main Active Player Showcase Card */}
      <section
        aria-label={copy.mainPlayerAria}
        style={{
          backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="border rounded-[26px] p-5 sm:p-7 backdrop-blur-[2px] shadow-sm transition-colors duration-700"
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Square Album Cover */}
          <div className="relative shrink-0">
            <div
              style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-[22px] overflow-hidden border-2 shadow-lg bg-black/10"
            >
              <img
                src={resolveAssetUrl(displayCurrentTrack.coverUrl)}
                alt={displayCurrentTrack.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              aria-hidden="true"
              style={{
                backgroundColor: 'var(--ui-btn-bg, #444D36)',
                color: 'var(--ui-btn-text, #FAF8F0)'
              }}
              className={`absolute -bottom-2 ${
                isRtl ? '-left-2' : '-right-2'
              } w-10 h-10 rounded-full flex items-center justify-center shadow-md border-2 border-[#FAF8F0]`}
            >
              <Disc3 className={`w-5 h-5 ${isPlaying ? 'animate-spin' : ''}`} />
            </span>
          </div>

          {/* Track Metadata, Static Uploader Info & Controls */}
          <div className="flex-1 w-full text-center md:text-start space-y-3.5">
            <div>
              <h2
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="text-2xl font-black"
              >
                {displayCurrentTrack.title}
              </h2>
              <p
                style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
                className="text-sm font-bold mt-1"
              >
                {displayCurrentTrack.artist}
              </p>
            </div>

            {/* Static Uploader Attribution (Non-clickable, no profile navigation or chat) */}
            <div className="flex items-center justify-center md:justify-start">
              <div
                aria-label={copy.uploadedByAria(displayCurrentTrack.uploaderName)}
                style={{
                  backgroundColor: 'var(--ui-card-bg, #EAE0C1)',
                  borderColor: 'var(--ui-card-border, #C3B693)',
                  color: 'var(--ui-text-color, #3E352B)'
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold select-none"
              >
                <span className="w-5 h-5 rounded-full overflow-hidden shrink-0 border border-black/15 bg-[#FAF6E8] flex items-center justify-center">
                  <img
                    src={resolveAssetUrl(displayCurrentTrack.uploaderAvatar)}
                    alt=""
                    className={
                      displayCurrentTrack.isBuiltIn ||
                      displayCurrentTrack.uploaderAvatar === SITE_LOGO_AVATAR
                        ? 'w-[190%] max-w-none translate-y-[2%]'
                        : 'w-full h-full object-cover'
                    }
                  />
                </span>
                <span style={{ color: 'var(--ui-subtext, #6C5F4E)' }}>
                  {displayCurrentTrack.uploadedByAdmin && !displayCurrentTrack.isBuiltIn
                    ? copy.uploadedByAdmin
                    : copy.uploadedByLabel}
                </span>
                {!(displayCurrentTrack.uploadedByAdmin && !displayCurrentTrack.isBuiltIn) && (
                  <span>{displayCurrentTrack.uploaderName}</span>
                )}
              </div>
            </div>

            {/* Seek Slider & Timestamps */}
            <div className="space-y-1.5 pt-1">
              <input
                type="range"
                min={0}
                max={safeDuration || 100}
                step={0.1}
                value={safeDuration > 0 ? Math.min(currentTime, safeDuration) : 0}
                disabled={safeDuration === 0}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label={copy.seekMainAria}
                className="w-full accent-[var(--ui-accent)] h-2 cursor-pointer"
              />
              <div
                style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
                className="flex items-center justify-between text-xs font-bold tabular-nums"
              >
                <span>{formatAudioTimeLocalized(currentTime, lang)}</span>
                <span>{formatAudioTimeLocalized(safeDuration, lang)}</span>
              </div>
            </div>

            {/* Player Transport Controls */}
            <div dir="ltr" className="flex items-center justify-center md:justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onPrev}
                aria-label={copy.prevTrackAria}
                style={{
                  backgroundColor: 'var(--ui-card-bg, #EAE0C1)',
                  borderColor: 'var(--ui-card-border, #C3B693)',
                  color: 'var(--ui-text-color, #3E352B)'
                }}
                className="w-11 h-11 rounded-full border flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
              >
                <SkipBack className="w-5 h-5" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? copy.pauseAria : copy.playAria}
                style={{
                  backgroundColor: 'var(--ui-btn-bg, #444D36)',
                  color: 'var(--ui-btn-text, #FAF8F0)'
                }}
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current translate-x-[1px]" />
                )}
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label={copy.nextTrackAria}
                style={{
                  backgroundColor: 'var(--ui-card-bg, #EAE0C1)',
                  borderColor: 'var(--ui-card-border, #C3B693)',
                  color: 'var(--ui-text-color, #3E352B)'
                }}
                className="w-11 h-11 rounded-full border flex items-center justify-center hover:scale-105 transition-transform shadow-xs"
              >
                <SkipForward className="w-5 h-5" strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Track List */}
        <section
          aria-label={copy.trackListAria}
          style={{
            backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
            borderColor: 'var(--art-frame-border, #9D9676)'
          }}
          className="lg:col-span-7 border rounded-[24px] p-4 sm:p-5 space-y-3 backdrop-blur-[2px]"
        >
          <div className="flex items-center justify-between px-1">
            <h2
              style={{ color: 'var(--ui-text-color, #3E352B)' }}
              className="text-lg font-black flex items-center gap-2"
            >
              <Music className="w-5 h-5" style={{ color: 'var(--ui-accent)' }} />
              <span>{copy.trackListHeading}</span>
            </h2>
            <span
              style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
              className="text-xs font-bold"
            >
              {copy.trackCount(formatNumber(tracks.length, lang))}
            </span>
          </div>

          <div className="space-y-2.5">
            {tracks.map((rawTrack) => {
              const track = localizeMusicTrack(rawTrack, lang);
              const isCurrent = track.id === currentTrack.id;
              const isThisPlaying = isCurrent && isPlaying;
              return (
                <div
                  key={track.id}
                  data-testid={`music-track-${track.id}`}
                  style={{
                    backgroundColor: 'var(--ui-card-bg, #EAE0C1)',
                    borderColor: isCurrent
                      ? 'var(--ui-accent, #7D938B)'
                      : 'var(--ui-card-border, #C3B693)'
                  }}
                  className={`border rounded-[18px] p-3 flex items-center justify-between gap-3 transition-all ${
                    isCurrent ? 'ring-1 ring-[var(--ui-accent)] shadow-sm' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
                      className="w-14 h-14 rounded-xl overflow-hidden border shrink-0 bg-black/10"
                    >
                      <img
                        src={resolveAssetUrl(track.coverUrl)}
                        alt={track.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 text-start space-y-1">
                      <h3
                        style={{ color: 'var(--ui-text-color, #3E352B)' }}
                        className="text-sm font-black truncate"
                      >
                        {track.title}
                      </h3>
                      <p
                        style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
                        className="text-xs font-semibold truncate"
                      >
                        {track.artist}
                      </p>

                      {/* Static uploader attribution only (non-clickable) */}
                      <div
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold select-none"
                        style={{ color: 'var(--ui-subtext, #6C5F4E)' }}
                      >
                        <span className="w-4 h-4 rounded-full overflow-hidden border border-black/15 shrink-0 bg-[#FAF6E8] flex items-center justify-center">
                          <img
                            src={resolveAssetUrl(track.uploaderAvatar)}
                            alt=""
                            className={
                              track.isBuiltIn || track.uploaderAvatar === SITE_LOGO_AVATAR
                                ? 'w-[190%] max-w-none translate-y-[2%]'
                                : 'w-full h-full object-cover'
                            }
                          />
                        </span>
                        <span>
                          {track.uploadedByAdmin && !track.isBuiltIn
                            ? copy.uploadedByAdmin
                            : copy.uploaderShort(track.uploaderName)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (isCurrent) {
                          onTogglePlay();
                        } else {
                          onSelectAndPlayTrack(track.id);
                        }
                      }}
                      aria-label={
                        isThisPlaying
                          ? copy.pauseTrackAria(track.title)
                          : copy.playTrackAria(track.title)
                      }
                      style={{
                        backgroundColor: 'var(--ui-btn-bg, #444D36)',
                        color: 'var(--ui-btn-text, #FAF8F0)'
                      }}
                      className="w-10 h-10 rounded-full flex items-center justify-center shadow-xs hover:scale-105 transition-transform"
                    >
                      {isThisPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current translate-x-[1px]" />
                      )}
                    </button>

                    {canDeleteMusicTrack(rawTrack, isAdmin(currentUser)) && (
                      <button
                        type="button"
                        onClick={async () => {
                          soundEngine.playTap();
                          const ok = await onDeleteTrack(track.id);
                          if (ok === false) {
                            setPendingDeleteTrackId(track.id);
                            setAdminConfirmError('');
                          }
                        }}
                        aria-label={copy.deleteTrackAria(track.title)}
                        style={{
                          color: 'var(--ui-subtext, #6C5F4E)',
                          borderColor: 'var(--ui-card-border, #C3B693)'
                        }}
                        className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-black/5 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {pendingDeleteTrackId && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setAdminConfirmError('');
                const token = await refreshAdminAuthToken(adminConfirmPassword);
                if (!token) {
                  setAdminConfirmError('رمز عبور مدیریت نادرست است.');
                  return;
                }
                const ok = await onDeleteTrack(pendingDeleteTrackId);
                if (ok !== false) {
                  setPendingDeleteTrackId(null);
                  setAdminConfirmPassword('');
                }
              }}
              className="bg-amber-50 border border-amber-300 rounded-2xl p-3 space-y-2 text-xs text-start"
            >
              <div className="font-bold text-amber-950">{copy.deleteConfirmPrompt}</div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="password"
                  value={adminConfirmPassword}
                  onChange={(e) => setAdminConfirmPassword(e.target.value)}
                  placeholder={copy.adminPasswordPlaceholder}
                  required
                  className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs text-[#3E352B]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700"
                >
                  {copy.confirmDelete}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPendingDeleteTrackId(null);
                    setAdminConfirmPassword('');
                    setAdminConfirmError('');
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-black/10 text-[#3E352B] font-bold"
                >
                  {copy.cancel}
                </button>
              </div>
              {adminConfirmError && (
                <div className="text-rose-700 font-bold">
                  {translateMusicError(adminConfirmError, lang)}
                </div>
              )}
            </form>
          )}
        </section>

        {/* Upload / Add Track Form */}
        <section
          aria-label={copy.uploadHeading}
          style={{
            backgroundColor: 'var(--ui-card-bg, #EAE0C1)',
            borderColor: 'var(--ui-card-border, #9D9676)'
          }}
          className="lg:col-span-5 border rounded-[24px] p-5 space-y-4 shadow-xs"
        >
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5" style={{ color: 'var(--ui-accent)' }} />
            <h2
              style={{ color: 'var(--ui-text-color, #3E352B)' }}
              className="text-lg font-black"
            >
              {copy.uploadHeading}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-start">
            <div>
              <label
                htmlFor="music-title-input"
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="block text-xs font-bold mb-1"
              >
                {copy.titleLabel}
              </label>
              <input
                id="music-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={copy.titlePlaceholder}
                className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6E8] border border-[#C3B693] text-sm text-[#3E352B] focus:outline-none focus:border-[#444D36]"
              />
            </div>

            <div>
              <label
                htmlFor="music-artist-input"
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="block text-xs font-bold mb-1"
              >
                {copy.artistLabel}
              </label>
              <input
                id="music-artist-input"
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder={copy.artistPlaceholder}
                className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6E8] border border-[#C3B693] text-sm text-[#3E352B] focus:outline-none focus:border-[#444D36]"
              />
            </div>

            {currentUser ? (
              <div
                style={{
                  backgroundColor: 'var(--art-frame-bg, #DFD9B5)',
                  borderColor: 'var(--ui-card-border, #C3B693)'
                }}
                className="flex items-center gap-2.5 p-2.5 rounded-xl border text-xs select-none"
              >
                <img
                  src={resolveAssetUrl(currentUser.avatar)}
                  alt=""
                  className="w-7 h-7 rounded-full object-cover border border-black/15 shrink-0"
                />
                <div>
                  <div style={{ color: 'var(--ui-subtext, #6C5F4E)' }} className="text-[11px]">
                    {copy.uploaderDisplayLabel}
                  </div>
                  <div style={{ color: 'var(--ui-text-color, #3E352B)' }} className="font-bold">
                    {isAdmin(currentUser) ? copy.uploadedByAdmin : currentUser.displayName}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="music-uploader-input"
                  style={{ color: 'var(--ui-text-color, #3E352B)' }}
                  className="block text-xs font-bold mb-1"
                >
                  {copy.uploaderOptionalLabel}
                </label>
                <input
                  id="music-uploader-input"
                  type="text"
                  value={guestUploaderName}
                  onChange={(e) => setGuestUploaderName(e.target.value)}
                  placeholder={copy.uploaderPlaceholder}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6E8] border border-[#C3B693] text-sm text-[#3E352B] focus:outline-none focus:border-[#444D36]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="music-audio-file"
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="block text-xs font-bold mb-1"
              >
                {copy.audioFileLabel}
              </label>
              <label
                htmlFor="music-audio-file"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAF6E8] border border-dashed border-[#9D9676] text-xs font-semibold text-[#4E4436] cursor-pointer hover:bg-[#FFF9E8] transition-colors"
              >
                <span className="truncate">
                  {audioFile ? audioFile.name : copy.chooseAudio}
                </span>
                <Upload className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
              </label>
              <input
                ref={audioInputRef}
                id="music-audio-file"
                type="file"
                accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac"
                onChange={(e) => handleAudioChange(e.target.files?.[0] || null)}
                className="sr-only"
              />
            </div>

            <div>
              <label
                htmlFor="music-cover-file"
                style={{ color: 'var(--ui-text-color, #3E352B)' }}
                className="block text-xs font-bold mb-1"
              >
                {copy.coverLabel}
              </label>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="music-cover-file"
                  className="flex-1 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FAF6E8] border border-dashed border-[#9D9676] text-xs font-semibold text-[#4E4436] cursor-pointer hover:bg-[#FFF9E8] transition-colors"
                >
                  <span className="truncate">
                    {coverPreview ? copy.changeCover : copy.chooseCover}
                  </span>
                  <ImagePlus className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-accent)' }} />
                </label>
                {coverPreview && (
                  <img
                    src={resolveAssetUrl(coverPreview)}
                    alt={copy.coverPreviewAlt}
                    className="w-11 h-11 rounded-xl object-cover border border-[#C3B693] shrink-0"
                  />
                )}
              </div>
              <input
                ref={coverInputRef}
                id="music-cover-file"
                type="file"
                accept="image/*"
                onChange={(e) => handleCoverChange(e.target.files?.[0] || null)}
                className="sr-only"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="text-xs font-bold text-[#9C2B2B] bg-[#FDECEC] border border-[#E5B8B8] rounded-xl px-3 py-2"
              >
                {translateMusicError(error, lang)}
              </div>
            )}

            {addedTrackTitle && (
              <div
                role="status"
                className="text-xs font-bold text-[#2D5A36] bg-[#EAF6EC] border border-[#B7DFBF] rounded-xl px-3 py-2"
              >
                {copy.successAdded(addedTrackTitle)}
              </div>
            )}

            <button
              type="submit"
              disabled={uploading}
              style={{
                backgroundColor: 'var(--ui-btn-bg, #444D36)',
                color: 'var(--ui-btn-text, #FAF8F0)'
              }}
              className="w-full py-2.5 rounded-full text-sm font-bold shadow-sm hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              {uploading ? copy.saving : copy.submitTrack}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
