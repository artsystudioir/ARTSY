import { sanitizeInput } from './auth';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  uploaderName: string;
  uploaderAvatar: string;
  isBuiltIn?: boolean;
  uploadedByAdmin?: boolean;
  hasStoredBlob?: boolean;
  duration?: number;
  createdAt: string;
}

export interface MusicPlaybackState {
  currentTrackId: string;
  playerBarVisible: boolean;
}

export const MUSIC_TRACKS_STORAGE_KEY = 'artsy_music_tracks_v1';
export const MUSIC_PLAYBACK_STORAGE_KEY = 'artsy_music_playback_v1';
export const DEFAULT_TRACK_COVER = '/assets/artworks/starry_night.jpg';
export const DEFAULT_GUEST_UPLOADER_AVATAR = '/assets/artworks/pearl_earring.jpg';
export const SITE_UPLOADER_NAME = 'سایت آرتزی';
export const SITE_LOGO_AVATAR = '/assets/aistudio/logo_c7a0e443.png';

export const MAX_AUDIO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB (supports up to 5-min lossless/WAV songs)
export const MAX_AUDIO_DURATION_SECONDS = 300; // 5 minutes
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const INLINE_AUDIO_FALLBACK_LIMIT = 900 * 1024; // ~900 KB fallback for localStorage

export const DEFAULT_MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'builtin_starry_nocturne',
    title: 'نوکتورن شب پرستاره',
    artist: 'ارکستر آتلیه آرت‌زی',
    coverUrl: '/assets/artworks/starry_night.jpg',
    audioUrl: '/assets/music/starry_nocturne.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    createdAt: '2026-12-01T10:00:00.000Z'
  },
  {
    id: 'builtin_giverny_morning',
    title: 'صبح در باغ ژیورنی',
    artist: 'سه‌نوازی امپرسیونیسم',
    coverUrl: '/assets/works/monet_water_lilies.jpg',
    audioUrl: '/assets/music/giverny_morning.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    createdAt: '2026-12-01T09:00:00.000Z'
  },
  {
    id: 'builtin_atelier_dream',
    title: 'رویای کارگاه نقاشی',
    artist: 'پیانو و چنگ آرت‌زی',
    coverUrl: '/assets/artworks/impression_sunrise.jpg',
    audioUrl: '/assets/music/atelier_dream.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    createdAt: '2026-12-01T08:00:00.000Z'
  },
  {
    id: 'builtin_renaissance_lute',
    title: 'آوای عود در باغ فلورانس',
    artist: 'تکنوازی عود و زهی آرت‌زی',
    coverUrl: '/assets/artworks/birth_of_venus.jpg',
    audioUrl: '/assets/music/renaissance_lute.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    duration: 40,
    createdAt: '2026-12-18T10:00:00.000Z'
  },
  {
    id: 'builtin_herat_dawn',
    title: 'سحرگاه نگارخانه هرات',
    artist: 'هم‌نوازی سنتی آرت‌زی',
    coverUrl: '/assets/works/behzad_yusuf.jpg',
    audioUrl: '/assets/music/herat_dawn.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    duration: 40,
    createdAt: '2026-12-18T09:00:00.000Z'
  },
  {
    id: 'builtin_paris_waltz',
    title: 'غروب بارانی پاریس',
    artist: 'پیانوی بی‌کلام آرت‌زی',
    coverUrl: '/assets/style_works/renoir_moulin.jpg',
    audioUrl: '/assets/music/paris_waltz.wav',
    uploaderName: SITE_UPLOADER_NAME,
    uploaderAvatar: SITE_LOGO_AVATAR,
    isBuiltIn: true,
    duration: 40,
    createdAt: '2026-12-18T08:00:00.000Z'
  }
];

const memoryStore: Record<string, string> = {};

function safeGet(key: string): string | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryStore[key] ?? null;
    }
  }
  return memoryStore[key] ?? null;
}

function safeSet(key: string, value: string): boolean {
  memoryStore[key] = value;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

export function getStoredUploadedTracks(): MusicTrack[] {
  const raw = safeGet(MUSIC_TRACKS_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (t) =>
          t &&
          typeof t.id === 'string' &&
          typeof t.title === 'string' &&
          typeof t.artist === 'string'
      )
      .map((t) => ({
        id: t.id,
        title: sanitizeInput(t.title, 80) || 'قطعه بی‌نام',
        artist: sanitizeInput(t.artist, 80) || 'هنرمند ناشناس',
        coverUrl:
          typeof t.coverUrl === 'string' && t.coverUrl.trim()
            ? t.coverUrl
            : DEFAULT_TRACK_COVER,
        audioUrl:
          t.hasStoredBlob && typeof t.audioUrl === 'string' && t.audioUrl.startsWith('blob:')
            ? ''
            : typeof t.audioUrl === 'string'
              ? t.audioUrl
              : '',
        uploaderName: sanitizeInput(t.uploaderName || '', 40) || 'کاربر آرت‌زی',
        uploaderAvatar:
          typeof t.uploaderAvatar === 'string' && t.uploaderAvatar.trim()
            ? t.uploaderAvatar
            : DEFAULT_GUEST_UPLOADER_AVATAR,
        isBuiltIn: false,
        uploadedByAdmin: Boolean(t.uploadedByAdmin),
        hasStoredBlob: Boolean(t.hasStoredBlob),
        duration:
          typeof t.duration === 'number' && Number.isFinite(t.duration) && t.duration > 0
            ? t.duration
            : undefined,
        createdAt: typeof t.createdAt === 'string' ? t.createdAt : new Date().toISOString()
      }));
  } catch {
    return [];
  }
}

export function getAllMusicTracks(): MusicTrack[] {
  const uploaded = getStoredUploadedTracks();
  return [...uploaded, ...DEFAULT_MUSIC_TRACKS];
}

export function saveUploadedTrack(track: MusicTrack): MusicTrack[] {
  const existing = getStoredUploadedTracks();
  const cleanTrack: MusicTrack = {
    ...track,
    title: sanitizeInput(track.title, 80) || 'قطعه بی‌نام',
    artist: sanitizeInput(track.artist, 80) || 'هنرمند ناشناس',
    uploaderName: sanitizeInput(track.uploaderName, 40) || 'کاربر آرت‌زی',
    coverUrl: track.coverUrl?.trim() || DEFAULT_TRACK_COVER,
    uploaderAvatar: track.uploaderAvatar?.trim() || DEFAULT_GUEST_UPLOADER_AVATAR,
    isBuiltIn: false,
    uploadedByAdmin: Boolean(track.uploadedByAdmin)
  };
  const persistedTrack: MusicTrack =
    cleanTrack.hasStoredBlob && cleanTrack.audioUrl.startsWith('blob:')
      ? { ...cleanTrack, audioUrl: '' }
      : cleanTrack;
  const next = [persistedTrack, ...existing.filter((t) => t.id !== cleanTrack.id)];
  safeSet(MUSIC_TRACKS_STORAGE_KEY, JSON.stringify(next));
  return [cleanTrack, ...existing.filter((t) => t.id !== cleanTrack.id), ...DEFAULT_MUSIC_TRACKS];
}

export function deleteUploadedTrackById(trackId: string): MusicTrack[] {
  const existing = getStoredUploadedTracks();
  const next = existing.filter((t) => t.id !== trackId);
  safeSet(MUSIC_TRACKS_STORAGE_KEY, JSON.stringify(next));
  return [...next, ...DEFAULT_MUSIC_TRACKS];
}

export function canDeleteMusicTrack(track: MusicTrack, userIsAdmin: boolean): boolean {
  return Boolean(userIsAdmin && track && !track.isBuiltIn);
}

export function mergeSharedMusicTracks(
  serverUploaded: MusicTrack[],
  localUploaded: MusicTrack[]
): MusicTrack[] {
  const byId = new Map<string, MusicTrack>();
  for (const local of localUploaded) {
    if (!local || local.isBuiltIn) continue;
    byId.set(local.id, { ...local, isBuiltIn: false });
  }
  for (const srv of serverUploaded) {
    if (!srv || srv.isBuiltIn) continue;
    const prev = byId.get(srv.id);
    byId.set(srv.id, {
      ...srv,
      isBuiltIn: false,
      duration: srv.duration ?? prev?.duration
    });
  }
  const mergedUploaded = Array.from(byId.values()).sort((a, b) =>
    (b.createdAt || '').localeCompare(a.createdAt || '')
  );
  return [...mergedUploaded, ...DEFAULT_MUSIC_TRACKS];
}

export async function fetchSharedTracksFromServer(): Promise<MusicTrack[] | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }
  try {
    const res = await fetch('/api/music/tracks', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !Array.isArray(data.tracks)) return null;
    return data.tracks.map((t: MusicTrack) => ({
      ...t,
      isBuiltIn: false,
      uploadedByAdmin: Boolean(t.uploadedByAdmin)
    }));
  } catch {
    return null;
  }
}

export async function uploadTrackToServer(
  track: MusicTrack,
  audioBlob: Blob,
  adminToken?: string | null,
  fileNameHint?: string
): Promise<MusicTrack | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }
  try {
    const rawName = (fileNameHint || (audioBlob as File).name || '').toLowerCase();
    const extMatch = /\.(mp3|wav|ogg|m4a|aac|flac|webm|opus)$/i.exec(rawName);
    const audioRes = await fetch(`/api/music/audio/${encodeURIComponent(track.id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': audioBlob.type || 'audio/mpeg',
        ...(extMatch ? { 'X-Audio-Ext': extMatch[0] } : {})
      },
      body: audioBlob
    });
    if (!audioRes.ok) return null;

    const metaHeaders: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (track.uploadedByAdmin && adminToken) {
      metaHeaders.Authorization = `Bearer ${adminToken}`;
    }

    const metaRes = await fetch('/api/music/tracks', {
      method: 'POST',
      headers: metaHeaders,
      body: JSON.stringify({
        id: track.id,
        title: track.title,
        artist: track.artist,
        coverUrl: track.coverUrl,
        uploaderName: track.uploaderName,
        uploaderAvatar: track.uploaderAvatar,
        uploadedByAdmin: Boolean(track.uploadedByAdmin),
        duration: track.duration,
        createdAt: track.createdAt
      })
    });
    if (!metaRes.ok) return null;
    const data = await metaRes.json();
    return data?.track || null;
  } catch {
    return null;
  }
}

export async function deleteSharedTrackOnServer(
  trackId: string,
  adminToken: string | null
): Promise<{ ok: boolean; status: number; tracks?: MusicTrack[] }> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return { ok: false, status: 0 };
  }
  try {
    const headers: Record<string, string> = {};
    if (adminToken) {
      headers.Authorization = `Bearer ${adminToken}`;
    }
    const res = await fetch(`/api/music/tracks/${encodeURIComponent(trackId)}`, {
      method: 'DELETE',
      headers
    });
    if (!res.ok) {
      return { ok: false, status: res.status };
    }
    const data = await res.json();
    return {
      ok: true,
      status: res.status,
      tracks: Array.isArray(data?.tracks) ? data.tracks : undefined
    };
  } catch {
    return { ok: false, status: 0 };
  }
}

export function getMusicPlaybackState(): MusicPlaybackState {
  const raw = safeGet(MUSIC_PLAYBACK_STORAGE_KEY);
  const defaultId = DEFAULT_MUSIC_TRACKS[0].id;
  if (!raw) {
    return { currentTrackId: defaultId, playerBarVisible: false };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      currentTrackId:
        typeof parsed.currentTrackId === 'string' && parsed.currentTrackId
          ? parsed.currentTrackId
          : defaultId,
      playerBarVisible: Boolean(parsed.playerBarVisible)
    };
  } catch {
    return { currentTrackId: defaultId, playerBarVisible: false };
  }
}

export function saveMusicPlaybackState(state: MusicPlaybackState): void {
  safeSet(MUSIC_PLAYBACK_STORAGE_KEY, JSON.stringify(state));
}

export function getNextTrackId(tracks: MusicTrack[], currentTrackId: string): string {
  if (tracks.length === 0) return '';
  const idx = tracks.findIndex((t) => t.id === currentTrackId);
  if (idx === -1) return tracks[0].id;
  return tracks[(idx + 1) % tracks.length].id;
}

export function getPrevTrackId(tracks: MusicTrack[], currentTrackId: string): string {
  if (tracks.length === 0) return '';
  const idx = tracks.findIndex((t) => t.id === currentTrackId);
  if (idx === -1) return tracks[0].id;
  return tracks[(idx - 1 + tracks.length) % tracks.length].id;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '۰۰:۰۰';
  }
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return `${pad(mins)}:${pad(secs)}`.replace(/\d/g, (d) => digits[Number(d)]);
}

export function validateAudioFile(file: {
  type?: string;
  name?: string;
  size?: number;
}): { valid: boolean; error?: string } {
  const type = (file.type || '').toLowerCase();
  const name = (file.name || '').toLowerCase();
  const hasAudioExt = /\.(mp3|wav|ogg|m4a|aac|flac|webm|opus)$/i.test(name);
  if (!type.startsWith('audio/') && !hasAudioExt) {
    return {
      valid: false,
      error: 'لطفاً یک فایل صوتی معتبر (MP3، WAV، OGG یا M4A) انتخاب کنید.'
    };
  }
  if (typeof file.size === 'number' && file.size > MAX_AUDIO_SIZE_BYTES) {
    return {
      valid: false,
      error: 'حجم فایل صوتی نباید بیشتر از ۱۰۰ مگابایت باشد.'
    };
  }
  return { valid: true };
}

export function validateAudioDuration(durationSeconds: number | null): {
  valid: boolean;
  error?: string;
} {
  if (durationSeconds === null || !Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return { valid: true };
  }
  if (durationSeconds > MAX_AUDIO_DURATION_SECONDS + 0.9) {
    return {
      valid: false,
      error: 'مدت‌زمان ترانه نباید بیشتر از ۵ دقیقه (۳۰۰ ثانیه) باشد.'
    };
  }
  return { valid: true };
}

export function readAudioFileDuration(file: File): Promise<number | null> {
  if (
    typeof document === 'undefined' ||
    typeof URL === 'undefined' ||
    typeof URL.createObjectURL !== 'function'
  ) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const audio = document.createElement('audio');
    let settled = false;
    const finish = (val: number | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      audio.removeAttribute('src');
      URL.revokeObjectURL(objectUrl);
      resolve(val);
    };
    const timer = window.setTimeout(() => finish(null), 3000);
    audio.preload = 'metadata';
    audio.onloadedmetadata = () => {
      const d = audio.duration;
      finish(Number.isFinite(d) && d > 0 ? d : null);
    };
    audio.onerror = () => finish(null);
    audio.src = objectUrl;
  });
}

export function validateImageFile(file: {
  type?: string;
  name?: string;
  size?: number;
}): { valid: boolean; error?: string } {
  const type = (file.type || '').toLowerCase();
  const name = (file.name || '').toLowerCase();
  const hasImgExt = /\.(jpg|jpeg|png|webp|gif)$/i.test(name);
  if (!type.startsWith('image/') && !hasImgExt) {
    return {
      valid: false,
      error: 'لطفاً یک فایل تصویر معتبر (JPG، PNG یا WEBP) انتخاب کنید.'
    };
  }
  if (typeof file.size === 'number' && file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'حجم تصویر کاور نباید بیشتر از ۱۰ مگابایت باشد.'
    };
  }
  return { valid: true };
}

// =========================================================================
// IndexedDB Audio Blob Persistence (for multi-MB tracks across reloads)
// =========================================================================

const IDB_NAME = 'artsy_music_audio_db';
const IDB_STORE = 'audio_blobs';

function openMusicDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveAudioBlob(trackId: string, blob: Blob): Promise<boolean> {
  const db = await openMusicDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(blob, trackId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function loadAudioBlob(trackId: string): Promise<Blob | null> {
  const db = await openMusicDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(trackId);
      req.onsuccess = () => {
        const result = req.result;
        resolve(result instanceof Blob ? result : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadAudioBlobUrl(trackId: string): Promise<string | null> {
  const blob = await loadAudioBlob(trackId);
  return blob ? URL.createObjectURL(blob) : null;
}

export async function deleteAudioBlob(trackId: string): Promise<void> {
  const db = await openMusicDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(trackId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('خطا در خواندن فایل'));
    reader.readAsDataURL(file);
  });
}

export async function prepareCoverArtDataUrl(file: File): Promise<string> {
  const rawDataUrl = await fileToDataUrl(file);
  if (typeof document === 'undefined') return rawDataUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

export async function persistUploadedAudioSource(
  trackId: string,
  file: File
): Promise<{ audioUrl: string; hasStoredBlob: boolean }> {
  const storedInIdb = await saveAudioBlob(trackId, file);
  const objectUrl =
    typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : '';

  if (storedInIdb && objectUrl) {
    // Also keep inline data URL only for small files as extra safety
    return { audioUrl: objectUrl, hasStoredBlob: true };
  }

  if (file.size <= INLINE_AUDIO_FALLBACK_LIMIT) {
    const dataUrl = await fileToDataUrl(file);
    return { audioUrl: dataUrl, hasStoredBlob: false };
  }

  return { audioUrl: objectUrl, hasStoredBlob: storedInIdb };
}
