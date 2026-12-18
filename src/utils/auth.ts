export type UserRole = 'user' | 'admin';

export interface CompletedQuizRecord {
  level: number;
  levelTitle: string;
  score: number;
  total: number;
  passed: boolean;
  date: string;
}

export interface UserProfile {
  id: string;
  email?: string;
  username: string;
  displayName: string;
  role: UserRole;
  avatar: string;
  bio: string;
  createdAt: string;
  favorites: string[];
  archive: string[];
  completedQuizzes: CompletedQuizRecord[];
  passwordHash: string;
}

export interface PublicUser {
  id: string;
  email?: string;
  username: string;
  displayName: string;
  role: UserRole;
  avatar: string;
  bio: string;
  createdAt: string;
  favorites: string[];
  archive: string[];
  completedQuizzes: CompletedQuizRecord[];
}

export const USERS_STORAGE_KEY = 'artsy_users_v2';
export const ADMIN_PROFILE_STORAGE_KEY = 'artsy_admin_profile_v2';
export const SESSION_STORAGE_KEY = 'artsy_session_v2';
export const GUEST_LIKES_KEY = 'artsy_guest_likes_v2';
export const GUEST_ARCHIVE_KEY = 'artsy_guest_archive_v2';
export const GUEST_QUIZZES_KEY = 'artsy_guest_quizzes_v2';
export const ARTWORK_LIKES_KEY = 'artsy_artwork_likes_v2';

export const ADMIN_USER_ID = 'admin_parnia_ninia';
const ADMIN_DISPLAY_NAME = 'پریِ نینیا';
const ADMIN_PASSWORD_HASH = 'b44213d101c4f86e38739d7298149ea5f136cdf9c44f443a0a5c16b80f0a2b97';

export const DEFAULT_ARTWORK_LIKES: Record<string, number> = {
  starry_night: 248,
  mona_lisa: 312,
  pearl_earring: 195,
  the_scream: 184,
  the_kiss: 167,
  great_wave: 210,
  water_lilies: 153,
  persistence_of_memory: 178,
  son_of_man: 142,
  birth_of_venus: 165,
  night_watch: 139,
  last_supper: 198,
  sunflowers: 173,
  potato_eaters: 112,
  impression_sunrise: 146,
  liberty_leading_people: 129,
  las_meninas: 135,
  oath_horatii: 98,
  death_of_socrates: 104,
  primavera: 122,
  descent_from_cross: 87,
  the_gleaners: 94,
  burial_at_ornans: 79,
  treachery_of_images: 156,
  golconda: 134,
  elephant_celebes: 88,
  tilled_field: 76,
  inn_dawn_horse: 82
};

export const CURATED_AVATARS = [
  {
    id: 'mona_lisa',
    name: 'بانو مونالیزا',
    url: '/assets/artworks/mona_lisa.jpg',
    tag: 'لئوناردو داوینچی'
  },
  {
    id: 'pearl_earring',
    name: 'دختر با گوشواره مروارید',
    url: '/assets/artworks/pearl_earring.jpg',
    tag: 'یوهانس ورمیر'
  },
  {
    id: 'van_gogh',
    name: 'وینسنت ون گوگ',
    url: '/assets/artists/van_gogh.jpg',
    tag: 'پست امپرسیونیسم'
  },
  {
    id: 'kahlo',
    name: 'فریدا کالو',
    url: '/assets/artists/kahlo.jpg',
    tag: 'سوررئالیسم'
  },
  {
    id: 'son_of_man',
    name: 'پسر انسان',
    url: '/assets/artworks/son_of_man.jpg',
    tag: 'رنه مگریت'
  }
];

/**
 * Sanitizes text input to remove HTML tags, script injection, and trim to max length.
 */
export function sanitizeInput(input: string, maxLength = 250): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>?/gm, '') // Remove HTML tags
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // Remove control characters
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates standard email address format.
 */
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 100) return false;
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email.trim());
}

/**
 * Validates username (Persian, English alphanumeric, underscore, 3-30 chars).
 */
export function isValidUsername(username: string): boolean {
  const sanitized = sanitizeInput(username);
  if (sanitized.length < 3 || sanitized.length > 30) return false;
  // Disallow purely special characters
  return !/^[._-]+$/.test(sanitized);
}

/**
 * Cryptographic SHA-256 password hash using Web Crypto API.
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + ':artsy_secure_salt_2026');
  const subtle =
    typeof window !== 'undefined' && window.crypto?.subtle
      ? window.crypto.subtle
      : globalThis.crypto.subtle;
  const hashBuffer = await subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

const memoryStore: Record<string, string> = {};
let adminAuthToken: string | null = null;

export function getAdminAuthToken(): string | null {
  return adminAuthToken;
}

export function clearAdminAuthToken(): void {
  adminAuthToken = null;
}

export async function refreshAdminAuthToken(password: string): Promise<string | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }
  try {
    const res = await fetch('/api/music/admin-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: ADMIN_DISPLAY_NAME, password })
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && typeof data.token === 'string' && data.token) {
      adminAuthToken = data.token;
      return adminAuthToken;
    }
    return null;
  } catch {
    return null;
  }
}

function safeLocalStorageGet(key: string): string | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryStore[key] ?? null;
    }
  }
  return memoryStore[key] ?? null;
}

function safeLocalStorageSet(key: string, value: string): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // LocalStorage quota or blocked
    }
  }
  memoryStore[key] = value;
}

function normalizeAdminName(input: string): string {
  return sanitizeInput(input, 60)
    .replace(/\u0650/g, '')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .trim()
    .toLowerCase();
}

function isAdminLoginName(input: string): boolean {
  return normalizeAdminName(input) === 'پری نینیا';
}

function getStoredAdminProfile(): UserProfile {
  const raw = safeLocalStorageGet(ADMIN_PROFILE_STORAGE_KEY);
  const fallback: UserProfile = {
    id: ADMIN_USER_ID,
    email: '',
    username: ADMIN_DISPLAY_NAME,
    displayName: ADMIN_DISPLAY_NAME,
    role: 'admin',
    avatar: CURATED_AVATARS[1].url,
    bio: 'مدیر سایت آرت‌زی',
    createdAt: new Date().toISOString(),
    favorites: [],
    archive: [],
    completedQuizzes: [],
    passwordHash: ADMIN_PASSWORD_HASH
  };
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      avatar: typeof parsed.avatar === 'string' && parsed.avatar.trim() ? parsed.avatar : fallback.avatar,
      bio: typeof parsed.bio === 'string' ? sanitizeInput(parsed.bio, 200) : fallback.bio,
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : fallback.createdAt,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      archive: Array.isArray(parsed.archive) ? parsed.archive : [],
      completedQuizzes: Array.isArray(parsed.completedQuizzes) ? parsed.completedQuizzes : []
    };
  } catch {
    return fallback;
  }
}

function saveAdminProfile(profile: UserProfile): void {
  safeLocalStorageSet(
    ADMIN_PROFILE_STORAGE_KEY,
    JSON.stringify({
      ...profile,
      id: ADMIN_USER_ID,
      role: 'admin',
      displayName: ADMIN_DISPLAY_NAME,
      passwordHash: ADMIN_PASSWORD_HASH
    })
  );
}

export function getStoredUsers(): UserProfile[] {
  const raw = safeLocalStorageGet(USERS_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Regular registered users only (never expose admin profile in user list/switcher)
    const filtered = parsed.filter(
      (u) =>
        u &&
        typeof u.id === 'string' &&
        typeof u.username === 'string' &&
        !isAdminLoginName(u.displayName || '') &&
        !isAdminLoginName(u.username || '') &&
        u.username !== 'pre_ninia' &&
        u.id !== ADMIN_USER_ID
    );
    return filtered.map((u) => ({
      ...u,
      displayName: u.displayName || u.username,
      role: 'user' as const,
      favorites: Array.isArray(u.favorites) ? u.favorites : [],
      archive: Array.isArray(u.archive) ? u.archive : [],
      completedQuizzes: Array.isArray(u.completedQuizzes) ? u.completedQuizzes : []
    }));
  } catch {
    return [];
  }
}

export function setStoredUsers(users: UserProfile[]): void {
  safeLocalStorageSet(USERS_STORAGE_KEY, JSON.stringify(users));
}

export function getCurrentSessionId(): string | null {
  return safeLocalStorageGet(SESSION_STORAGE_KEY);
}

export function setCurrentSessionId(userId: string | null): void {
  if (!userId) {
    delete memoryStore[SESSION_STORAGE_KEY];
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  } else {
    safeLocalStorageSet(SESSION_STORAGE_KEY, userId);
  }
}

export function getGuestLikes(): string[] {
  const raw = safeLocalStorageGet(GUEST_LIKES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setGuestLikes(likes: string[]): void {
  safeLocalStorageSet(GUEST_LIKES_KEY, JSON.stringify(likes));
}

export function getGuestArchive(): string[] {
  const raw = safeLocalStorageGet(GUEST_ARCHIVE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setGuestArchive(archive: string[]): void {
  safeLocalStorageSet(GUEST_ARCHIVE_KEY, JSON.stringify(archive));
}

export function getGuestQuizzes(): CompletedQuizRecord[] {
  const raw = safeLocalStorageGet(GUEST_QUIZZES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function setGuestQuizzes(quizzes: CompletedQuizRecord[]): void {
  safeLocalStorageSet(GUEST_QUIZZES_KEY, JSON.stringify(quizzes));
}

export function toPublicUser(user: UserProfile): PublicUser {
  const isVerifiedAdmin = user.id === ADMIN_USER_ID && user.role === 'admin';
  return {
    id: user.id,
    email: user.email || '',
    username: user.username,
    displayName: user.displayName,
    role: isVerifiedAdmin ? 'admin' : 'user',
    avatar: user.avatar,
    bio: user.bio,
    createdAt: user.createdAt,
    favorites: [...(user.favorites || [])],
    archive: [...(user.archive || [])],
    completedQuizzes: [...(user.completedQuizzes || [])]
  };
}

export function getCurrentUser(): PublicUser | null {
  const sessionId = getCurrentSessionId();
  if (!sessionId) return null;
  if (sessionId === ADMIN_USER_ID) {
    return toPublicUser(getStoredAdminProfile());
  }
  const users = getStoredUsers();
  const found = users.find((u) => u.id === sessionId);
  if (!found) return null;
  return toPublicUser(found);
}

export interface RegisterParams {
  email?: string;
  username: string;
  displayName?: string;
  password: string;
  avatar?: string;
}

/**
 * Registers a new user account (NO email required!).
 * Strict Role Separation: Role is ALWAYS forced to 'user'.
 */
export async function registerUser(
  params: RegisterParams
): Promise<{ success: boolean; error?: string; user?: PublicUser }> {
  const rawEmail = (params.email || '').trim();
  const email = rawEmail ? sanitizeInput(rawEmail).toLowerCase() : '';
  const username = sanitizeInput(params.username);
  const displayName = sanitizeInput(params.displayName || '') || username;
  const password = params.password || '';

  // Email is OPTIONAL: only validate if provided
  if (email && !isValidEmail(email)) {
    return { success: false, error: 'نشانی ایمیل وارد شده نامعتبر است.' };
  }
  if (isAdminLoginName(username) || isAdminLoginName(displayName) || username.toLowerCase() === 'admin') {
    return {
      success: false,
      error: 'این نام کاربری یا نام نمایشی برای مدیریت سایت رزرو شده است.'
    };
  }
  if (!isValidUsername(username)) {
    return {
      success: false,
      error: 'نام کاربری باید بین ۳ تا ۳۰ نویسه و بدون نشانه‌های خاص غیرمجاز باشد.'
    };
  }
  if (password.length < 4) {
    return { success: false, error: 'رمز عبور باید حداقل ۴ نویسه داشته باشد.' };
  }

  const users = getStoredUsers();
  if (email) {
    const emailExists = users.some((u) => u.email && u.email.toLowerCase() === email);
    if (emailExists) {
      return { success: false, error: 'این نشانی ایمیل قبلاً در سامانه ثبت شده است.' };
    }
  }

  const usernameExists = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
  if (usernameExists) {
    return { success: false, error: 'این نام کاربری قبلاً توسط کاربر دیگری انتخاب شده است.' };
  }

  const passwordHash = await hashPassword(password);
  const guestLikes = getGuestLikes();
  const guestArchive = getGuestArchive();
  const guestQuizzes = getGuestQuizzes();

  const newUser: UserProfile = {
    id: 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
    email: email || '',
    username,
    displayName,
    role: 'user', // STRICT: always regular user
    avatar: params.avatar || CURATED_AVATARS[0].url,
    bio: 'علاقه‌مند به هنر و تاریخ نقاشی در آرت‌زی',
    createdAt: new Date().toISOString(),
    favorites: Array.from(new Set(guestLikes)),
    archive: Array.from(new Set(guestArchive)),
    completedQuizzes: guestQuizzes,
    passwordHash
  };

  users.push(newUser);
  setStoredUsers(users);
  setCurrentSessionId(newUser.id);
  setGuestLikes([]);
  setGuestArchive([]);
  setGuestQuizzes([]);

  return { success: true, user: toPublicUser(newUser) };
}

/**
 * Signs in an existing user with username or email.
 */
export async function loginUser(
  identifier: string,
  password: string
): Promise<{ success: boolean; error?: string; user?: PublicUser }> {
  const cleanIdentifier = sanitizeInput(identifier);
  const sanitizedIdentifier = cleanIdentifier.toLowerCase();
  if (!sanitizedIdentifier || !password) {
    return { success: false, error: 'لطفاً نام کاربری و رمز عبور را وارد کنید.' };
  }

  // Admin credential verification for «پریِ نینیا»
  if (isAdminLoginName(cleanIdentifier)) {
    const adminPasswordHash = await hashPassword(password);
    if (adminPasswordHash !== ADMIN_PASSWORD_HASH) {
      return { success: false, error: 'رمز عبور وارد شده نادرست است.' };
    }

    const adminProfile = getStoredAdminProfile();
    const guestLikes = getGuestLikes();
    if (guestLikes.length > 0) {
      adminProfile.favorites = Array.from(new Set([...(adminProfile.favorites || []), ...guestLikes]));
      setGuestLikes([]);
    }
    const guestArchive = getGuestArchive();
    if (guestArchive.length > 0) {
      adminProfile.archive = Array.from(new Set([...(adminProfile.archive || []), ...guestArchive]));
      setGuestArchive([]);
    }
    const guestQuizzes = getGuestQuizzes();
    if (guestQuizzes.length > 0) {
      adminProfile.completedQuizzes = [...(adminProfile.completedQuizzes || []), ...guestQuizzes];
      setGuestQuizzes([]);
    }

    saveAdminProfile(adminProfile);
    setCurrentSessionId(ADMIN_USER_ID);
    await refreshAdminAuthToken(password);
    return { success: true, user: toPublicUser(adminProfile) };
  }

  const users = getStoredUsers();
  const user = users.find(
    (u) =>
      u.username.toLowerCase() === sanitizedIdentifier ||
      u.displayName.toLowerCase() === sanitizedIdentifier ||
      (u.email && u.email.toLowerCase() === sanitizedIdentifier)
  );

  if (!user) {
    return { success: false, error: 'کاربری با این مشخصات یافت نشد.' };
  }

  const passwordHash = await hashPassword(password);
  if (user.passwordHash !== passwordHash) {
    return { success: false, error: 'رمز عبور وارد شده نادرست است.' };
  }

  // Merge any guest data
  const guestLikes = getGuestLikes();
  if (guestLikes.length > 0) {
    user.favorites = Array.from(new Set([...(user.favorites || []), ...guestLikes]));
    setGuestLikes([]);
  }

  const guestArchive = getGuestArchive();
  if (guestArchive.length > 0) {
    user.archive = Array.from(new Set([...(user.archive || []), ...guestArchive]));
    setGuestArchive([]);
  }

  const guestQuizzes = getGuestQuizzes();
  if (guestQuizzes.length > 0) {
    user.completedQuizzes = [...(user.completedQuizzes || []), ...guestQuizzes];
    setGuestQuizzes([]);
  }

  setStoredUsers(users);
  setCurrentSessionId(user.id);
  return { success: true, user: toPublicUser(user) };
}

/**
 * Switches the active user session to another registered account.
 */
export function switchUser(userId: string): { success: boolean; error?: string; user?: PublicUser } {
  const users = getStoredUsers();
  const user = users.find((u) => u.id === userId);
  if (!user) {
    return { success: false, error: 'حساب کاربری مورد نظر یافت نشد.' };
  }
  setCurrentSessionId(user.id);
  return { success: true, user: toPublicUser(user) };
}

/**
 * Logs out the active user.
 */
export function logoutUser(): void {
  clearAdminAuthToken();
  setCurrentSessionId(null);
}

/**
 * Updates editable profile fields.
 * Strict Role Separation: Role cannot be modified through this function.
 */
export function updateUserProfile(
  userId: string,
  updates: { displayName?: string; bio?: string; avatar?: string }
): { success: boolean; error?: string; user?: PublicUser } {
  if (userId === ADMIN_USER_ID) {
    const adminProfile = getStoredAdminProfile();
    if (updates.bio !== undefined) {
      adminProfile.bio = sanitizeInput(updates.bio, 200);
    }
    if (updates.avatar !== undefined && updates.avatar.trim()) {
      adminProfile.avatar = updates.avatar.trim();
    }
    saveAdminProfile(adminProfile);
    return { success: true, user: toPublicUser(adminProfile) };
  }

  const users = getStoredUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    return { success: false, error: 'کاربر مورد نظر یافت نشد.' };
  }

  const current = users[idx];

  if (updates.displayName !== undefined) {
    const cleanName = sanitizeInput(updates.displayName, 40);
    if (!cleanName) {
      return { success: false, error: 'نام نمایشی نمی‌تواند خالی باشد.' };
    }
    if (isAdminLoginName(cleanName)) {
      return { success: false, error: 'این نام برای مدیریت سایت رزرو شده است.' };
    }
    current.displayName = cleanName;
  }

  if (updates.bio !== undefined) {
    current.bio = sanitizeInput(updates.bio, 200);
  }

  if (updates.avatar !== undefined && updates.avatar.trim()) {
    current.avatar = updates.avatar.trim();
  }

  users[idx] = current;
  setStoredUsers(users);

  return { success: true, user: toPublicUser(current) };
}

/**
 * Likes map and counter management
 */
export function getArtworkLikesMap(): Record<string, number> {
  const raw = safeLocalStorageGet(ARTWORK_LIKES_KEY);
  if (!raw) return { ...DEFAULT_ARTWORK_LIKES };
  try {
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ARTWORK_LIKES, ...parsed };
  } catch {
    return { ...DEFAULT_ARTWORK_LIKES };
  }
}

export function getArtworkLikeCount(artworkId: string): number {
  const map = getArtworkLikesMap();
  return map[artworkId] ?? DEFAULT_ARTWORK_LIKES[artworkId] ?? 120;
}

export function updateArtworkLikeCount(artworkId: string, isLiked: boolean): number {
  const map = getArtworkLikesMap();
  const current = map[artworkId] ?? DEFAULT_ARTWORK_LIKES[artworkId] ?? 120;
  const next = isLiked ? current + 1 : Math.max(0, current - 1);
  map[artworkId] = next;
  safeLocalStorageSet(ARTWORK_LIKES_KEY, JSON.stringify(map));
  return next;
}

/**
 * Toggles like on an artwork for current user or guest.
 * Updates both the user's favorites list and artwork like counter.
 */
export function toggleFavoriteArtwork(
  artworkId: string,
  currentUser: PublicUser | null
): { favorites: string[]; isLiked: boolean; newCount: number } {
  if (!artworkId) return { favorites: [], isLiked: false, newCount: 0 };

  let nextIsLiked = false;
  let nextFavorites: string[] = [];

  if (currentUser?.id === ADMIN_USER_ID) {
    const adminProfile = getStoredAdminProfile();
    const has = (adminProfile.favorites || []).includes(artworkId);
    nextIsLiked = !has;
    adminProfile.favorites = has
      ? adminProfile.favorites.filter((id) => id !== artworkId)
      : [...adminProfile.favorites, artworkId];
    saveAdminProfile(adminProfile);
    nextFavorites = adminProfile.favorites;
  } else if (currentUser) {
    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.id === currentUser.id);
    if (idx !== -1) {
      const user = users[idx];
      const has = (user.favorites || []).includes(artworkId);
      nextIsLiked = !has;
      if (has) {
        user.favorites = user.favorites.filter((id) => id !== artworkId);
      } else {
        user.favorites.push(artworkId);
      }
      users[idx] = user;
      setStoredUsers(users);
      nextFavorites = user.favorites;
    }
  } else {
    // Guest like handling
    const guest = getGuestLikes();
    const has = guest.includes(artworkId);
    nextIsLiked = !has;
    nextFavorites = has ? guest.filter((id) => id !== artworkId) : [...guest, artworkId];
    setGuestLikes(nextFavorites);
  }

  const newCount = updateArtworkLikeCount(artworkId, nextIsLiked);
  return { favorites: nextFavorites, isLiked: nextIsLiked, newCount };
}

/**
 * Checks if an artwork is liked by current user or guest.
 */
export function isArtworkLiked(
  artworkId: string,
  currentUser: PublicUser | null,
  guestLikes: string[] = []
): boolean {
  if (!artworkId) return false;
  if (currentUser) {
    return (currentUser.favorites || []).includes(artworkId);
  }
  return guestLikes.includes(artworkId);
}

/**
 * Toggles archive on an artwork for current user or guest.
 */
export function toggleArchiveArtwork(
  artworkId: string,
  currentUser: PublicUser | null
): { archive: string[]; isArchived: boolean } {
  if (!artworkId) return { archive: [], isArchived: false };

  if (currentUser?.id === ADMIN_USER_ID) {
    const adminProfile = getStoredAdminProfile();
    const has = (adminProfile.archive || []).includes(artworkId);
    adminProfile.archive = has
      ? adminProfile.archive.filter((id) => id !== artworkId)
      : [...adminProfile.archive, artworkId];
    saveAdminProfile(adminProfile);
    return { archive: adminProfile.archive, isArchived: !has };
  }

  if (currentUser) {
    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.id === currentUser.id);
    if (idx !== -1) {
      const user = users[idx];
      if (!Array.isArray(user.archive)) user.archive = [];
      const has = user.archive.includes(artworkId);
      if (has) {
        user.archive = user.archive.filter((id) => id !== artworkId);
      } else {
        user.archive.push(artworkId);
      }
      users[idx] = user;
      setStoredUsers(users);
      return { archive: user.archive, isArchived: !has };
    }
  }

  // Guest archive
  const guest = getGuestArchive();
  const has = guest.includes(artworkId);
  const next = has ? guest.filter((id) => id !== artworkId) : [...guest, artworkId];
  setGuestArchive(next);
  return { archive: next, isArchived: !has };
}

/**
 * Checks if an artwork is archived by current user or guest.
 */
export function isArtworkArchived(
  artworkId: string,
  currentUser: PublicUser | null,
  guestArchive: string[] = []
): boolean {
  if (!artworkId) return false;
  if (currentUser) {
    return (currentUser.archive || []).includes(artworkId);
  }
  return guestArchive.includes(artworkId);
}

/**
 * Persian date formatter helper
 */
export function formatPersianDate(dateString?: string): string {
  try {
    const d = dateString ? new Date(dateString) : new Date();
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(d);
  } catch {
    return 'امروز';
  }
}

/**
 * Records a completed quiz in active user account or guest storage.
 */
export function recordCompletedQuiz(
  quizResult: {
    level: number;
    levelTitle?: string;
    score: number;
    total: number;
    passed: boolean;
  },
  currentUser: PublicUser | null
): { completedQuizzes: CompletedQuizRecord[]; user?: PublicUser } {
  const levelNames: Record<number, string> = {
    1: 'مرحله ۱ (مبتدی: پیشگامان هنر جهان)',
    2: 'مرحله ۲ (متوسط: شاهکارهای رنسانس و باروک)',
    3: 'مرحله ۳ (پیشرفته: امپرسیونیسم و سبک‌های مدرن)',
    4: 'مرحله ۴ (استاد هنر: جزئیات فوق تخصصی)',
    5: 'مرحله ۵ (استاد اعظم: آزمون تطبیقی و مکاتب)'
  };

  const newRecord: CompletedQuizRecord = {
    level: quizResult.level,
    levelTitle: quizResult.levelTitle || levelNames[quizResult.level] || `مرحله ${quizResult.level}`,
    score: quizResult.score,
    total: quizResult.total,
    passed: quizResult.passed,
    date: formatPersianDate()
  };

  if (currentUser?.id === ADMIN_USER_ID) {
    const adminProfile = getStoredAdminProfile();
    adminProfile.completedQuizzes.unshift(newRecord);
    saveAdminProfile(adminProfile);
    return {
      completedQuizzes: adminProfile.completedQuizzes,
      user: toPublicUser(adminProfile)
    };
  }

  if (currentUser) {
    const users = getStoredUsers();
    const idx = users.findIndex((u) => u.id === currentUser.id);
    if (idx !== -1) {
      const user = users[idx];
      if (!Array.isArray(user.completedQuizzes)) user.completedQuizzes = [];
      // Keep most recent first
      user.completedQuizzes.unshift(newRecord);
      users[idx] = user;
      setStoredUsers(users);
      return { completedQuizzes: user.completedQuizzes, user: toPublicUser(user) };
    }
  }

  // Guest quizzes
  const guest = getGuestQuizzes();
  guest.unshift(newRecord);
  setGuestQuizzes(guest);
  return { completedQuizzes: guest };
}

/**
 * Strict role check: returns true ONLY if user is logged in with verified admin role.
 */
export function isAdmin(user: PublicUser | null): boolean {
  return Boolean(user && user.role === 'admin');
}

