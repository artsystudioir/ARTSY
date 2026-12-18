import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';

interface SharedTrackRecord {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioFileName: string;
  audioMimeType: string;
  uploaderName: string;
  uploaderAvatar: string;
  uploadedByAdmin: boolean;
  duration?: number;
  createdAt: string;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.artsy-music-data');
const AUDIO_DIR = path.resolve(DATA_DIR, 'audio');
const TRACKS_META_PATH = path.resolve(DATA_DIR, 'tracks.json');

const MAX_AUDIO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB (up to 5-min songs)
const MAX_AUDIO_DURATION_SECONDS = 300; // 5 minutes
const TRACK_ID_RE = /^[a-zA-Z0-9_-]{4,64}$/;
const ALLOWED_AUDIO_EXT_RE = /^\.(mp3|wav|ogg|m4a|aac|flac|webm|opus)$/i;

const MIME_BY_EXT: Record<string, string> = {
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.webm': 'audio/webm',
  '.opus': 'audio/opus'
};

const DEFAULT_ADMIN_PASSWORD_HASH =
  'b44213d101c4f86e38739d7298149ea5f136cdf9c44f443a0a5c16b80f0a2b97';
const SESSION_SIGNING_KEY = process.env.SESSION_SECRET
  ? Buffer.from(process.env.SESSION_SECRET, 'utf8')
  : crypto.randomBytes(32);

function ensureStorageDirs(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
  }
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>?/gm, '')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function sanitizeAssetUrl(input: unknown, fallback: string): string {
  if (typeof input !== 'string') return fallback;
  const trimmed = input.trim();
  if (!trimmed) return fallback;
  if (/^\/assets\/[a-zA-Z0-9_./-]+$/.test(trimmed) && !trimmed.includes('..')) {
    return trimmed;
  }
  if (
    /^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-zA-Z0-9+/=]+$/i.test(trimmed) &&
    trimmed.length <= 3 * 1024 * 1024
  ) {
    return trimmed;
  }
  return fallback;
}

function resolveSafeAudioPath(fileName: string): string | null {
  if (!fileName || fileName.includes('..') || fileName.includes('/') || fileName.includes('\\')) {
    return null;
  }
  const resolved = path.resolve(AUDIO_DIR, fileName);
  if (!resolved.startsWith(AUDIO_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

function normalizeAdminName(input: string): string {
  return sanitizeText(input, 60)
    .replace(/\u0650/g, '')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .trim()
    .toLowerCase();
}

function hashAdminPassword(password: string): string {
  return crypto
    .createHash('sha256')
    .update(password + ':artsy_secure_salt_2026', 'utf8')
    .digest('hex');
}

function verifyAdminCredentials(name: string, password: string): boolean {
  if (normalizeAdminName(name) !== 'پری نینیا' || !password) {
    return false;
  }
  const expectedHash = process.env.ADMIN_PASSCODE
    ? hashAdminPassword(process.env.ADMIN_PASSCODE)
    : process.env.ADMIN_PASSWORD_HASH || DEFAULT_ADMIN_PASSWORD_HASH;
  const actualHash = hashAdminPassword(password);
  const expectedBuf = Buffer.from(expectedHash, 'utf8');
  const actualBuf = Buffer.from(actualHash, 'utf8');
  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 24 * 60 * 60 * 1000
    }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload, 'utf8')
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payloadB64, 'utf8')
    .digest('base64url');
  const sigBuf = Buffer.from(sigB64, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return (
      parsed &&
      parsed.role === 'admin' &&
      typeof parsed.exp === 'number' &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function readSharedTracks(): SharedTrackRecord[] {
  ensureStorageDirs();
  if (!fs.existsSync(TRACKS_META_PATH)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(TRACKS_META_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SharedTrackRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        TRACK_ID_RE.test(item.id) &&
        typeof item.audioFileName === 'string'
    );
  } catch {
    return [];
  }
}

function writeSharedTracks(tracks: SharedTrackRecord[]): void {
  ensureStorageDirs();
  const tmpPath = `${TRACKS_META_PATH}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(tracks, null, 2), 'utf8');
  fs.renameSync(tmpPath, TRACKS_META_PATH);
}

function toClientTrack(record: SharedTrackRecord) {
  return {
    id: record.id,
    title: record.title,
    artist: record.artist,
    coverUrl: record.coverUrl,
    audioUrl: `/api/music/audio/${encodeURIComponent(record.id)}`,
    uploaderName: record.uploaderName,
    uploaderAvatar: record.uploaderAvatar,
    isBuiltIn: false,
    uploadedByAdmin: Boolean(record.uploadedByAdmin),
    hasStoredBlob: false,
    duration: record.duration,
    createdAt: record.createdAt
  };
}

function detectExtension(mimeType: string, rawExtHeader: string): string {
  const cleanHeaderExt = rawExtHeader.trim().toLowerCase();
  if (ALLOWED_AUDIO_EXT_RE.test(cleanHeaderExt)) {
    return cleanHeaderExt;
  }
  const mime = mimeType.toLowerCase().split(';')[0].trim();
  for (const [ext, m] of Object.entries(MIME_BY_EXT)) {
    if (m === mime) return ext;
  }
  if (mime === 'audio/mp3') return '.mp3';
  if (mime === 'audio/x-wav' || mime === 'audio/wave') return '.wav';
  if (mime === 'audio/x-m4a') return '.m4a';
  return '.audio';
}

function findUploadedAudioFileById(trackId: string): string | null {
  ensureStorageDirs();
  const tracks = readSharedTracks();
  const match = tracks.find((t) => t.id === trackId);
  if (match) {
    const p = resolveSafeAudioPath(match.audioFileName);
    if (p && fs.existsSync(p)) return p;
  }
  const files = fs.readdirSync(AUDIO_DIR);
  for (const name of files) {
    if (name.startsWith(`${trackId}.`)) {
      const p = resolveSafeAudioPath(name);
      if (p && fs.existsSync(p)) return p;
    }
  }
  return null;
}

async function startServer(): Promise<void> {
  ensureStorageDirs();
  const app = express();
  app.disable('x-powered-by');

  const jsonParser = express.json({ limit: '4mb' });
  const audioRawParser = express.raw({
    limit: MAX_AUDIO_SIZE_BYTES,
    type: '*/*'
  });

  app.get('/api/music/tracks', (_req: Request, res: Response) => {
    const records = readSharedTracks();
    res.json({
      tracks: records.map(toClientTrack)
    });
  });

  app.post('/api/music/admin-session', jsonParser, (req: Request, res: Response) => {
    const name = typeof req.body?.name === 'string' ? req.body.name : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!verifyAdminCredentials(name, password)) {
      res.status(401).json({ error: 'نام یا رمز عبور مدیریت نادرست است.' });
      return;
    }
    res.json({ token: signAdminToken() });
  });

  app.put('/api/music/audio/:id', audioRawParser, (req: Request, res: Response) => {
    const trackId = String(req.params.id || '');
    if (!TRACK_ID_RE.test(trackId) || trackId.startsWith('builtin_')) {
      res.status(400).json({ error: 'شناسه قطعه نامعتبر است.' });
      return;
    }

    const bodyBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
    if (bodyBuf.length === 0 || bodyBuf.length > MAX_AUDIO_SIZE_BYTES) {
      res.status(400).json({ error: 'حجم فایل صوتی نامعتبر یا بیشتر از ۱۰۰ مگابایت است.' });
      return;
    }

    const mimeType = String(req.headers['content-type'] || 'audio/mpeg').split(';')[0].trim();
    const extHeader = String(req.headers['x-audio-ext'] || '');
    if (!mimeType.startsWith('audio/') && !ALLOWED_AUDIO_EXT_RE.test(extHeader)) {
      res.status(400).json({ error: 'نوع فایل صوتی مجاز نیست.' });
      return;
    }

    const ext = detectExtension(mimeType, extHeader);
    const fileName = `${trackId}${ext}`;
    const safePath = resolveSafeAudioPath(fileName);
    if (!safePath) {
      res.status(400).json({ error: 'مسیر ذخیره‌سازی نامعتبر است.' });
      return;
    }

    const tmpPath = `${safePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
    fs.writeFileSync(tmpPath, bodyBuf);
    fs.renameSync(tmpPath, safePath);

    res.status(201).json({
      audioFileName: fileName,
      audioUrl: `/api/music/audio/${encodeURIComponent(trackId)}`
    });
  });

  app.post('/api/music/tracks', jsonParser, (req: Request, res: Response) => {
    const id = typeof req.body?.id === 'string' ? req.body.id.trim() : '';
    if (!TRACK_ID_RE.test(id) || id.startsWith('builtin_')) {
      res.status(400).json({ error: 'شناسه قطعه نامعتبر است.' });
      return;
    }

    const audioPath = findUploadedAudioFileById(id);
    if (!audioPath) {
      res.status(400).json({ error: 'فایل صوتی این قطعه یافت نشد.' });
      return;
    }

    const durationRaw = req.body?.duration;
    let duration: number | undefined;
    if (typeof durationRaw === 'number' && Number.isFinite(durationRaw) && durationRaw > 0) {
      if (durationRaw > MAX_AUDIO_DURATION_SECONDS + 0.9) {
        res.status(400).json({ error: 'مدت‌زمان ترانه نباید بیشتر از ۵ دقیقه (۳۰۰ ثانیه) باشد.' });
        return;
      }
      duration = durationRaw;
    }

    const authHeader = req.headers.authorization;
    const requestedAdminFlag = Boolean(req.body?.uploadedByAdmin);
    const verifiedAdmin = requestedAdminFlag && verifyAdminToken(authHeader);

    const fileName = path.basename(audioPath);
    const ext = path.extname(fileName).toLowerCase();
    const record: SharedTrackRecord = {
      id,
      title: sanitizeText(req.body?.title, 80) || 'قطعه بی‌نام',
      artist: sanitizeText(req.body?.artist, 80) || 'هنرمند ناشناس',
      coverUrl: sanitizeAssetUrl(req.body?.coverUrl, '/assets/artworks/starry_night.jpg'),
      audioFileName: fileName,
      audioMimeType: MIME_BY_EXT[ext] || 'audio/mpeg',
      uploaderName: sanitizeText(req.body?.uploaderName, 40) || 'کاربر آرت‌زی',
      uploaderAvatar: sanitizeAssetUrl(
        req.body?.uploaderAvatar,
        '/assets/artworks/pearl_earring.jpg'
      ),
      uploadedByAdmin: verifiedAdmin,
      duration,
      createdAt:
        typeof req.body?.createdAt === 'string' && req.body.createdAt.length <= 40
          ? req.body.createdAt
          : new Date().toISOString()
    };

    const existing = readSharedTracks();
    const next = [record, ...existing.filter((t) => t.id !== id)];
    writeSharedTracks(next);

    res.status(201).json({
      track: toClientTrack(record),
      tracks: next.map(toClientTrack)
    });
  });

  app.get('/api/music/audio/:id', (req: Request, res: Response) => {
    const trackId = String(req.params.id || '');
    if (!TRACK_ID_RE.test(trackId)) {
      res.status(400).end();
      return;
    }

    const filePath = findUploadedAudioFileById(trackId);
    if (!filePath || !filePath.startsWith(AUDIO_DIR + path.sep)) {
      res.status(404).end();
      return;
    }

    const records = readSharedTracks();
    const meta = records.find((t) => t.id === trackId);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = meta?.audioMimeType || MIME_BY_EXT[ext] || 'audio/mpeg';

    const stat = fs.statSync(filePath);
    const total = stat.size;
    const range = req.headers.range;

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (!match) {
        res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
        return;
      }
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
      if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
        res.status(416).setHeader('Content-Range', `bytes */${total}`).end();
        return;
      }
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Content-Length', String(end - start + 1));
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.setHeader('Content-Length', String(total));
    fs.createReadStream(filePath).pipe(res);
  });

  app.delete('/api/music/tracks/:id', (req: Request, res: Response) => {
    if (!verifyAdminToken(req.headers.authorization)) {
      res.status(401).json({ error: 'تنها ادمین احراز هویت‌شده مجاز به حذف محتوا است.' });
      return;
    }

    const trackId = String(req.params.id || '');
    if (!TRACK_ID_RE.test(trackId) || trackId.startsWith('builtin_')) {
      res.status(400).json({ error: 'حذف این قطعه مجاز نیست.' });
      return;
    }

    const existing = readSharedTracks();
    const target = existing.find((t) => t.id === trackId);
    const next = existing.filter((t) => t.id !== trackId);
    writeSharedTracks(next);

    if (target) {
      const audioPath = resolveSafeAudioPath(target.audioFileName);
      if (audioPath && fs.existsSync(audioPath)) {
        try {
          fs.unlinkSync(audioPath);
        } catch {
          // ignore unlink error
        }
      }
    }

    res.json({ tracks: next.map(toClientTrack) });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARTSY server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
