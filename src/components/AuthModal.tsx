import { useEffect, useState, useRef, type ChangeEvent } from 'react';
import {
  Heart,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  Upload,
  User as UserIcon,
  X,
  CheckCircle2,
  AlertCircle,
  Bookmark,
  Award,
  Users,
  Trash2,
  Music
} from 'lucide-react';
import { ARTWORKS } from '../data/artworks';
import { useLanguage } from '../i18n/LanguageContext';
import { localizeArtwork } from '../i18n/data/artworksEn';
import { localizeMusicTrack } from '../i18n/data/gamesAndMovementsEn';
import {
  UI_COPY,
  formatNumber,
  formatQuizRecordDate,
  localizeCuratedAvatar,
  translateAuthError,
  translateMusicError,
  translateQuizHistoryTitle,
  translateUserBio
} from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import {
  CURATED_AVATARS,
  getStoredUsers,
  isAdmin,
  loginUser,
  logoutUser,
  refreshAdminAuthToken,
  registerUser,
  switchUser,
  updateUserProfile,
  type PublicUser
} from '../utils/auth';
import { canDeleteMusicTrack, type MusicTrack } from '../utils/musicStorage';
import { soundEngine } from '../utils/soundEngine';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  currentUser: PublicUser | null;
  onUserChange: (user: PublicUser | null) => void;
  onSelectArtwork: (artworkId: string) => void;
  onToggleLike: (artworkId: string) => void;
  onToggleArchive?: (artworkId: string) => void;
  tracks?: MusicTrack[];
  onDeleteTrack?: (trackId: string) => Promise<boolean> | boolean | void;
  initialTab?: 'signin' | 'signup' | 'profile' | 'favorites' | 'archive' | 'quizzes' | 'accounts';
}

export function AuthModal({
  open,
  onClose,
  currentUser,
  onUserChange,
  onSelectArtwork,
  onToggleLike,
  onToggleArchive = () => {},
  tracks = [],
  onDeleteTrack = () => {},
  initialTab = 'signin'
}: AuthModalProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].auth;

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>(
    initialTab === 'signup' ? 'signup' : 'signin'
  );
  const [profileTab, setProfileTab] = useState<
    'favorites' | 'archive' | 'quizzes' | 'edit' | 'accounts' | 'admin'
  >(
    initialTab === 'archive'
      ? 'archive'
      : initialTab === 'quizzes'
      ? 'quizzes'
      : initialTab === 'accounts'
      ? 'accounts'
      : 'favorites'
  );

  // Sign In form fields
  const [signInIdentifier, setSignInIdentifier] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up form fields (NO email required!)
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpUsername, setSignUpUsername] = useState('');
  const [signUpDisplayName, setSignUpDisplayName] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpAvatar, setSignUpAvatar] = useState(CURATED_AVATARS[0].url);

  // Edit Profile form fields
  const [editDisplayName, setEditDisplayName] = useState(currentUser?.displayName || '');
  const [editBio, setEditBio] = useState(currentUser?.bio || '');
  const [editAvatar, setEditAvatar] = useState(currentUser?.avatar || CURATED_AVATARS[0].url);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successState, setSuccessState] = useState<
    { type: 'profileUpdated' } | { type: 'switched'; name: string } | null
  >(null);
  const [pendingDeleteTrackId, setPendingDeleteTrackId] = useState<string | null>(null);
  const [adminConfirmPassword, setAdminConfirmPassword] = useState('');
  const [adminConfirmError, setAdminConfirmError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
    setSuccessState(null);
    setPendingDeleteTrackId(null);
    setAdminConfirmPassword('');
    setAdminConfirmError(null);
    if (currentUser) {
      setEditDisplayName(currentUser.displayName);
      setEditBio(currentUser.bio);
      setEditAvatar(currentUser.avatar);
      if (initialTab === 'archive' || initialTab === 'quizzes' || initialTab === 'accounts') {
        setProfileTab(initialTab);
      } else {
        setProfileTab(isAdmin(currentUser) ? 'admin' : 'favorites');
      }
    } else {
      setAuthMode(initialTab === 'signup' ? 'signup' : 'signin');
    }
  }, [open, currentUser?.id, initialTab]);

  if (!open) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);
    soundEngine.playTap();

    try {
      const res = await loginUser(signInIdentifier, signInPassword);
      if (res.success && res.user) {
        onUserChange(res.user);
        setEditDisplayName(res.user.displayName);
        setEditBio(res.user.bio);
        setEditAvatar(res.user.avatar);
        setSignInPassword('');
        setProfileTab(isAdmin(res.user) ? 'admin' : 'favorites');
        soundEngine.playCelebration();
      } else {
        soundEngine.playWrong();
        setErrorMessage(res.error || 'خطایی در ورود به حساب رخ داد.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);
    soundEngine.playTap();

    try {
      const res = await registerUser({
        email: signUpEmail,
        username: signUpUsername,
        displayName: signUpDisplayName,
        password: signUpPassword,
        avatar: signUpAvatar
      });

      if (res.success && res.user) {
        onUserChange(res.user);
        setEditDisplayName(res.user.displayName);
        setEditBio(res.user.bio);
        setEditAvatar(res.user.avatar);
        soundEngine.playCelebration();
      } else {
        soundEngine.playWrong();
        setErrorMessage(res.error || 'خطایی در ایجاد حساب کاربری رخ داد.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setErrorMessage(null);
    setSuccessState(null);
    soundEngine.playTap();

    const res = updateUserProfile(currentUser.id, {
      displayName: editDisplayName,
      bio: editBio,
      avatar: editAvatar
    });

    if (res.success && res.user) {
      onUserChange(res.user);
      setSuccessState({ type: 'profileUpdated' });
      setTimeout(() => setSuccessState(null), 3500);
    } else {
      soundEngine.playWrong();
      setErrorMessage(res.error || 'خطایی در به‌روزرسانی پروفایل رخ داد.');
    }
  };

  const handleSignOut = () => {
    soundEngine.playTap();
    logoutUser();
    onUserChange(null);
    setAuthMode('signin');
  };

  const handleSwitchAccount = (userId: string) => {
    soundEngine.playTap();
    const res = switchUser(userId);
    if (res.success && res.user) {
      onUserChange(res.user);
      setEditDisplayName(res.user.displayName);
      setEditBio(res.user.bio);
      setEditAvatar(res.user.avatar);
      setProfileTab('favorites');
      setSuccessState({ type: 'switched', name: res.user.displayName });
      setTimeout(() => setSuccessState(null), 3000);
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('لطفاً یک فایل تصویری معتبر انتخاب کنید.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMessage('حجم تصویر نباید بیشتر از ۲ مگابایت باشد.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (currentUser) {
        setEditAvatar(dataUrl);
      } else {
        setSignUpAvatar(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const favoriteArtworks = currentUser
    ? ARTWORKS.filter((art) => (currentUser.favorites || []).includes(art.id)).map((art) =>
        localizeArtwork(art, lang)
      )
    : [];

  const archivedArtworks = currentUser
    ? ARTWORKS.filter((art) => (currentUser.archive || []).includes(art.id)).map((art) =>
        localizeArtwork(art, lang)
      )
    : [];

  const storedUsers = getStoredUsers();
  const uploadedTracks = tracks.filter((t) => !t.isBuiltIn);

  const renderedSuccessMessage = successState
    ? successState.type === 'profileUpdated'
      ? copy.profileUpdatedSuccess
      : copy.accountSwitchedSuccess(successState.name)
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--art-frame-bg, #FBF4E2)',
          borderColor: 'var(--art-frame-border, #9D9676)'
        }}
        className="relative w-full max-w-2xl max-h-[92vh] border-2 rounded-[28px] p-5 sm:p-7 shadow-2xl backdrop-blur-md overflow-y-auto transition-colors duration-1000 flex flex-col text-start"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          aria-label={copy.closeModalAria}
          style={{ color: 'var(--ui-accent)' }}
          className={`absolute top-4 ${
            isRtl ? 'left-4' : 'right-4'
          } p-1.5 rounded-full hover:bg-[var(--ui-card-bg)] transition-colors z-20`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* =========================================================
            STATE A: LOGGED IN USER PROFILE
           ========================================================= */}
        {currentUser ? (
          <div>
            {/* User Header Profile Banner */}
            <div
              style={{
                backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                borderColor: 'var(--ui-card-border, #C3B693)'
              }}
              className="border rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center gap-4 shadow-xs"
            >
              <div
                style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
                className="w-18 h-18 rounded-full overflow-hidden border-2 bg-black/5 shrink-0 shadow-xs relative"
              >
                <img
                  src={resolveAssetUrl(currentUser.avatar)}
                  alt={currentUser.displayName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 text-center sm:text-start min-w-0">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2
                    id="auth-modal-title"
                    style={{ color: 'var(--ui-text-color)' }}
                    className="text-xl font-black truncate"
                  >
                    {currentUser.displayName}
                  </h2>
                  {currentUser.role === 'admin' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-900 border border-amber-400">
                      <ShieldCheck className="w-3 h-3 text-amber-700" />
                      {copy.roleAdmin}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/15 text-emerald-900 border border-emerald-400">
                      <Sparkles className="w-3 h-3 text-emerald-700" />
                      {copy.roleUser}
                    </span>
                  )}
                </div>

                <p style={{ color: 'var(--ui-subtext)' }} className="text-xs font-semibold mt-1" dir="ltr">
                  @{currentUser.username} {currentUser.email ? `· ${currentUser.email}` : ''}
                </p>

                {currentUser.bio && (
                  <p style={{ color: 'var(--ui-text-color)' }} className="text-xs mt-2 line-clamp-2">
                    {translateUserBio(currentUser.bio, lang)}
                  </p>
                )}
              </div>
            </div>

            {/* Profile Navigation Tabs */}
            <div
              className="flex flex-wrap items-center justify-start gap-1.5 sm:gap-2 border-b pb-3 mb-5"
              style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
              role="tablist"
              aria-label={copy.tabsAria}
            >
              <button
                type="button"
                role="tab"
                aria-selected={profileTab === 'favorites'}
                onClick={() => {
                  soundEngine.playTap();
                  setProfileTab('favorites');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                  profileTab === 'favorites'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-[var(--ui-card-bg)]'
                }`}
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>{copy.tabFavorites}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/15">
                  {formatNumber(currentUser.favorites.length, lang)}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={profileTab === 'archive'}
                onClick={() => {
                  soundEngine.playTap();
                  setProfileTab('archive');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                  profileTab === 'archive'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-[var(--ui-card-bg)]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span>{copy.tabArchive}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/15">
                  {formatNumber((currentUser.archive || []).length, lang)}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={profileTab === 'quizzes'}
                onClick={() => {
                  soundEngine.playTap();
                  setProfileTab('quizzes');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                  profileTab === 'quizzes'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-[var(--ui-card-bg)]'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{copy.tabQuizzes}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/15">
                  {formatNumber((currentUser.completedQuizzes || []).length, lang)}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={profileTab === 'edit'}
                onClick={() => {
                  soundEngine.playTap();
                  setProfileTab('edit');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                  profileTab === 'edit'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-[var(--ui-card-bg)]'
                }`}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>{copy.tabEdit}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={profileTab === 'accounts'}
                onClick={() => {
                  soundEngine.playTap();
                  setProfileTab('accounts');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                  profileTab === 'accounts'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-[var(--ui-card-bg)]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{copy.tabAccounts}</span>
              </button>

              {currentUser.role === 'admin' && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileTab === 'admin'}
                  onClick={() => {
                    soundEngine.playTap();
                    setProfileTab('admin');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                    profileTab === 'admin'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : 'text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{copy.tabAdmin}</span>
                </button>
              )}
            </div>

            {/* Sub-tab 1: Favorites / Liked Artworks */}
            {profileTab === 'favorites' && (
              <div>
                {favoriteArtworks.length === 0 ? (
                  <div
                    style={{
                      backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                      borderColor: 'var(--ui-card-border, #C3B693)'
                    }}
                    className="border rounded-2xl p-8 text-center space-y-3"
                  >
                    <Heart className="w-10 h-10 mx-auto text-[#C23B22]" strokeWidth={1.8} />
                    <h3 style={{ color: 'var(--ui-text-color)' }} className="text-base font-bold">
                      {copy.favEmptyTitle}
                    </h3>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed max-w-sm mx-auto">
                      {copy.favEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pe-1">
                    {favoriteArtworks.map((art) => (
                      <div
                        key={art.id}
                        style={{
                          backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                          borderColor: 'var(--ui-card-border, #C3B693)'
                        }}
                        className="border rounded-xl p-2.5 flex items-center gap-3 shadow-xs hover:border-[var(--ui-accent)] transition-all group"
                      >
                        <img
                          src={resolveAssetUrl(art.image)}
                          alt={art.title}
                          className="w-16 h-16 rounded-lg object-cover shrink-0 border border-black/10"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 style={{ color: 'var(--ui-text-color)' }} className="font-extrabold text-sm truncate">
                            {art.title}
                          </h4>
                          <p style={{ color: 'var(--ui-subtext)' }} className="text-xs truncate mt-0.5">
                            {art.artist} · {art.year}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playTap();
                                onSelectArtwork(art.id);
                                onClose();
                              }}
                              style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                              className="text-[11px] font-bold px-3 py-1 rounded-full transition-colors"
                            >
                              {copy.exploreArt}
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleLike(art.id)}
                              aria-label={copy.removeFavAria(art.title)}
                              className="text-[11px] text-[#C23B22] hover:underline font-bold transition-colors"
                            >
                              {copy.remove}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Sub-tab 2: Archive */}
            {profileTab === 'archive' && (
              <div>
                {archivedArtworks.length === 0 ? (
                  <div
                    style={{
                      backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                      borderColor: 'var(--ui-card-border, #C3B693)'
                    }}
                    className="border rounded-2xl p-8 text-center space-y-3"
                  >
                    <Bookmark className="w-10 h-10 mx-auto text-[#444D36]" strokeWidth={1.8} />
                    <h3 style={{ color: 'var(--ui-text-color)' }} className="text-base font-bold">
                      {copy.archiveEmptyTitle}
                    </h3>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed max-w-sm mx-auto">
                      {copy.archiveEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pe-1">
                    {archivedArtworks.map((art) => (
                      <div
                        key={art.id}
                        style={{
                          backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                          borderColor: 'var(--ui-card-border, #C3B693)'
                        }}
                        className="border rounded-xl p-2.5 flex items-center gap-3 shadow-xs hover:border-[var(--ui-accent)] transition-all group"
                      >
                        <img
                          src={resolveAssetUrl(art.image)}
                          alt={art.title}
                          className="w-16 h-16 rounded-lg object-cover shrink-0 border border-black/10"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 style={{ color: 'var(--ui-text-color)' }} className="font-extrabold text-sm truncate">
                            {art.title}
                          </h4>
                          <p style={{ color: 'var(--ui-subtext)' }} className="text-xs truncate mt-0.5">
                            {art.artist} · {art.year}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playTap();
                                onSelectArtwork(art.id);
                                onClose();
                              }}
                              style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                              className="text-[11px] font-bold px-3 py-1 rounded-full transition-colors"
                            >
                              {copy.exploreArt}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playTap();
                                onToggleArchive(art.id);
                              }}
                              aria-label={copy.removeArchiveAria(art.title)}
                              className="text-[11px] text-[#7A6D59] hover:text-[#3E352B] font-bold transition-colors"
                            >
                              {copy.removeFromArchive}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Sub-tab 3: Quizzes History */}
            {profileTab === 'quizzes' && (
              <div>
                {(currentUser.completedQuizzes || []).length === 0 ? (
                  <div
                    style={{
                      backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                      borderColor: 'var(--ui-card-border, #C3B693)'
                    }}
                    className="border rounded-2xl p-8 text-center space-y-3"
                  >
                    <Award className="w-10 h-10 mx-auto text-[#7A6D59]" strokeWidth={1.8} />
                    <h3 style={{ color: 'var(--ui-text-color)' }} className="text-base font-bold">
                      {copy.quizEmptyTitle}
                    </h3>
                    <p style={{ color: 'var(--ui-subtext)' }} className="text-xs leading-relaxed max-w-sm mx-auto">
                      {copy.quizEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pe-1">
                    {currentUser.completedQuizzes.map((quiz, qIdx) => (
                      <div
                        key={qIdx}
                        style={{
                          backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                          borderColor: 'var(--ui-card-border, #C3B693)'
                        }}
                        className="border rounded-xl p-3 flex items-center justify-between gap-3 shadow-xs"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="text-2xl">{quiz.passed ? '🏆' : '🎨'}</div>
                          <div className="min-w-0">
                            <h4 style={{ color: 'var(--ui-text-color)' }} className="font-black text-sm truncate">
                              {translateQuizHistoryTitle(quiz.level, quiz.levelTitle, lang)}
                            </h4>
                            <p style={{ color: 'var(--ui-subtext)' }} className="text-xs mt-0.5">
                              {copy.quizDateLabel(formatQuizRecordDate(quiz.date, lang))}
                            </p>
                          </div>
                        </div>

                        <div className="text-end shrink-0">
                          <div
                            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              quiz.passed
                                ? 'bg-emerald-600/20 text-emerald-900 border border-emerald-400'
                                : 'bg-amber-600/20 text-amber-900 border border-amber-400'
                            }`}
                          >
                            {quiz.passed ? copy.quizPassed : copy.quizNeedsWork}
                          </div>
                          <div style={{ color: 'var(--ui-text-color)' }} className="text-xs font-extrabold mt-1 text-center">
                            {copy.quizScoreLine(
                              formatNumber(quiz.score, lang),
                              formatNumber(quiz.total, lang)
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Sub-tab 4: Edit Profile & Avatar */}
            {profileTab === 'edit' && (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div>
                  <label
                    style={{ color: 'var(--ui-text-color)' }}
                    className="block text-xs font-bold mb-2"
                  >
                    {copy.editAvatarLabel}
                  </label>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                    {CURATED_AVATARS.map((rawAvatar) => {
                      const avatar = localizeCuratedAvatar(rawAvatar, lang);
                      return (
                        <button
                          key={avatar.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playTap();
                            setEditAvatar(avatar.url);
                          }}
                          className={`relative rounded-xl p-1 border-2 transition-all flex flex-col items-center ${
                            editAvatar === avatar.url
                              ? 'border-emerald-600 bg-emerald-500/10 scale-105'
                              : 'border-transparent hover:border-[var(--ui-card-border)]'
                          }`}
                        >
                          <img
                            src={resolveAssetUrl(avatar.url)}
                            alt={avatar.name}
                            className="w-12 h-12 rounded-full object-cover border"
                          />
                          <span style={{ color: 'var(--ui-text-color)' }} className="text-[10px] font-bold truncate mt-1 w-full text-center">
                            {avatar.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        backgroundColor: 'var(--ui-card-bg)',
                        borderColor: 'var(--ui-card-border)',
                        color: 'var(--ui-text-color)'
                      }}
                      className="border rounded-xl px-3 py-1.5 text-xs font-bold flex items-center gap-2 hover:bg-black/5 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {copy.uploadDevicePhoto}
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="edit-display-name"
                    style={{ color: 'var(--ui-text-color)' }}
                    className="block text-xs font-bold mb-1"
                  >
                    {copy.displayNameLabel}
                  </label>
                  <input
                    id="edit-display-name"
                    type="text"
                    value={editDisplayName}
                    onChange={(e) => setEditDisplayName(e.target.value)}
                    maxLength={40}
                    required
                    style={{
                      backgroundColor: 'var(--ui-search-bg, #FFF)',
                      borderColor: 'var(--ui-card-border, #C3B693)',
                      color: 'var(--ui-text-color)'
                    }}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-bio"
                    style={{ color: 'var(--ui-text-color)' }}
                    className="block text-xs font-bold mb-1"
                  >
                    {copy.bioLabel}
                  </label>
                  <textarea
                    id="edit-bio"
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    rows={2}
                    maxLength={200}
                    style={{
                      backgroundColor: 'var(--ui-search-bg, #FFF)',
                      borderColor: 'var(--ui-card-border, #C3B693)',
                      color: 'var(--ui-text-color)'
                    }}
                    className="w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)] resize-none"
                  />
                </div>

                {renderedSuccessMessage && (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-100 p-2.5 rounded-xl border border-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{renderedSuccessMessage}</span>
                  </div>
                )}

                {errorMessage && (
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-800 bg-rose-100 p-2.5 rounded-xl border border-rose-300">
                    <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                    <span>{translateAuthError(errorMessage, lang)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                    className="flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-colors"
                  >
                    {copy.saveProfileChanges}
                  </button>
                </div>
              </form>
            )}

            {/* Sub-tab 5: Switch Accounts */}
            {profileTab === 'accounts' && (
              <div className="space-y-4">
                <div className="text-xs font-bold text-[var(--ui-text-color)]">
                  {copy.accountsSavedHeading}
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pe-1">
                  {storedUsers.map((u) => {
                    const isActive = u.id === currentUser.id;
                    return (
                      <div
                        key={u.id}
                        style={{
                          backgroundColor: isActive ? 'var(--ui-card-bg, #DFD9B5)' : 'rgba(0,0,0,0.04)',
                          borderColor: isActive ? 'var(--ui-accent)' : 'var(--ui-card-border)'
                        }}
                        className={`border rounded-xl p-2.5 flex items-center justify-between gap-3 transition-all ${
                          isActive ? 'ring-2 ring-[var(--ui-accent)]/20' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={resolveAssetUrl(u.avatar)}
                            alt={u.displayName}
                            className="w-10 h-10 rounded-full object-cover border"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-extrabold text-xs text-[var(--ui-text-color)] truncate">
                                {u.displayName}
                              </span>
                              {isActive && (
                                <span className="text-[10px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded-full">
                                  {copy.activeBadge}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[var(--ui-subtext)] truncate" dir="ltr">
                              @{u.username}
                            </div>
                          </div>
                        </div>

                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => handleSwitchAccount(u.id)}
                            style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                            className="text-xs font-bold px-3 py-1 rounded-full hover:opacity-90 transition-opacity"
                          >
                            {copy.switchToAccount}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      logoutUser();
                      onUserChange(null);
                      setAuthMode('signin');
                    }}
                    style={{
                      backgroundColor: 'var(--ui-card-bg)',
                      borderColor: 'var(--ui-card-border)',
                      color: 'var(--ui-text-color)'
                    }}
                    className="border rounded-xl py-2 px-3 text-xs font-bold hover:bg-black/5 transition-colors flex-1 text-center"
                  >
                    {copy.signInAnother}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      logoutUser();
                      onUserChange(null);
                      setAuthMode('signup');
                    }}
                    style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                    className="rounded-xl py-2 px-3 text-xs font-bold hover:opacity-90 transition-opacity flex-1 text-center"
                  >
                    {copy.createNewAccountBtn}
                  </button>
                </div>
              </div>
            )}

            {/* Sub-tab 6: Admin Panel */}
            {profileTab === 'admin' && isAdmin(currentUser) && (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs space-y-2 text-amber-950">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-sm">{copy.adminPanelTitle}</span>
                    <span className="bg-amber-200 px-2.5 py-0.5 rounded-full font-bold">
                      {copy.adminBadge(currentUser.displayName)}
                    </span>
                  </div>
                  <p className="text-amber-800 leading-relaxed">{copy.adminPanelDesc}</p>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="bg-white p-2.5 rounded-xl border border-amber-100 text-center">
                      <div className="text-xs text-amber-700">{copy.registeredUsersStat}</div>
                      <div className="text-lg font-black mt-0.5">
                        {formatNumber(storedUsers.length, lang)}
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-amber-100 text-center">
                      <div className="text-xs text-amber-700">{copy.uploadedTracksStat}</div>
                      <div className="text-lg font-black mt-0.5">
                        {formatNumber(uploadedTracks.length, lang)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Registered Users List */}
                <div className="space-y-2">
                  <div className="text-xs font-black text-[#4D4438] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-amber-800" />
                    <span>{copy.registeredUsersList(formatNumber(storedUsers.length, lang))}</span>
                  </div>
                  {storedUsers.length === 0 ? (
                    <div className="bg-black/5 rounded-xl p-3 text-xs text-[#6C5F4E] text-center">
                      {copy.noUsersRegistered}
                    </div>
                  ) : (
                    <div className="max-h-40 overflow-y-auto space-y-1.5 pe-1">
                      {storedUsers.map((u) => (
                        <div
                          key={u.id}
                          data-testid={`admin-user-row-${u.id}`}
                          className="bg-black/5 p-2.5 rounded-xl flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={resolveAssetUrl(u.avatar)}
                              alt={u.displayName}
                              className="w-8 h-8 rounded-full object-cover border border-black/15 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold truncate text-[#3E352B]">
                                {u.displayName}
                              </div>
                              <div className="text-[11px] text-[#6C5F4E] truncate" dir="ltr">
                                @{u.username}
                                {u.email ? ` · ${u.email}` : ''}
                              </div>
                            </div>
                          </div>
                          <div className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/10 shrink-0">
                            {copy.userStatsBadge(
                              formatNumber(u.favorites.length, lang),
                              formatNumber(u.completedQuizzes.length, lang)
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Uploaded Content / Tracks Moderation */}
                <div className="space-y-2">
                  <div className="text-xs font-black text-[#4D4438] flex items-center gap-1.5">
                    <Music className="w-4 h-4 text-amber-800" />
                    <span>{copy.uploadedTracksList(formatNumber(uploadedTracks.length, lang))}</span>
                  </div>
                  {uploadedTracks.length === 0 ? (
                    <div className="bg-black/5 rounded-xl p-3 text-xs text-[#6C5F4E] text-center">
                      {copy.noUploadedTracks}
                    </div>
                  ) : (
                    <div className="max-h-52 overflow-y-auto space-y-2 pe-1">
                      {uploadedTracks.map((rawTrack) => {
                        const track = localizeMusicTrack(rawTrack, lang);
                        return (
                          <div
                            key={track.id}
                            data-testid={`admin-track-row-${track.id}`}
                            className="bg-black/5 border border-black/10 p-2.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              <img
                                src={resolveAssetUrl(track.coverUrl)}
                                alt={track.title}
                                className="w-11 h-11 rounded-lg object-cover border border-black/15 shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="font-black text-[#3E352B] truncate">
                                  {track.title}
                                </div>
                                <div className="text-[11px] text-[#6C5F4E] truncate">
                                  {track.artist}
                                </div>
                                <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#5C5040]">
                                  <img
                                    src={resolveAssetUrl(track.uploaderAvatar)}
                                    alt=""
                                    className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                                  />
                                  <span className="truncate">
                                    {track.uploadedByAdmin
                                      ? copy.uploadedByAdminTrack(track.uploaderName)
                                      : copy.uploadedByUserTrack(track.uploaderName)}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {canDeleteMusicTrack(rawTrack, isAdmin(currentUser)) && (
                              <button
                                type="button"
                                onClick={async () => {
                                  soundEngine.playTap();
                                  const ok = await onDeleteTrack(track.id);
                                  if (ok === false) {
                                    setPendingDeleteTrackId(track.id);
                                    setAdminConfirmError(null);
                                  }
                                }}
                                aria-label={copy.deleteContentAria(track.title)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-[11px] hover:bg-rose-700 transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{copy.deleteBtn}</span>
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {pendingDeleteTrackId && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setAdminConfirmError(null);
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
                      className="bg-amber-50 border border-amber-300 rounded-xl p-3 space-y-2 text-xs"
                    >
                      <div className="font-bold text-amber-950">
                        {UI_COPY[lang].music.deleteConfirmPrompt}
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="password"
                          value={adminConfirmPassword}
                          onChange={(e) => setAdminConfirmPassword(e.target.value)}
                          placeholder={UI_COPY[lang].music.adminPasswordPlaceholder}
                          required
                          className="flex-1 px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs text-[#3E352B]"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-700"
                        >
                          {UI_COPY[lang].music.confirmDelete}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingDeleteTrackId(null);
                            setAdminConfirmPassword('');
                            setAdminConfirmError(null);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-black/10 text-[#3E352B] font-bold"
                        >
                          {UI_COPY[lang].music.cancel}
                        </button>
                      </div>
                      {adminConfirmError && (
                        <div className="text-rose-700 font-bold">
                          {translateMusicError(adminConfirmError, lang)}
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* Sign Out Button */}
            <div className="border-t pt-4 mt-6 flex justify-between items-center" style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-1.5 text-xs font-bold text-[#C23B22] hover:underline transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>{copy.signOut}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                className="px-5 py-1.5 rounded-full text-xs font-bold transition-colors"
              >
                {copy.close}
              </button>
            </div>
          </div>
        ) : (
          /* =========================================================
             STATE B: AUTHENTICATION FLOW (SIGN IN / SIGN UP)
             ========================================================= */
          <div>
            <div className="text-center mb-5">
              <div
                style={{ borderColor: 'var(--ui-card-border, #C3B693)' }}
                className="w-16 h-16 rounded-full overflow-hidden border-2 bg-black/5 mx-auto mb-2 flex items-center justify-center shadow-xs"
              >
                <UserIcon className="w-8 h-8 text-[var(--ui-accent)]" strokeWidth={1.8} />
              </div>

              <h2
                id="auth-modal-title"
                style={{ color: 'var(--ui-text-color)' }}
                className="text-2xl font-black"
              >
                {authMode === 'signin' ? copy.signInTitle : copy.signUpTitle}
              </h2>
              <p style={{ color: 'var(--ui-subtext)' }} className="text-xs mt-1">
                {authMode === 'signin' ? copy.signInSubtitle : copy.signUpSubtitle}
              </p>
            </div>

            {/* Auth Mode Toggle Buttons */}
            <div
              style={{
                backgroundColor: 'var(--ui-card-bg, #DFD9B5)',
                borderColor: 'var(--ui-card-border, #C3B693)'
              }}
              className="flex border rounded-2xl p-1 mb-5"
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setAuthMode('signin');
                  setErrorMessage(null);
                }}
                className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  authMode === 'signin'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-black/5'
                }`}
              >
                {copy.signInTab}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setAuthMode('signup');
                  setErrorMessage(null);
                }}
                className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  authMode === 'signup'
                    ? 'bg-[var(--ui-btn-bg)] text-[var(--ui-btn-text)] shadow-xs'
                    : 'text-[var(--ui-text-color)] hover:bg-black/5'
                }`}
              >
                {copy.signUpTab}
              </button>
            </div>

            {/* SIGN IN FORM */}
            {authMode === 'signin' ? (
              <div className="space-y-4">
                {/* Fast Switcher for Stored Accounts */}
                {storedUsers.length > 0 && (
                  <div className="mb-4 pb-3 border-b border-[var(--ui-card-border)]">
                    <div className="text-xs font-bold text-[var(--ui-text-color)] mb-2">
                      {copy.fastSwitchHeading}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {storedUsers.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => handleSwitchAccount(u.id)}
                          style={{
                            backgroundColor: 'var(--ui-card-bg)',
                            borderColor: 'var(--ui-card-border)',
                            color: 'var(--ui-text-color)'
                          }}
                          className="flex items-center gap-2 px-3 py-1.5 border rounded-xl hover:border-[var(--ui-accent)] text-xs font-bold transition-all shadow-xs"
                        >
                          <img
                            src={resolveAssetUrl(u.avatar)}
                            alt={u.displayName}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span>{u.displayName}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSignIn} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="signin-identifier"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.identifierLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="signin-identifier"
                        type="text"
                        value={signInIdentifier}
                        onChange={(e) => setSignInIdentifier(e.target.value)}
                        placeholder={copy.identifierPlaceholder}
                        required
                        style={{
                          backgroundColor: 'var(--ui-search-bg, #FFF)',
                          borderColor: 'var(--ui-card-border, #C3B693)',
                          color: 'var(--ui-text-color)'
                        }}
                        className={`w-full ${
                          isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                        } py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]`}
                      />
                      <UserIcon
                        className={`w-4 h-4 text-gray-500 absolute ${
                          isRtl ? 'right-3' : 'left-3'
                        } top-2.5 pointer-events-none`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signin-password"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.passwordLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="signin-password"
                        type="password"
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        style={{
                          backgroundColor: 'var(--ui-search-bg, #FFF)',
                          borderColor: 'var(--ui-card-border, #C3B693)',
                          color: 'var(--ui-text-color)'
                        }}
                        className={`w-full ${
                          isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                        } py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]`}
                      />
                      <Lock
                        className={`w-4 h-4 text-gray-500 absolute ${
                          isRtl ? 'right-3' : 'left-3'
                        } top-2.5 pointer-events-none`}
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-800 bg-rose-100 p-2.5 rounded-xl border border-rose-300">
                      <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                      <span>{translateAuthError(errorMessage, lang)}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                    className="w-full py-2.5 rounded-xl font-bold text-sm shadow-xs transition-colors hover:opacity-95 disabled:opacity-60"
                  >
                    {loading ? copy.signingIn : copy.signInSubmit}
                  </button>
                </form>
              </div>
            ) : (
              /* SIGN UP FORM (NO EMAIL REQUIRED!) */
              <form onSubmit={handleSignUp} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="signup-username"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.usernameReqLabel}
                    </label>
                    <input
                      id="signup-username"
                      type="text"
                      value={signUpUsername}
                      onChange={(e) => setSignUpUsername(e.target.value)}
                      placeholder={copy.usernamePlaceholder}
                      required
                      minLength={3}
                      maxLength={30}
                      style={{
                        backgroundColor: 'var(--ui-search-bg, #FFF)',
                        borderColor: 'var(--ui-card-border, #C3B693)',
                        color: 'var(--ui-text-color)'
                      }}
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-displayname"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.displayNameOptLabel}
                    </label>
                    <input
                      id="signup-displayname"
                      type="text"
                      value={signUpDisplayName}
                      onChange={(e) => setSignUpDisplayName(e.target.value)}
                      placeholder={copy.displayNamePlaceholder}
                      maxLength={40}
                      style={{
                        backgroundColor: 'var(--ui-search-bg, #FFF)',
                        borderColor: 'var(--ui-card-border, #C3B693)',
                        color: 'var(--ui-text-color)'
                      }}
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="signup-password"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.passwordMinLabel}
                    </label>
                    <input
                      id="signup-password"
                      type="password"
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      minLength={4}
                      style={{
                        backgroundColor: 'var(--ui-search-bg, #FFF)',
                        borderColor: 'var(--ui-card-border, #C3B693)',
                        color: 'var(--ui-text-color)'
                      }}
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold mb-1"
                    >
                      {copy.emailOptLabel}
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder={copy.emailOptPlaceholder}
                      style={{
                        backgroundColor: 'var(--ui-search-bg, #FFF)',
                        borderColor: 'var(--ui-card-border, #C3B693)',
                        color: 'var(--ui-text-color)'
                      }}
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ui-accent)]"
                    />
                  </div>
                </div>

                {/* Choose Avatar in Sign Up */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      style={{ color: 'var(--ui-text-color)' }}
                      className="block text-xs font-bold"
                    >
                      {copy.chooseAvatarLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[11px] font-bold text-[var(--ui-accent)] hover:underline flex items-center gap-1"
                    >
                      <Upload className="w-3 h-3" />
                      {copy.uploadPersonalPhoto}
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {CURATED_AVATARS.map((rawAvatar) => {
                      const avatar = localizeCuratedAvatar(rawAvatar, lang);
                      return (
                        <button
                          key={avatar.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playTap();
                            setSignUpAvatar(avatar.url);
                          }}
                          className={`rounded-xl p-1 border-2 transition-all flex flex-col items-center ${
                            signUpAvatar === avatar.url
                              ? 'border-emerald-600 bg-emerald-500/10 scale-105'
                              : 'border-transparent hover:border-[var(--ui-card-border)]'
                          }`}
                        >
                          <img
                            src={resolveAssetUrl(avatar.url)}
                            alt={avatar.name}
                            className="w-10 h-10 rounded-full object-cover border"
                          />
                          <span style={{ color: 'var(--ui-text-color)' }} className="text-[10px] font-bold truncate mt-1 w-full text-center">
                            {avatar.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-800 bg-rose-100 p-2.5 rounded-xl border border-rose-300">
                    <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                    <span>{translateAuthError(errorMessage, lang)}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{ backgroundColor: 'var(--ui-btn-bg)', color: 'var(--ui-btn-text)' }}
                  className="w-full py-2.5 rounded-xl font-bold text-sm shadow-xs transition-colors hover:opacity-95 disabled:opacity-60 mt-1"
                >
                  {loading ? copy.signingUp : copy.signUpSubmit}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
