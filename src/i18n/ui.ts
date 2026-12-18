import type { AppLanguage } from './LanguageContext';
import { formatPersianTimer, toPersianDigits } from '../utils/gameLogic';
import { formatAudioTime } from '../utils/musicStorage';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toAsciiDigits(value: number | string): string {
  return String(value)
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function formatNumber(value: number | string, lang: AppLanguage): string {
  return lang === 'fa' ? toPersianDigits(value) : toAsciiDigits(value);
}

export function formatTimer(seconds: number, lang: AppLanguage): string {
  const formatted = formatPersianTimer(seconds);
  return lang === 'fa' ? formatted : toAsciiDigits(formatted);
}

export function formatAudioTimeLocalized(seconds: number, lang: AppLanguage): string {
  const formatted = formatAudioTime(seconds);
  return lang === 'fa' ? formatted : toAsciiDigits(formatted);
}

const PERSIAN_MONTH_TO_EN: Array<[string, string]> = [
  ['فروردین', 'Farvardin'],
  ['اردیبهشت', 'Ordibehesht'],
  ['خرداد', 'Khordad'],
  ['تیر', 'Tir'],
  ['مرداد', 'Mordad'],
  ['شهریور', 'Shahrivar'],
  ['مهر', 'Mehr'],
  ['آبان', 'Aban'],
  ['آذر', 'Azar'],
  ['دی', 'Dey'],
  ['بهمن', 'Bahman'],
  ['اسفند', 'Esfand'],
  ['ساعت', 'at'],
  ['امروز', 'Today']
];

export function formatQuizRecordDate(dateStr: string, lang: AppLanguage): string {
  if (lang === 'fa') return dateStr;
  let result = toAsciiDigits(dateStr);
  for (const [faMonth, enMonth] of PERSIAN_MONTH_TO_EN) {
    result = result.replaceAll(faMonth, enMonth);
  }
  return result;
}

export function translateQuizHistoryTitle(
  level: number,
  fallbackTitle: string,
  lang: AppLanguage
): string {
  if (lang === 'fa') return fallbackTitle;
  const enTitles: Record<number, string> = {
    1: 'Level 1 (Beginner: Pioneers of World Art)',
    2: 'Level 2 (Intermediate: Renaissance & Baroque Masterpieces)',
    3: 'Level 3 (Advanced: Impressionism & Modern Art)',
    4: 'Level 4 (Art Master: Ultra-Specialized Details)',
    5: 'Level 5 (Grand Master: Comparative Art & Movements)'
  };
  return enTitles[level] || `Level ${level}`;
}

export function translateUserBio(bio: string, lang: AppLanguage): string {
  if (lang === 'fa') return bio;
  if (bio === 'مدیر سایت آرت‌زی') return 'ARTSY Site Administrator';
  if (bio === 'علاقه‌مند به هنر و تاریخ نقاشی در آرت‌زی') {
    return 'Art & painting history enthusiast on ARTSY';
  }
  return bio;
}

const AUTH_ERROR_MAP: Record<string, string> = {
  'نشانی ایمیل وارد شده نامعتبر است.': 'The entered email address is invalid.',
  'این نام کاربری یا نام نمایشی برای مدیریت سایت رزرو شده است.':
    'This username or display name is reserved for site administration.',
  'نام کاربری باید بین ۳ تا ۳۰ نویسه و بدون نشانه‌های خاص غیرمجاز باشد.':
    'Username must be 3–30 characters without disallowed special symbols.',
  'رمز عبور باید حداقل ۴ نویسه داشته باشد.':
    'Password must be at least 4 characters long.',
  'این نشانی ایمیل قبلاً در سامانه ثبت شده است.':
    'This email address is already registered.',
  'این نام کاربری قبلاً توسط کاربر دیگری انتخاب شده است.':
    'This username is already taken.',
  'لطفاً نام کاربری و رمز عبور را وارد کنید.':
    'Please enter your username and password.',
  'رمز عبور وارد شده نادرست است.': 'Incorrect password.',
  'کاربری با این مشخصات یافت نشد.': 'No user found with these credentials.',
  'حساب کاربری مورد نظر یافت نشد.': 'Requested account was not found.',
  'کاربر مورد نظر یافت نشد.': 'User not found.',
  'نام نمایشی نمی‌تواند خالی باشد.': 'Display name cannot be empty.',
  'این نام برای مدیریت سایت رزرو شده است.':
    'This name is reserved for site administration.',
  'خطایی در ورود به حساب رخ داد.': 'An error occurred while signing in.',
  'خطایی در ایجاد حساب کاربری رخ داد.': 'An error occurred while creating your account.',
  'خطایی در به‌روزرسانی پروفایل رخ داد.': 'An error occurred while updating your profile.',
  'لطفاً یک فایل تصویری معتبر انتخاب کنید.': 'Please select a valid image file.',
  'حجم تصویر نباید بیشتر از ۲ مگابایت باشد.': 'Image size must not exceed 2 MB.',
  'رمز عبور مدیریت نادرست است.': 'Incorrect admin password.'
};

export function translateAuthError(err: string | undefined | null, lang: AppLanguage): string {
  if (!err) return '';
  if (lang === 'fa') return err;
  return AUTH_ERROR_MAP[err] || err;
}

const MUSIC_ERROR_MAP: Record<string, string> = {
  'لطفاً یک فایل صوتی معتبر (MP3، WAV، OGG یا M4A) انتخاب کنید.':
    'Please select a valid audio file (MP3, WAV, OGG, or M4A).',
  'حجم فایل صوتی نباید بیشتر از ۱۰۰ مگابایت باشد.':
    'Audio file size must not exceed 100 MB.',
  'مدت‌زمان ترانه نباید بیشتر از ۵ دقیقه (۳۰۰ ثانیه) باشد.':
    'Track duration must not exceed 5 minutes (300 seconds).',
  'لطفاً یک فایل تصویر معتبر (JPG، PNG یا WEBP) انتخاب کنید.':
    'Please select a valid image file (JPG, PNG, or WEBP).',
  'حجم تصویر کاور نباید بیشتر از ۱۰ مگابایت باشد.':
    'Cover image size must not exceed 10 MB.',
  'فایل صوتی معتبر نیست.': 'Invalid audio file.',
  'مدت‌زمان فایل صوتی بیش از حد مجاز است.': 'Audio duration exceeds the allowed limit.',
  'تصویر کاور معتبر نیست.': 'Invalid cover image.',
  'بارگذاری تصویر کاور با خطا مواجه شد.': 'Failed to load cover image.',
  'لطفاً عنوان ترانه را وارد کنید.': 'Please enter the track title.',
  'لطفاً نام خواننده یا هنرمند را وارد کنید.': 'Please enter the artist or performer name.',
  'لطفاً فایل صوتی را انتخاب کنید.': 'Please choose an audio file.',
  'افزودن فایل صوتی با خطا روبه‌رو شد. لطفاً دوباره تلاش کنید.':
    'Adding the audio track failed. Please try again.',
  'رمز عبور مدیریت نادرست است.': 'Incorrect admin password.'
};

export function translateMusicError(err: string | undefined | null, lang: AppLanguage): string {
  if (!err) return '';
  if (lang === 'fa') return err;
  return MUSIC_ERROR_MAP[err] || err;
}

export function localizeCuratedAvatar<T extends { id: string; name: string; url: string; tag: string }>(
  avatar: T,
  lang: AppLanguage
): T {
  if (lang === 'fa') return avatar;
  const map: Record<string, { name: string; tag: string }> = {
    mona_lisa: { name: 'Mona Lisa', tag: 'Leonardo da Vinci' },
    pearl_earring: { name: 'Pearl Earring', tag: 'Johannes Vermeer' },
    van_gogh: { name: 'Vincent van Gogh', tag: 'Post-Impressionism' },
    kahlo: { name: 'Frida Kahlo', tag: 'Surrealism' },
    son_of_man: { name: 'Son of Man', tag: 'René Magritte' }
  };
  const hit = map[avatar.id];
  if (!hit) return avatar;
  return { ...avatar, name: hit.name, tag: hit.tag };
}

export const UI_COPY = {
  fa: {
    siteName: 'آرت‌زی',
    arrowForward: '←',
    arrowBack: '→',
    header: {
      backHomeAria: 'بازگشت به صفحه اصلی',
      accountAriaUser: (name: string) => `حساب کاربری و پروفایل ${name}`,
      accountAriaGuest: 'ورود به حساب کاربری یا عضویت',
      musicAria: 'بخش موزیک و ترانه',
      menuAria: 'منوی اصلی',
      langSwitchAria: 'تغییر زبان سایت به انگلیسی',
      langBadge: 'EN',
      logoAria: 'صفحه اصلی آرت‌زی',
      unmuteAria: 'فعال‌سازی صدا',
      muteAria: 'قطع صدا',
      searchPlaceholder: 'یه شاهکار پیدا کن...',
      searchAria: 'جستجوی شاهکار هنری',
      searchResultsAria: 'نتایج جستجو',
      searchEmpty: (q: string) => `اثر یا هنرمندی با عنوان «${q}» یافت نشد.`,
      artistProfileLabel: 'پروفایل هنرمند',
      navAria: 'منوی ناوبری',
      navHome: 'صفحه اصلی',
      navAccountUser: (name: string) => `حساب کاربری (${name})`,
      navAccountGuest: 'ورود / ایجاد حساب کاربری',
      navFavorites: 'شاهکارهای موردعلاقه (علاقه‌مندی‌ها)',
      navArchive: 'آرشیو تابلوهای من',
      navHistory: 'تاریخ هنر (گالری آثار)',
      navStyles: 'سبک‌های هنری',
      navArtists: 'هنرمندان (زندگی‌نامه و آثار)',
      navQuiz: 'آزمون‌های هنری',
      navJigsaw: 'بازی جورچین',
      navGuess: 'بازی حدس بزن!',
      navColoring: 'دست به قلم شو! (رنگ‌آمیزی)',
      navMusic: 'موزیک و ترانه‌ها',
      navAbout: 'درباره ما',
      navContact: 'راه‌های ارتباطی'
    },
    footer: {
      about: 'درباره ما',
      contact: 'راه‌های ارتباطی',
      home: 'صفحه اصلی',
      logoAria: 'آرت‌زی - صفحه اصلی',
      logoAlt: 'لوگوی آرت‌زی',
      pinterestAria: 'پینترست آرت‌زی',
      telegramAria: 'تلگرام آرت‌زی',
      instagramAria: 'اینستاگرام آرت‌زی'
    },
    home: {
      heroSectionAria: 'معرفی و آثار برگزیده',
      heroTagline: 'جایی برای کشف داستان آثار هنری و تجربه‌ی دنیای شگفت‌انگیز هنر.',
      prevFeaturedAria: 'اثر برگزیده قبلی',
      nextFeaturedAria: 'اثر برگزیده بعدی',
      showArtAria: (t: string) => `نمایش ${t}`,
      inspectArtAria: (t: string) => `مشاهده جزئیات ${t}`,
      exploreCta: 'کاوش در اثر',
      selectFeaturedAria: 'انتخاب اثر برگزیده',
      historyTitle: 'تاریخ هنر',
      viewAll: 'مشاهده',
      prevHistoryAria: 'آثار قبلی تاریخ هنر',
      nextHistoryAria: 'آثار بعدی تاریخ هنر',
      quizzesTitle: 'آزمون‌ها',
      quizStart: 'شروع',
      quizLockedAria: (t: string) => `سطح ${t} قفل است`,
      gamesTitle: 'بازی‌ها',
      gameColoring: 'دست به قلم شو!',
      gameGuess: 'حدس بزن!',
      gameJigsaw: 'جورچین',
      artistsTitle: 'هنرمندان',
      viewAllArtists: (count: string) => `مشاهده همه ${count} هنرمند`,
      stylesTitle: 'سبک‌های هنری',
      styleNotableCount: (count: string) => `${count} هنرمند برجسته`,
      exploreStyleCta: 'بررسی سبک ←',
      viewAllStyles: (count: string) => `مشاهده همه ${count} سبک هنری`
    },
    modals: {
      aboutCloseAria: 'بستن پنجره درباره ما',
      aboutTitle: 'درباره آرت‌زی (ARTSY)',
      aboutDesc:
        'آرت‌زی جایی برای کشف داستان آثار هنری، شناخت سبک‌های ماندگار تاریخ هنر و تجربه‌ی بازی‌وار دنیای شگفت‌انگیز نقاشی است.',
      aboutCreator: 'ساخته شده توسط پریِ نینیا',
      creatorNameAlt: 'پریِ نینیا',
      aboutFeatures:
        'شامل کاوشگر تعاملی تابلوها، آزمون‌های پنج‌مرحله‌ای تاریخ هنر، جورچین شاهکارها، بازی حدس اثر و رنگ‌آمیزی وکتور خطی.',
      close: 'بستن',
      contactCloseAria: 'بستن پنجره راه‌های ارتباطی',
      contactTitle: 'راه‌های ارتباطی با آرت‌زی',
      contactSubtitle: 'برای ارسال پیشنهادها، نقدهای هنری و همکاری با تیم آرت‌زی:',
      emailLabel: 'ایمیل',
      instagramLabel: 'اینستاگرام',
      telegramLabel: 'تلگرام',
      gotIt: 'متوجه شدم'
    },
    like: {
      removeAria: (t?: string) => `حذف ${t ? `«${t}»` : 'اثر'} از علاقه‌مندی‌ها`,
      addAria: (t?: string) => `افزودن ${t ? `«${t}»` : 'اثر'} به علاقه‌مندی‌ها`,
      liked: 'پسندیده شد',
      like: 'علاقه‌مندی'
    },
    detail: {
      prevArtAria: 'اثر قبلی',
      nextArtAria: 'اثر بعدی',
      showFullPainting: 'نمایش کامل تابلو ✕',
      removeArchiveAria: (t: string) => `حذف ${t} از آرشیو`,
      addArchiveAria: (t: string) => `افزودن ${t} به آرشیو`,
      inArchive: 'در آرشیو شما',
      addToArchive: 'افزودن به آرشیو',
      downloadAria: (t: string) => `دانلود اثر ${t}`,
      downloadLabel: 'دانلود اثر',
      closerLookHeading: 'نگاهی دقیق‌تر',
      viewProfileAria: (artist: string) => `مشاهده پروفایل ${artist}`,
      profileAndWorks: 'پروفایل و آثار ←'
    },
    history: {
      title: 'تاریخ هنر و سبک‌های نقاشی',
      subtitle: 'مجموعه‌ای از ماندگارترین شاهکارهای نقاشی جهان و آشنایی با مکاتب بزرگ هنری تاریخ.',
      filterAria: 'فیلتر سبک‌های تاریخ هنر',
      filters: {
        all: 'همه آثار',
        renaissance: 'رنسانس',
        baroque_classic: 'باروک و نئوکلاسیسیسم',
        impressionism: 'امپرسیونیسم',
        modern_art: 'هنر مدرن',
        surrealism: 'سبک سوررئالیسم'
      },
      exploreMovement: (engTitle: string) => `آشنایی با سبک و آثار ${engTitle} ←`,
      movementAria: (title: string) => `توضیح کامل سبک ${title}`
    },
    artistsGallery: {
      title: 'هنرمندان',
      subtitle: (count: string) =>
        `آشنایی با زندگی‌نامه، سبک هنری و شاهکارهای ${count} هنرمند ماندگار تاریخ هنر`,
      filterAria: 'فیلتر سبک هنری هنرمندان',
      filters: {
        all: 'همه هنرمندان',
        miniature: 'نگارگری',
        renaissance: 'رنسانس و پیشارنسانس',
        baroque: 'باروک',
        romantic_real: 'رمانتیسیسم و رئالیسم',
        modern: 'امپرسیونیسم و مدرن',
        surrealism: 'سوررئالیسم'
      },
      surrealismAria: 'معرفی سبک سوررئالیسم',
      miniatureAria: 'معرفی سبک نگارگری ایرانی',
      worksCount: (count: string) => `${count} اثر برجسته ←`
    },
    artistDetail: {
      backToArtists: 'بازگشت به فهرست هنرمندان',
      counter: (idx: string, total: string) => `هنرمند ${idx} از ${total}`,
      styleBadge: (mov: string) => `سبک هنری: ${mov}`,
      prevAria: 'هنرمند قبلی',
      nextAria: 'هنرمند بعدی',
      bioHeading: 'زندگی‌نامه و سبک هنری',
      worksHeading: (name: string) => `آثار برجسته ${name}`,
      readFullStory: 'مطالعه داستان کامل اثر ←',
      readDetails: 'مطالعه داستان و جزئیات اثر ←',
      closePreviewAria: 'بستن پیش‌نمایش اثر'
    },
    stylesView: {
      pageTitle: 'سبک‌های هنری',
      pageSubtitle: (count: string) =>
        `آشنایی جامع با ${count} سبک و مکتب برجسته تاریخ هنر؛ شامل پیش‌زمینه فکری و اجتماعی، تاریخچه و دلیل پیدایش، راهنمای شناخت بصری و معرفی هنرمندان شاخص هر سبک.`,
      backToSingle: 'بازگشت به نمایش تکی سبک',
      showAllStyles: (count: string) => `نمایش یکجای همه ${count} سبک`,
      stylesTabAria: 'فهرست سبک‌های هنری',
      styleHeading: (name: string) => `سبک ${name}`,
      backgroundTitle: 'پیش‌زمینه سبک',
      historyTitle: 'تاریخچه و دلیل به وجود آمدن سبک',
      recognitionTitle: 'نحوه شناخت سبک',
      quickSignsTitle: 'نشانه‌های تشخیص سریع در یک نگاه:',
      prominentArtistsTitle: (name: string) => `هنرمندان برجسته سبک ${name}`,
      artistsCount: (count: string) => `${count} هنرمند شاخص`,
      keyWorksHeading: 'آثار شاخص:',
      viewFullProfile: 'مشاهده پروفایل کامل و آثار',
      prevStyle: (name: string) => `سبک قبلی: ${name}`,
      nextStyle: (name: string) => `سبک بعدی: ${name}`,
      pagination: (idx: string, total: string) => `${idx} از ${total}`,
      modalCloseAria: 'بستن پروفایل',
      modalStyleBadge: (name: string) => `سبک ${name}`,
      modalBioHeading: 'زندگی‌نامه',
      modalWorksHeading: 'آثار شاخص و بررسی آن‌ها',
      close: 'بستن'
    },
    quiz: {
      questionCounter: (idx: string, total: string) => `سوال ${idx} از ${total}`,
      imageAlt: 'تصویر سوال آزمون',
      prevQ: 'سوال قبل',
      nextQ: 'سوال بعد',
      submitFinal: 'ثبت نهایی',
      resultPassed: 'تبریک! آزمون با موفقیت سپری شد',
      resultEncourage: 'تلاش خوبی بود!',
      resultScore: (correct: string, total: string) => `پاسخ صحیح: ${correct} از ${total}`,
      unlockedNext: (next: string) => `مرحله ${next} برای شما باز شد!`,
      retry: 'تکرار آزمون',
      backHome: 'بازگشت به خانه'
    },
    guess: {
      modeCrop: 'بخش زوم‌شده نقاشی',
      modeEmoji: 'معمای ایموجی',
      modeStyles: 'سبک‌ها و هنرمندان',
      promptCrop: 'این بخش از نقاشی متعلق به کدام اثر است؟',
      promptEmoji: 'این ایموجی‌ها به کدام اثر هنری اشاره دارند؟',
      zoomAlt: 'بخش بزرگنمایی شده از اثر',
      hintPrefix: 'راهنما:',
      correctFeedback: (ans: string) => `آفرین! پاسخ درست «${ans}» است.`,
      wrongFeedback: (ans: string) => `پاسخ صحیح «${ans}» بود.`,
      artistStyleLine: (artist: string, style: string) => `${artist} · سبک ${style}`,
      prevQ: 'سوال قبل',
      nextQ: 'سوال بعد',
      scoreLine: (score: string, cur: string, tot: string) => `امتیاز: ${score} · (${cur}/${tot})`
    },
    jigsaw: {
      title: 'جورچین شاهکارها',
      hardBadge: 'چالش پیشرفته · دقت بالا',
      subtitle: (art: string, artist: string, rows: string, cols: string) =>
        `${art} · ${artist} (${rows}×${cols} قطعه)`,
      levelTabAria: 'سطح جورچین',
      levelBtn: (lvl: string) => `مرحله ${lvl}`,
      hintPreviewAlt: 'پیش‌نمایش راهنما',
      slotAria: (num: string, locked: boolean) =>
        `خانه جورچین ${num}${locked ? ' قفل شده' : ''}`,
      lockedSr: 'قفل شده',
      victoryTitle: (art: string) => `آفرین! تابلوی «${art}» تکمیل شد!`,
      nextLevelBtn: (next: string) => `رفتن به مرحله ${next} ←`,
      hintWithCount: (n: string) => `راهنما (${n})`,
      hint: 'راهنما',
      lockedCounter: (placed: string, total: string) => `${placed} / ${total} قفل شده`,
      restart: 'شروع دوباره',
      trayTitle: 'قطعات جورچین',
      trayEmpty: 'همه قطعات روی صفحه قرار گرفته‌اند!',
      pieceAria: (num: string) => `قطعه شماره ${num}`
    },
    coloring: {
      title: 'دست به قلم شو!',
      subtitle: (title: string, artist: string) =>
        `${title} · ${artist} (روی هر بخش کلیک کنید تا رنگ شود یا با قلم‌مو نقاشی کنید)`,
      templateTabAria: 'انتخاب طرح خطی نقاشی',
      toolFillAria: 'سطل رنگ و پرکردن بخش‌ها',
      toolEraserAria: 'پاک‌کن',
      toolSprayAria: 'اسپری رنگ',
      toolBrushAria: 'قلم‌مو',
      colorInputAria: 'انتخابگر رنگ دلخواه',
      activeSwatchAria: 'رنگ انتخاب‌شده',
      toolEyedropperAria: 'قطره‌چکان',
      undoAria: 'بازگشت',
      redoAria: 'پیشروی',
      pickColorAria: (hex: string) => `انتخاب رنگ ${hex}`,
      customColorBtn: 'رنگ دلخواه',
      clearCanvas: 'پاک کردن بوم',
      savePainting: 'ذخیره نقاشی'
    },
    music: {
      pageTitle: 'موزیک و ترانه‌ها',
      pageSubtitle:
        'پخش موسیقی در فضای آتلیه آرت‌زی و افزودن ترانه‌های دلخواه شما برای شنیدن حین گشت‌وگذار در سایت.',
      mainPlayerAria: 'پخش‌کننده اصلی موسیقی',
      stickyBarAria: 'پخش‌کننده ثابت موسیقی',
      openMusicAria: (title: string) => `باز کردن بخش موزیک برای ${title}`,
      musicSectionAria: 'بخش موزیک',
      closeBarAria: 'بستن نوار پخش',
      uploadedByAria: (name: string) => `آپلود شده توسط ${name}`,
      uploadedByAdmin: 'آپلود شده توسط ادمین',
      uploadedByLabel: 'آپلود شده توسط:',
      uploaderShort: (name: string) => `آپلودکننده: ${name}`,
      seekMainAria: 'نوار زمان پخش موسیقی',
      seekMiniAria: 'پیشرفت پخش ترانه',
      prevTrackAria: 'قطعه قبلی',
      nextTrackAria: 'قطعه بعدی',
      playAria: 'پخش',
      pauseAria: 'توقف پخش',
      trackListAria: 'فهرست ترانه‌ها',
      trackListHeading: 'فهرست ترانه‌ها',
      trackCount: (count: string) => `${count} قطعه`,
      playTrackAria: (t: string) => `پخش ${t}`,
      pauseTrackAria: (t: string) => `توقف ${t}`,
      deleteTrackAria: (t: string) => `حذف ${t}`,
      deleteConfirmPrompt: 'برای تأیید حذف از فهرست اشتراکی، رمز عبور ادمین را وارد کنید:',
      adminPasswordPlaceholder: 'رمز عبور ادمین',
      confirmDelete: 'تأیید حذف',
      cancel: 'انصراف',
      uploadHeading: 'افزودن ترانه جدید',
      titleLabel: 'عنوان ترانه *',
      titlePlaceholder: 'مثلاً: مهتاب در پاریس',
      artistLabel: 'نام خواننده یا هنرمند *',
      artistPlaceholder: 'مثلاً: کلود دبوسی',
      uploaderDisplayLabel: 'نام آپلودکننده روی ترانه:',
      uploaderOptionalLabel: 'نام آپلودکننده (اختیاری)',
      uploaderPlaceholder: 'مثلاً: ماهنی (پیش‌فرض: مهمان آرت‌زی)',
      audioFileLabel: 'فایل صوتی (MP3, WAV, OGG, M4A — تا ۵ دقیقه) *',
      chooseAudio: 'انتخاب فایل صوتی از دستگاه...',
      coverLabel: 'تصویر کاور (اختیاری)',
      changeCover: 'تغییر تصویر کاور',
      chooseCover: 'انتخاب تصویر کاور...',
      coverPreviewAlt: 'پیش‌نمایش کاور',
      saving: 'در حال ذخیره‌سازی...',
      submitTrack: 'افزودن ترانه به پخش‌کننده',
      successAdded: (title: string) =>
        `قطعه «${title}» با موفقیت اضافه شد و آماده پخش است.`
    },
    auth: {
      closeModalAria: 'بستن پنجره کاربری',
      roleAdmin: 'مدیر آرت‌زی',
      roleUser: 'کاربر هنر‌دوست',
      tabsAria: 'بخش‌های حساب کاربری',
      tabFavorites: 'علاقه‌مندی‌ها',
      tabArchive: 'آرشیو',
      tabQuizzes: 'آزمون‌ها',
      tabEdit: 'ویرایش پروفایل',
      tabAccounts: 'تغییر حساب',
      tabAdmin: 'مدیریت',
      favEmptyTitle: 'هنوز تابلویی را به علاقه‌مندی‌های خود اضافه نکرده‌اید',
      favEmptyDesc:
        'در هنگام گشت‌وگذار در آثار، با کلیک بر روی نشان قلب در کنار تابلوها، آن‌ها را در این لیست ذخیره کنید.',
      exploreArt: 'کاوش اثر ←',
      remove: 'حذف',
      removeFavAria: (t: string) => `حذف ${t} از علاقه‌مندی‌ها`,
      archiveEmptyTitle: 'هنوز تابلویی در آرشیو شما ذخیره نشده است',
      archiveEmptyDesc:
        'در صفحه کاوش هر تابلو با زدن دکمه «افزودن به آرشیو»، شاهکارهای مورد نظر خود را در این بخش سازماندهی کنید.',
      removeFromArchive: 'حذف از آرشیو',
      removeArchiveAria: (t: string) => `حذف ${t} از آرشیو`,
      quizEmptyTitle: 'هنوز آزمونی را به پایان نرسانده‌اید',
      quizEmptyDesc:
        'به بخش آزمون‌های هنری سر بزنید، اطلاعات خود را بیازمایید و نتایج آن در کارنامه پایدار شما ثبت خواهد شد.',
      quizDateLabel: (d: string) => `تاریخ ثبت: ${d}`,
      quizPassed: 'قبول شده',
      quizNeedsWork: 'نیاز به تلاش',
      quizScoreLine: (score: string, total: string) => `${score} از ${total}`,
      editAvatarLabel: 'انتخاب عکس پروفایل هنری یا بارگذاری تصویر شخصی:',
      uploadDevicePhoto: 'بارگذاری تصویر دلخواه از دستگاه',
      displayNameLabel: 'نام نمایشی:',
      bioLabel: 'درباره من / بیوگرافی هنری:',
      saveProfileChanges: 'ذخیره تغییرات پروفایل',
      profileUpdatedSuccess: 'اطلاعات کاربری با موفقیت به‌روزرسانی شد.',
      accountsSavedHeading: 'حساب‌های ذخیره‌شده بر روی این مرورگر:',
      activeBadge: 'فعال',
      switchToAccount: 'ورود به این حساب ←',
      signInAnother: '+ ورود با حسابی دیگر',
      createNewAccountBtn: '+ ایجاد حساب کاربری جدید',
      accountSwitchedSuccess: (name: string) => `حساب کاربری به «${name}» تغییر یافت.`,
      adminPanelTitle: 'پنل مدیریت و نظارت آرت‌زی',
      adminBadge: (name: string) => `ادمین: ${name}`,
      adminPanelDesc:
        'مشاهده کاربران ثبت‌نام‌شده و مدیریت ترانه‌های بارگذاری‌شده توسط کاربران. تمامی حساب‌های کاربری، اطلاعات ذخیره‌شده و ترانه‌های پیش‌فرض سایت محفوظ می‌مانند و حذف محتوا فقط با انتخاب دستی ادمین انجام می‌شود.',
      registeredUsersStat: 'کاربران ثبت‌نام‌شده',
      uploadedTracksStat: 'محتوای بارگذاری‌شده',
      registeredUsersList: (count: string) => `کاربران ثبت‌نام‌شده (${count}):`,
      noUsersRegistered: 'هنوز کاربری در این مرورگر ثبت‌نام نکرده است.',
      userStatsBadge: (favs: string, quizzes: string) => `${favs} پسند · ${quizzes} آزمون`,
      uploadedTracksList: (count: string) => `ترانه‌ها و محتوای بارگذاری‌شده (${count}):`,
      noUploadedTracks: 'هنوز محتوا یا ترانه‌ای توسط کاربران یا ادمین بارگذاری نشده است.',
      uploadedByAdminTrack: (name: string) => `آپلود شده توسط ادمین (${name})`,
      uploadedByUserTrack: (name: string) => `آپلودکننده: ${name}`,
      deleteContentAria: (t: string) => `حذف محتوای ${t}`,
      deleteBtn: 'حذف',
      signOut: 'خروج از حساب',
      close: 'بستن',
      signInTitle: 'ورود به حساب کاربری',
      signUpTitle: 'ساخت حساب کاربری جدید',
      signInSubtitle: 'برای مشاهده علاقه‌مندی‌ها، آرشیو و ذخیره کارنامه خود وارد شوید',
      signUpSubtitle: 'بدون نیاز به ایمیل: با نام کاربری و رمز عبور دلخواه به آرت‌زی بپیوندید',
      signInTab: 'ورود به حساب',
      signUpTab: 'ایجاد حساب جدید',
      fastSwitchHeading: 'یا ورود سریع با حساب‌های ذخیره‌شده:',
      identifierLabel: 'نام یا نام کاربری (یا ایمیل):',
      identifierPlaceholder: 'مثال: ali یا sara_art',
      passwordLabel: 'رمز عبور:',
      signingIn: 'در حال ورود...',
      signInSubmit: 'ورود به حساب کاربری',
      usernameReqLabel: 'نام کاربری (الزامی):',
      usernamePlaceholder: 'مثال: ali_honar',
      displayNameOptLabel: 'نام نمایشی (اختیاری):',
      displayNamePlaceholder: 'نام و نام خانوادگی یا لقب هنری',
      passwordMinLabel: 'رمز عبور (حداقل ۴ نویسه):',
      emailOptLabel: 'نشانی ایمیل (اختیاری):',
      emailOptPlaceholder: 'اختیاری - بدون نیاز به ایمیل',
      chooseAvatarLabel: 'انتخاب آواتار یا عکس پروفایل:',
      uploadPersonalPhoto: 'بارگذاری عکس شخصی',
      signingUp: 'در حال ثبت‌نام...',
      signUpSubmit: 'ایجاد حساب کاربری (بدون نیاز به ایمیل)'
    }
  },
  en: {
    siteName: 'ARTSY',
    arrowForward: '→',
    arrowBack: '←',
    header: {
      backHomeAria: 'Back to Home',
      accountAriaUser: (name: string) => `Account & profile for ${name}`,
      accountAriaGuest: 'Sign in or create an account',
      musicAria: 'Music & Tracks',
      menuAria: 'Main Menu',
      langSwitchAria: 'Switch language to Persian',
      langBadge: 'FA',
      logoAria: 'ARTSY Home',
      unmuteAria: 'Unmute audio',
      muteAria: 'Mute audio',
      searchPlaceholder: 'Find a masterpiece...',
      searchAria: 'Search masterpieces and artists',
      searchResultsAria: 'Search results',
      searchEmpty: (q: string) => `No artwork or artist found for "${q}".`,
      artistProfileLabel: 'Artist Profile',
      navAria: 'Navigation Menu',
      navHome: 'Home',
      navAccountUser: (name: string) => `Account (${name})`,
      navAccountGuest: 'Sign In / Create Account',
      navFavorites: 'Favorite Masterpieces',
      navArchive: 'My Artwork Archive',
      navHistory: 'Art History (Gallery)',
      navStyles: 'Art Movements & Styles',
      navArtists: 'Artists (Bios & Works)',
      navQuiz: 'Art Quizzes',
      navJigsaw: 'Jigsaw Puzzle',
      navGuess: 'Guess the Art!',
      navColoring: 'Pick Up the Brush! (Coloring)',
      navMusic: 'Music & Tracks',
      navAbout: 'About Us',
      navContact: 'Contact'
    },
    footer: {
      about: 'About Us',
      contact: 'Contact',
      home: 'Home',
      logoAria: 'ARTSY - Home',
      logoAlt: 'ARTSY Logo',
      pinterestAria: 'ARTSY Pinterest',
      telegramAria: 'ARTSY Telegram',
      instagramAria: 'ARTSY Instagram'
    },
    home: {
      heroSectionAria: 'Introduction & Featured Artworks',
      heroTagline: 'A place to uncover the stories behind masterpieces and experience the wonder of art.',
      prevFeaturedAria: 'Previous featured artwork',
      nextFeaturedAria: 'Next featured artwork',
      showArtAria: (t: string) => `Show ${t}`,
      inspectArtAria: (t: string) => `Explore details of ${t}`,
      exploreCta: 'Explore Artwork',
      selectFeaturedAria: 'Choose featured artwork',
      historyTitle: 'Art History',
      viewAll: 'View All',
      prevHistoryAria: 'Previous art history works',
      nextHistoryAria: 'Next art history works',
      quizzesTitle: 'Quizzes',
      quizStart: 'Start',
      quizLockedAria: (t: string) => `Level ${t} is locked`,
      gamesTitle: 'Games',
      gameColoring: 'Pick Up the Brush!',
      gameGuess: 'Guess the Art!',
      gameJigsaw: 'Jigsaw Puzzle',
      artistsTitle: 'Artists',
      viewAllArtists: (count: string) => `View All ${count} Artists`,
      stylesTitle: 'Art Styles',
      styleNotableCount: (count: string) => `${count} Featured Masters`,
      exploreStyleCta: 'Explore Style →',
      viewAllStyles: (count: string) => `View All ${count} Art Styles`
    },
    modals: {
      aboutCloseAria: 'Close About modal',
      aboutTitle: 'About ARTSY',
      aboutDesc:
        'ARTSY is a curated home for discovering the stories behind iconic artworks, learning enduring art movements, and experiencing painting through playful interactive challenges.',
      aboutCreator: 'Created by Parie Ninia',
      creatorNameAlt: 'Parie Ninia',
      aboutFeatures:
        'Featuring an interactive painting explorer, 5-level art history quizzes, masterpiece jigsaw puzzles, visual & emoji guessing rounds, and vector line-art coloring.',
      close: 'Close',
      contactCloseAria: 'Close Contact modal',
      contactTitle: 'Contact ARTSY',
      contactSubtitle: 'For suggestions, art reviews, and collaborations with the ARTSY team:',
      emailLabel: 'Email',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
      gotIt: 'Got it'
    },
    like: {
      removeAria: (t?: string) => `Remove ${t ? `"${t}"` : 'artwork'} from favorites`,
      addAria: (t?: string) => `Add ${t ? `"${t}"` : 'artwork'} to favorites`,
      liked: 'Favorited',
      like: 'Favorite'
    },
    detail: {
      prevArtAria: 'Previous artwork',
      nextArtAria: 'Next artwork',
      showFullPainting: 'Show Full Painting ✕',
      removeArchiveAria: (t: string) => `Remove ${t} from archive`,
      addArchiveAria: (t: string) => `Add ${t} to archive`,
      inArchive: 'In Your Archive',
      addToArchive: 'Save to Archive',
      downloadAria: (t: string) => `Download ${t}`,
      downloadLabel: 'Download Art',
      closerLookHeading: 'A Closer Look',
      viewProfileAria: (artist: string) => `View profile of ${artist}`,
      profileAndWorks: 'Profile & Works →'
    },
    history: {
      title: 'Art History & Painting Movements',
      subtitle: 'A curated collection of timeless masterpieces and the great artistic movements of world history.',
      filterAria: 'Filter art history movements',
      filters: {
        all: 'All Artworks',
        renaissance: 'Renaissance',
        baroque_classic: 'Baroque & Neoclassicism',
        impressionism: 'Impressionism',
        modern_art: 'Modern Art',
        surrealism: 'Surrealism'
      },
      exploreMovement: (engTitle: string) => `Explore ${engTitle} & Works →`,
      movementAria: (title: string) => `Full overview of ${title}`
    },
    artistsGallery: {
      title: 'Artists',
      subtitle: (count: string) =>
        `Explore the biographies, artistic styles, and masterpieces of ${count} enduring masters`,
      filterAria: 'Filter artists by art movement',
      filters: {
        all: 'All Artists',
        miniature: 'Persian Miniature',
        renaissance: 'Renaissance & Proto-Renaissance',
        baroque: 'Baroque',
        romantic_real: 'Romanticism & Realism',
        modern: 'Impressionism & Modern',
        surrealism: 'Surrealism'
      },
      surrealismAria: 'Introduction to Surrealism',
      miniatureAria: 'Introduction to Persian Miniature Painting',
      worksCount: (count: string) => `${count} Masterworks →`
    },
    artistDetail: {
      backToArtists: 'Back to Artists Directory',
      counter: (idx: string, total: string) => `Artist ${idx} of ${total}`,
      styleBadge: (mov: string) => `Art Style: ${mov}`,
      prevAria: 'Previous artist',
      nextAria: 'Next artist',
      bioHeading: 'Biography & Artistic Style',
      worksHeading: (name: string) => `Notable Works by ${name}`,
      readFullStory: 'Read Full Artwork Story →',
      readDetails: 'Read Story & Details →',
      closePreviewAria: 'Close artwork preview'
    },
    stylesView: {
      pageTitle: 'Art Movements & Styles',
      pageSubtitle: (count: string) =>
        `A comprehensive guide to ${count} major movements in art history—covering cultural background, historical origins, visual recognition cues, and key masters.`,
      backToSingle: 'Back to Single Style View',
      showAllStyles: (count: string) => `Show All ${count} Styles Together`,
      stylesTabAria: 'List of Art Movements',
      styleHeading: (name: string) => `${name}`,
      backgroundTitle: 'Background & Context',
      historyTitle: 'History & Origins',
      recognitionTitle: 'How to Recognize This Style',
      quickSignsTitle: 'Quick Recognition Checklist:',
      prominentArtistsTitle: (name: string) => `Prominent Artists of ${name}`,
      artistsCount: (count: string) => `${count} Featured Artists`,
      keyWorksHeading: 'Key Works:',
      viewFullProfile: 'View Full Profile & Works',
      prevStyle: (name: string) => `Previous: ${name}`,
      nextStyle: (name: string) => `Next: ${name}`,
      pagination: (idx: string, total: string) => `${idx} of ${total}`,
      modalCloseAria: 'Close artist profile',
      modalStyleBadge: (name: string) => `${name}`,
      modalBioHeading: 'Biography',
      modalWorksHeading: 'Notable Works & Analysis',
      close: 'Close'
    },
    quiz: {
      questionCounter: (idx: string, total: string) => `Question ${idx} of ${total}`,
      imageAlt: 'Quiz question artwork',
      prevQ: 'Previous',
      nextQ: 'Next',
      submitFinal: 'Submit Quiz',
      resultPassed: 'Congratulations! You Passed the Quiz',
      resultEncourage: 'Nice Try!',
      resultScore: (correct: string, total: string) => `Score: ${correct} of ${total}`,
      unlockedNext: (next: string) => `Level ${next} is now unlocked!`,
      retry: 'Retake Quiz',
      backHome: 'Back to Home'
    },
    guess: {
      modeCrop: 'Zoomed Crop',
      modeEmoji: 'Emoji Riddle',
      modeStyles: 'Styles & Artists',
      promptCrop: 'Which masterpiece does this zoomed detail belong to?',
      promptEmoji: 'Which artwork do these emojis represent?',
      zoomAlt: 'Zoomed detail from artwork',
      hintPrefix: 'Clue:',
      correctFeedback: (ans: string) => `Well done! The correct answer is "${ans}".`,
      wrongFeedback: (ans: string) => `The correct answer was "${ans}".`,
      artistStyleLine: (artist: string, style: string) => `${artist} · ${style}`,
      prevQ: 'Previous',
      nextQ: 'Next',
      scoreLine: (score: string, cur: string, tot: string) => `Score: ${score} · (${cur}/${tot})`
    },
    jigsaw: {
      title: 'Masterpiece Jigsaw',
      hardBadge: 'Expert Challenge · Precision Snap',
      subtitle: (art: string, artist: string, rows: string, cols: string) =>
        `${art} · ${artist} (${rows}×${cols} pieces)`,
      levelTabAria: 'Jigsaw Level',
      levelBtn: (lvl: string) => `Stage ${lvl}`,
      hintPreviewAlt: 'Hint preview',
      slotAria: (num: string, locked: boolean) =>
        `Puzzle slot ${num}${locked ? ' locked' : ''}`,
      lockedSr: 'Locked',
      victoryTitle: (art: string) => `Bravo! "${art}" is complete!`,
      nextLevelBtn: (next: string) => `Proceed to Stage ${next} →`,
      hintWithCount: (n: string) => `Hint (${n})`,
      hint: 'Hint',
      lockedCounter: (placed: string, total: string) => `${placed} / ${total} locked`,
      restart: 'Restart',
      trayTitle: 'Puzzle Pieces',
      trayEmpty: 'All pieces are on the board!',
      pieceAria: (num: string) => `Puzzle piece ${num}`
    },
    coloring: {
      title: 'Pick Up the Brush!',
      subtitle: (title: string, artist: string) =>
        `${title} · ${artist} (click any region to flood-fill or paint freely with the brush)`,
      templateTabAria: 'Choose coloring line-art template',
      toolFillAria: 'Paint bucket fill',
      toolEraserAria: 'Eraser',
      toolSprayAria: 'Spray can',
      toolBrushAria: 'Brush',
      colorInputAria: 'Custom color picker',
      activeSwatchAria: 'Selected color',
      toolEyedropperAria: 'Eyedropper',
      undoAria: 'Undo',
      redoAria: 'Redo',
      pickColorAria: (hex: string) => `Choose color ${hex}`,
      customColorBtn: 'Custom Color',
      clearCanvas: 'Clear Canvas',
      savePainting: 'Save Painting'
    },
    music: {
      pageTitle: 'Music & Tracks',
      pageSubtitle:
        'Listen to studio soundtracks across ARTSY or upload your favorite tracks while browsing the gallery.',
      mainPlayerAria: 'Main music player',
      stickyBarAria: 'Persistent music bar',
      openMusicAria: (title: string) => `Open music section for ${title}`,
      musicSectionAria: 'Music section',
      closeBarAria: 'Close music bar',
      uploadedByAria: (name: string) => `Uploaded by ${name}`,
      uploadedByAdmin: 'Uploaded by Admin',
      uploadedByLabel: 'Uploaded by:',
      uploaderShort: (name: string) => `Uploader: ${name}`,
      seekMainAria: 'Music playback seek bar',
      seekMiniAria: 'Track playback progress',
      prevTrackAria: 'Previous track',
      nextTrackAria: 'Next track',
      playAria: 'Play',
      pauseAria: 'Pause',
      trackListAria: 'Tracklist',
      trackListHeading: 'Tracklist',
      trackCount: (count: string) => `${count} tracks`,
      playTrackAria: (t: string) => `Play ${t}`,
      pauseTrackAria: (t: string) => `Pause ${t}`,
      deleteTrackAria: (t: string) => `Delete ${t}`,
      deleteConfirmPrompt: 'Enter the admin password to confirm deletion from the shared playlist:',
      adminPasswordPlaceholder: 'Admin password',
      confirmDelete: 'Confirm Delete',
      cancel: 'Cancel',
      uploadHeading: 'Add New Track',
      titleLabel: 'Track Title *',
      titlePlaceholder: 'e.g. Moonlight in Paris',
      artistLabel: 'Artist / Composer *',
      artistPlaceholder: 'e.g. Claude Debussy',
      uploaderDisplayLabel: 'Uploader credit shown on track:',
      uploaderOptionalLabel: 'Uploader Name (optional)',
      uploaderPlaceholder: 'e.g. Mahni (default: ARTSY Guest)',
      audioFileLabel: 'Audio File (MP3, WAV, OGG, M4A — up to 5 min) *',
      chooseAudio: 'Choose audio file from device...',
      coverLabel: 'Cover Image (optional)',
      changeCover: 'Change cover image',
      chooseCover: 'Choose cover image...',
      coverPreviewAlt: 'Cover preview',
      saving: 'Saving...',
      submitTrack: 'Add Track to Player',
      successAdded: (title: string) =>
        `Track "${title}" was added successfully and is ready to play.`
    },
    auth: {
      closeModalAria: 'Close account modal',
      roleAdmin: 'ARTSY Admin',
      roleUser: 'Art Lover',
      tabsAria: 'Account sections',
      tabFavorites: 'Favorites',
      tabArchive: 'Archive',
      tabQuizzes: 'Quizzes',
      tabEdit: 'Edit Profile',
      tabAccounts: 'Switch Account',
      tabAdmin: 'Admin',
      favEmptyTitle: 'You have not favorited any artworks yet',
      favEmptyDesc:
        'While exploring artworks, click the heart icon on any painting to save it to your favorites.',
      exploreArt: 'Explore →',
      remove: 'Remove',
      removeFavAria: (t: string) => `Remove ${t} from favorites`,
      archiveEmptyTitle: 'No artworks saved in your archive yet',
      archiveEmptyDesc:
        'Open any painting detail page and click "Save to Archive" to curate your personal collection.',
      removeFromArchive: 'Remove from Archive',
      removeArchiveAria: (t: string) => `Remove ${t} from archive`,
      quizEmptyTitle: 'No completed quizzes yet',
      quizEmptyDesc:
        'Visit the Art Quizzes section, test your knowledge, and your scores will be saved here.',
      quizDateLabel: (d: string) => `Recorded: ${d}`,
      quizPassed: 'Passed',
      quizNeedsWork: 'Keep Practicing',
      quizScoreLine: (score: string, total: string) => `${score} of ${total}`,
      editAvatarLabel: 'Choose an artistic avatar or upload a personal image:',
      uploadDevicePhoto: 'Upload image from device',
      displayNameLabel: 'Display Name:',
      bioLabel: 'About Me / Art Bio:',
      saveProfileChanges: 'Save Profile Changes',
      profileUpdatedSuccess: 'Profile updated successfully.',
      accountsSavedHeading: 'Saved accounts in this browser:',
      activeBadge: 'Active',
      switchToAccount: 'Switch to Account →',
      signInAnother: '+ Sign in with another account',
      createNewAccountBtn: '+ Create a new account',
      accountSwitchedSuccess: (name: string) => `Switched account to "${name}".`,
      adminPanelTitle: 'ARTSY Admin & Moderation Panel',
      adminBadge: (name: string) => `Admin: ${name}`,
      adminPanelDesc:
        'View registered users and manage user-uploaded tracks. All user accounts, saved collections, and built-in site tracks remain preserved unless manually removed by admin.',
      registeredUsersStat: 'Registered Users',
      uploadedTracksStat: 'Uploaded Tracks',
      registeredUsersList: (count: string) => `Registered Users (${count}):`,
      noUsersRegistered: 'No users have registered in this browser yet.',
      userStatsBadge: (favs: string, quizzes: string) => `${favs} likes · ${quizzes} quizzes`,
      uploadedTracksList: (count: string) => `Uploaded Tracks & Media (${count}):`,
      noUploadedTracks: 'No tracks have been uploaded by users or admin yet.',
      uploadedByAdminTrack: (name: string) => `Uploaded by Admin (${name})`,
      uploadedByUserTrack: (name: string) => `Uploader: ${name}`,
      deleteContentAria: (t: string) => `Delete track ${t}`,
      deleteBtn: 'Delete',
      signOut: 'Sign Out',
      close: 'Close',
      signInTitle: 'Sign In to Your Account',
      signUpTitle: 'Create a New Account',
      signInSubtitle: 'Sign in to access your favorites, archive, and quiz record',
      signUpSubtitle: 'No email required: join ARTSY with your chosen username & password',
      signInTab: 'Sign In',
      signUpTab: 'Create Account',
      fastSwitchHeading: 'Or quick sign-in with saved accounts:',
      identifierLabel: 'Name, Username (or Email):',
      identifierPlaceholder: 'e.g. ali or sara_art',
      passwordLabel: 'Password:',
      signingIn: 'Signing in...',
      signInSubmit: 'Sign In',
      usernameReqLabel: 'Username (required):',
      usernamePlaceholder: 'e.g. ali_honar',
      displayNameOptLabel: 'Display Name (optional):',
      displayNamePlaceholder: 'Your name or artistic pen name',
      passwordMinLabel: 'Password (min 4 characters):',
      emailOptLabel: 'Email Address (optional):',
      emailOptPlaceholder: 'Optional - no email required',
      chooseAvatarLabel: 'Choose an avatar or profile photo:',
      uploadPersonalPhoto: 'Upload personal photo',
      signingUp: 'Creating account...',
      signUpSubmit: 'Create Account (No Email Required)'
    }
  }
} as const;
