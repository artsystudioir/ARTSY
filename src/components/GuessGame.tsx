import { useState } from 'react';
import { ARTISTS } from '../data/artists';
import { ART_STYLES } from '../data/artStyles';
import { useLanguage } from '../i18n/LanguageContext';
import { STYLE_GUESS_EN, VISUAL_GUESS_EN } from '../i18n/data/gamesAndMovementsEn';
import { UI_COPY, formatNumber } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assetUrl';
import { soundEngine } from '../utils/soundEngine';

interface GuessGameProps {
  onCelebrate: () => void;
}

interface GuessRound {
  id: string;
  image: string;
  crop: { posX: number; posY: number; scale: number };
  emojis: string;
  emojiHint: string;
  correct: string;
  options: [string, string, string, string];
  artistName?: string;
  styleName?: string;
}

interface StyleArtistRound {
  id: string;
  prompt: string;
  clueTitle: string;
  clueText: string;
  image: string;
  correct: string;
  options: [string, string, string, string];
  explanation: string;
}

const GUESS_ROUNDS: GuessRound[] = [
  {
    id: 'g-socrates',
    image: '/assets/artworks/death_of_socrates.jpg',
    crop: { posX: 49, posY: 45, scale: 5.5 },
    emojis: '🏛️ 🍷 📜 👴🏻',
    emojiHint: 'فیلسوف یونانی و جام شوکران',
    correct: 'مرگ سقراط',
    options: ['سوگند هوراتی ها', 'مرگ سقراط', 'ندیمه ها', 'شام آخر'],
    artistName: 'ژاک لویی داوید',
    styleName: 'نئوکلاسیسیسم'
  },
  {
    id: 'g-starry',
    image: '/assets/artworks/starry_night.jpg',
    crop: { posX: 84, posY: 20, scale: 2.9 },
    emojis: '🌌 🌙 🌲 🎨',
    emojiHint: 'آسمان چرخان بر فراز دهکده',
    correct: 'شب پر ستاره',
    options: ['سیب زمینی خورها', 'شب پر ستاره', 'موج عظیم کاناگاوا', 'جیغ'],
    artistName: 'وینسنت ون گوگ',
    styleName: 'پست‌امپرسیونیسم'
  },
  {
    id: 'g-pearl',
    image: '/assets/artworks/pearl_earring.jpg',
    crop: { posX: 54, posY: 58, scale: 3.1 },
    emojis: '🧕🏻 💎 ✨ 🇳🇱',
    emojiHint: 'مونالیزای شمال با گوشواره درخشان',
    correct: 'دختری با گوشواره مروارید',
    options: ['دختری با گوشواره مروارید', 'مونالیزا', 'زایش ونوس', 'ندیمه ها'],
    artistName: 'یوهانس ورمیر',
    styleName: 'باروک'
  },
  {
    id: 'g-wave',
    image: '/assets/artworks/great_wave.jpg',
    crop: { posX: 40, posY: 32, scale: 2.5 },
    emojis: '🌊 🗻 🛶 🇯🇵',
    emojiHint: 'موج خروشان روبه‌روی کوه مقدس',
    correct: 'موج عظیم کاناگاوا',
    options: ['زایش ونوس', 'موج عظیم کاناگاوا', 'بوسه', 'شب پر ستاره'],
    artistName: 'کاتسوشیکا هوکوسای',
    styleName: 'اوکی‌یوئه'
  },
  {
    id: 'g-sunflowers',
    image: '/assets/artworks/sunflowers.jpg',
    crop: { posX: 48, posY: 36, scale: 2.6 },
    emojis: '🌻 🏺 💛 🎨',
    emojiHint: 'گلدان زرد و طلایی در آرل',
    correct: 'گل‌های آفتابگردان',
    options: ['بوسه', 'گل‌های آفتابگردان', 'سیب زمینی خورها', 'مرگ سقراط'],
    artistName: 'وینسنت ون گوگ',
    styleName: 'پست‌امپرسیونیسم'
  },
  {
    id: 'g-scream',
    image: '/assets/artworks/the_scream.jpg',
    crop: { posX: 48, posY: 56, scale: 2.7 },
    emojis: '😱 🌉 🔥 🇳🇴',
    emojiHint: 'فریاد اضطراب زیر آسمان سرخ',
    correct: 'جیغ',
    options: ['جیغ', 'مونالیزا', 'سوگند هوراتی ها', 'بوسه'],
    artistName: 'ادوارد مونک',
    styleName: 'اکسپرسیونیسم'
  },
  {
    id: 'g-yusuf',
    image: '/assets/works/behzad_yusuf.jpg',
    crop: { posX: 48, posY: 42, scale: 2.5 },
    emojis: '🕌 📜 🚪 ✨',
    emojiHint: 'نگاره کاخ هفت‌در در بوستان سعدی (مکتب هرات)',
    correct: 'گریختن یوسف از زلیخا',
    options: ['دربار کیومرث', 'گریختن یوسف از زلیخا', 'ساختن مسجد خورنق', 'دو دلداده'],
    artistName: 'استاد کمال‌الدین بهزاد',
    styleName: 'نگارگری ایرانی'
  },
  {
    id: 'g-gayumars',
    image: '/assets/works/sultan_gayumars.jpg',
    crop: { posX: 50, posY: 38, scale: 2.4 },
    emojis: '👑 🐆 🏔️ 🌟',
    emojiHint: 'شاهنامه طهماسبی و کوهستان زرین',
    correct: 'دربار کیومرث',
    options: ['دربار کیومرث', 'معراج پیامبر', 'دو دلداده', 'جشن سده'],
    artistName: 'سلطان محمد تبریزی',
    styleName: 'نگارگری ایرانی'
  },
  {
    id: 'g-wanderer',
    image: '/assets/style_works/friedrich_wanderer.jpg',
    crop: { posX: 50, posY: 36, scale: 2.4 },
    emojis: '🧥 ⛰️ 🌫️ 🇩🇪',
    emojiHint: 'مسافر تنها پشت به بیننده بر فراز ابر و مه',
    correct: 'سرگردان بر فراز دریای مه',
    options: ['دریای یخ', 'سرگردان بر فراز دریای مه', 'باران، بخار و سرعت', 'آزادی هدایتگر مردم'],
    artistName: 'کاسپار داوید فریدریش',
    styleName: 'رمانتیسیسم'
  },
  {
    id: 'g-moulin',
    image: '/assets/style_works/renoir_moulin.jpg',
    crop: { posX: 46, posY: 46, scale: 2.4 },
    emojis: '💃 ☀️ 🌿 🇫🇷',
    emojiHint: 'رقص و لکه‌های نور آفتاب در باغ پاریسی',
    correct: 'رقص در مولن دو لا گالت',
    options: ['ناهار قایق‌رانان', 'کلاس رقص', 'رقص در مولن دو لا گالت', 'امپرسیون، طلوع آفتاب'],
    artistName: 'پیر آگوست رنوآر',
    styleName: 'امپرسیونیسم'
  },
  {
    id: 'g-guernica',
    image: '/assets/style_works/picasso_guernica.jpg',
    crop: { posX: 35, posY: 42, scale: 2.5 },
    emojis: '🐂 🐴 💡 🖤',
    emojiHint: 'بیانیه سیاه‌وسفید ضدجنگ با فرم‌های شکسته',
    correct: 'گرنیکا',
    options: ['دوشیزگان آوینیون', 'گرنیکا', 'ویولن و شمعدان', 'تداوم حافظه'],
    artistName: 'پابلو پیکاسو',
    styleName: 'کوبیسم'
  },
  {
    id: 'g-whaam',
    image: '/assets/style_works/lichtenstein_whaam.jpg',
    crop: { posX: 68, posY: 45, scale: 2.3 },
    emojis: '✈️ 💥 💬 🔴',
    emojiHint: 'انفجار کمیک‌بوکی با حروف صوتی و نقاط بن‌دی',
    correct: 'وام! (Whaam!)',
    options: ['دختر غرق‌شده', 'دولوحی مریلین', 'وام! (Whaam!)', 'یک چلپ‌چلوپ بزرگ‌تر'],
    artistName: 'روی لیختن‌اشتاین',
    styleName: 'پاپ‌آرت'
  }
];

function buildStyleArtistRounds(): StyleArtistRound[] {
  const byStyle = (id: string) => ART_STYLES.find((s) => s.id === id);
  const byArtist = (id: string) => ARTISTS.find((a) => a.id === id);

  return [
    {
      id: 'sk-renaissance',
      prompt: 'این نشانه‌های بصری متعلق به کدام سبک هنری است؟',
      clueTitle: `ویژگی‌های شناخت (${byStyle('renaissance')?.era ?? 'سده ۱۴ تا ۱۶'})`,
      clueText:
        byStyle('renaissance')?.recognitionGuide.pillars
          .slice(0, 2)
          .map((p) => `${p.title}: ${p.detail}`)
          .join(' · ') ?? '',
      image: '/assets/artworks/birth_of_venus.jpg',
      correct: 'رنسانس',
      options: ['رنسانس', 'باروک', 'فوتوریسم', 'اکسپرسیونیسم'],
      explanation:
        'در سبک رنسانس پرسپکتیو خطی، ترکیب‌بندی هرمی آرام و سایه‌روشن نرم (اسفوماتو) جایگزین فضای تخت قرون وسطی شدند.'
    },
    {
      id: 'sk-behzad',
      prompt: 'کدام استاد نگارگری ملقب به «رافائل شرق» و پیشگام مکتب هرات بود؟',
      clueTitle: `${byArtist('behzad')?.movement ?? 'نگارگری ایرانی'} · ${byArtist('behzad')?.lifespan ?? ''}`,
      clueText: byArtist('behzad')?.summary ?? '',
      image: '/assets/artists/behzad.jpg',
      correct: 'استاد کمال‌الدین بهزاد',
      options: ['رضا عباسی', 'استاد کمال‌الدین بهزاد', 'معین مصور', 'سلطان محمد تبریزی'],
      explanation:
        'کمال‌الدین بهزاد در مکتب هرات معماری دقیق، حالات زنده چهره‌ها و زندگی مردم عادی را با ظرافتی بی‌نظیر وارد نگاره‌ها کرد.'
    },
    {
      id: 'sk-baroque',
      prompt: 'کدام سبک برای اثرگذاری عاطفی مستقیم از تضاد تند نور و تاریکی (کیاروسکورو) و ترکیب‌بندی مورب بهره می‌برد؟',
      clueTitle: `تاریخچه و دلیل پیدایش (${byStyle('baroque')?.era ?? 'سده ۱۷'})`,
      clueText:
        byStyle('baroque')?.recognitionGuide.pillars[0]?.detail ??
        'پرتویی از نور روشن بر نقطه کانونی می‌تابد و بقیه فضا در سایه عمیق فرو می‌رود.',
      image: '/assets/works/rembrandt_night_watch.jpg',
      correct: 'باروک',
      options: ['امپرسیونیسم', 'مینیمالیسم', 'باروک', 'کوبیسم'],
      explanation:
        'باروک در سده هفدهم با پیشگامی کاراواجو، برنینی، روبنس، ولاسکس، ورمیر و رامبرانت آرامش کلاسیک رنسانس را به درام و نورپردازی متمرکز تبدیل کرد.'
    },
    {
      id: 'sk-impressionism',
      prompt: 'این پیش‌زمینه تاریخی سرآغاز پیدایش کدام سبک هنری بود؟',
      clueTitle: `پیش‌زمینه سبک (${byStyle('impressionism')?.era ?? '۱۸۶۰–۱۸۸۰'})`,
      clueText:
        'اختراع عکاسی و تولید تیوب‌های رنگ فلزی آماده باعث شد نقاشان سه‌پایه خود را به باغ‌ها و کنار رود سن ببرند و سایه‌ها را به جای سیاه، با آبی و بنفش نقاشی کنند.',
      image: '/assets/artworks/impression_sunrise.jpg',
      correct: 'امپرسیونیسم',
      options: ['رئالیسم', 'امپرسیونیسم', 'دادائیسم', 'رمانتیسیسم'],
      explanation:
        'امپرسیونیسم با چهره‌هایی چون کلود مونه، پیر آگوست رنوآر و ادگار دگا برای ثبت لحظه گذرای نور خورشید در فضای باز شکل گرفت.'
    },
    {
      id: 'sk-turner',
      prompt: 'کدام نقاش بریتانیایی رمانتیک ملقب به «نقاش نور» خالق تابلوهای «جنگاور قدیمی تمیرر» و «باران، بخار و سرعت» است؟',
      clueTitle: `${byArtist('turner')?.movement ?? 'رمانتیسیسم'} · ${byArtist('turner')?.origin ?? ''}`,
      clueText: byArtist('turner')?.summary ?? '',
      image: '/assets/style_artists/turner.jpg',
      correct: 'جوزف مالورد ویلیام ترنر',
      options: [
        'کاسپار داوید فریدریش',
        'اوژن دلاکروا',
        'جوزف مالورد ویلیام ترنر',
        'دیوید هاکنی'
      ],
      explanation:
        'ویلیام ترنر فرم‌های عینی را در گرداب نور، مه و امواج دریا ذوب کرد و پلی میان رمانتیسیسم و امپرسیونیسم ساخت.'
    },
    {
      id: 'sk-seurat',
      prompt: 'کدام هنرمند پست‌امپرسیونیست تکنیک علمی «نقطه‌چینی» (پوئنتیلیسم) را در تابلوی «جزیره لا گراند ژات» ابداع کرد؟',
      clueTitle: `${byArtist('seurat')?.movement ?? 'پست‌امپرسیونیسم'} · ${byArtist('seurat')?.lifespan ?? ''}`,
      clueText: byArtist('seurat')?.summary ?? '',
      image: '/assets/style_works/seurat_grande_jatte.jpg',
      correct: 'ژرژ سورا',
      options: ['پل گوگن', 'ژرژ سورا', 'پل سزان', 'پیر آگوست رنوآر'],
      explanation:
        'ژرژ سورا هزاران نقطه ریز از رنگ‌های خالص را کنار هم نشاند تا چشم بیننده خود آن‌ها را در فضا ترکیب کند.'
    },
    {
      id: 'sk-cubism',
      prompt: 'کدام سبک هنری با شکستن اشیاء به وجوه هندسی، تمام‌رخ و نیمرخ را هم‌زمان در یک چهره نشان می‌دهد؟',
      clueTitle: `نحوه شناخت (${byStyle('cubism')?.region ?? 'پاریس'})`,
      clueText:
        byStyle('cubism')?.recognitionGuide.pillars[0]?.detail ??
        'چهره هم از نیمرخ و هم از تمام‌رخ، یا ساز موسیقی از چند زاویه هم‌زمان دیده می‌شوند.',
      image: '/assets/style_works/braque_violin.jpg',
      correct: 'کوبیسم',
      options: ['کوبیسم', 'سوررئالیسم', 'اکسپرسیونیسم انتزاعی', 'نگارگری ایرانی'],
      explanation:
        'کوبیسم در ۱۹۰۷ توسط پابلو پیکاسو و ژرژ براک (و سپس خوان گریس) بنیان گذاشته شد تا صفحه دوبعدی بوم چند زاویه دید هم‌زمان را نمایش دهد.'
    },
    {
      id: 'sk-futurism',
      prompt: 'ستایش سرعت، ماشین، چراغ برق و استفاده از «خطوط نیرو» و تکرار عضو در حال حرکت ویژگی کدام مکتب ایتالیایی است؟',
      clueTitle: `شعار و مانیفست (${byStyle('futurism')?.era ?? '۱۹۰۹ به بعد'})`,
      clueText:
        'دست‌ها، پاها یا چرخ‌ها به‌صورت زنجیره‌ای از سایه‌های پی‌درپی برای انتقال صدای شهر و سرعت کشیده می‌شوند؛ مانند تندیس بوچونی و سگ قلاده‌دار بالا.',
      image: '/assets/style_works/balla_dog.jpg',
      correct: 'فوتوریسم',
      options: ['دادائیسم', 'فوتوریسم', 'رئالیسم', 'مینیمالیسم'],
      explanation:
        'فوتوریسم در ۱۹۰۹ در ایتالیا با پیشگامی بوچونی، بالا و سورینی برای ستایش سرعت و دنیای مدرن پدید آمد.'
    },
    {
      id: 'sk-duchamp',
      prompt: 'کدام هنرمند دادا با اثر «فواره» (۱۹۱۷) و ابداع «ردی‌مید» ثابت کرد هنر پیش از لذت چشم، یک کنش فکری است؟',
      clueTitle: `${byArtist('duchamp')?.movement ?? 'دادائیسم'} · ${byArtist('duchamp')?.lifespan ?? ''}`,
      clueText: byArtist('duchamp')?.summary ?? '',
      image: '/assets/style_artists/duchamp.jpg',
      correct: 'مارسل دوشان',
      options: ['هانا هوخ', 'ماکس ارنست', 'مارسل دوشان', 'رنه مگریت'],
      explanation:
        'مارسل دوشان با انتخاب اشیاء آماده صنعتی و کشیدن سبیل روی کارت‌پستال مونالیزا، پدر هنر مفهومی معاصر شد.'
    },
    {
      id: 'sk-miniature-cues',
      prompt: 'ژرفانمایی طبقه‌ای (دید از بالا)، نبود سایه‌های تیره و بیرون زدن درخت یا پرچم از جدول زرین نشانه کدام هنر است؟',
      clueTitle: `نحوه شناخت (${byStyle('miniature')?.region ?? 'هرات، تبریز و اصفهان'})`,
      clueText:
        byStyle('miniature')?.recognitionGuide.intro ??
        'فضای بی‌سایه، رنگ‌های معدنی لاجورد و شنگرف و هم‌نشینی تصویر با خوشنویسی نستعلیق.',
      image: '/assets/works/reza_lovers.jpg',
      correct: 'نگارگری ایرانی',
      options: ['نئوکلاسیسیسم', 'پاپ‌آرت', 'نگارگری ایرانی', 'مینیمالیسم'],
      explanation:
        'نگارگری ایرانی با استادانی چون کمال‌الدین بهزاد، سلطان محمد، آقا میرک، میر سید علی، رضا عباسی و معین مصور جهان مثالی و شاعرانه را در رنگ‌های معدنی ثبت کرده است.'
    },
    {
      id: 'sk-pollock',
      prompt: 'تکنیک «چکه‌نگاری» (Drip Painting) روی بوم پهن‌شده بر زمین کارگاه امضای کدام استاد اکسپرسیونیسم انتزاعی است؟',
      clueTitle: `${byArtist('pollock')?.movement ?? 'اکسپرسیونیسم انتزاعی'} · نیویورک`,
      clueText: byArtist('pollock')?.summary ?? '',
      image: '/assets/style_works/pollock_autumn.jpg',
      correct: 'جکسون پولاک',
      options: ['مارک روتکو', 'جکسون پولاک', 'ویلم دکونینگ', 'فرانک استلا'],
      explanation:
        'جکسون پولاک با چکاندن و پاشش ریتمیک رنگ روی سراسر بوم، نقاشی کنشی مکتب نیویورک را بنیان گذاشت.'
    },
    {
      id: 'sk-minimalism',
      prompt: 'شعار «آنچه می‌بینی همان چیزی است که می‌بینی» و ساخت جعبه‌های مدولار صنعتی یا لوله‌های نئون معرف کدام سبک است؟',
      clueTitle: `فلسفه سبک (${byStyle('minimalism')?.era ?? 'دهه ۱۹۶۰ تا امروز'})`,
      clueText:
        'دونالد جاد، اگنس مارتین، فرانک استلا و دن فلاوین با حذف داستان و رد دست هنرمند، نسبت هندسی و تعامل اثر با نور فضا را محور کار قرار دادند.',
      image: '/assets/style_works/flavin_tatlin.jpg',
      correct: 'مینیمالیسم',
      options: ['رمانتیسیسم', 'مینیمالیسم', 'پست‌امپرسیونیسم', 'باروک'],
      explanation:
        'مینیمالیسم در دهه ۱۹۶۰ در واکنش به احساس‌گرایی پرهیجان و شعارزدگی پاپ‌آرت، فرم را به سادگی مطلق و مصالح خالص تقلیل داد.'
    }
  ];
}

const STYLE_ARTIST_ROUNDS: StyleArtistRound[] = buildStyleArtistRounds();

export function GuessGame({ onCelebrate }: GuessGameProps) {
  const { lang, isRtl } = useLanguage();
  const copy = UI_COPY[lang].guess;

  const [mode, setMode] = useState<'crop' | 'emoji' | 'styles'>('crop');
  const [roundIdx, setRoundIdx] = useState(0);
  const [styleRoundIdx, setStyleRoundIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredRounds, setAnsweredRounds] = useState<Record<string, boolean>>({});

  const baseVisualRound = GUESS_ROUNDS[roundIdx];
  const baseStyleRound = STYLE_ARTIST_ROUNDS[styleRoundIdx];

  const visualEn = lang === 'en' ? VISUAL_GUESS_EN[baseVisualRound.id] : undefined;
  const styleEn = lang === 'en' ? STYLE_GUESS_EN[baseStyleRound.id] : undefined;

  const visualRound: GuessRound = visualEn
    ? { ...baseVisualRound, ...visualEn }
    : baseVisualRound;
  const styleRound: StyleArtistRound = styleEn
    ? { ...baseStyleRound, ...styleEn }
    : baseStyleRound;

  const activeRoundId = mode === 'styles' ? baseStyleRound.id : baseVisualRound.id;
  const baseCorrectIdx =
    mode === 'styles'
      ? baseStyleRound.options.indexOf(baseStyleRound.correct)
      : baseVisualRound.options.indexOf(baseVisualRound.correct);
  const activeOptions = mode === 'styles' ? styleRound.options : visualRound.options;
  const activeCorrect =
    baseCorrectIdx >= 0
      ? activeOptions[baseCorrectIdx]
      : mode === 'styles'
        ? styleRound.correct
        : visualRound.correct;

  const totalInMode =
    mode === 'styles' ? STYLE_ARTIST_ROUNDS.length : GUESS_ROUNDS.length;
  const currentNumInMode = mode === 'styles' ? styleRoundIdx + 1 : roundIdx + 1;

  const handleSelectOption = (idx: number) => {
    setSelectedOptIdx(idx);
    const isCorrect = idx === baseCorrectIdx;

    if (isCorrect) {
      if (!answeredRounds[activeRoundId]) {
        setScore((s) => s + 10);
        setAnsweredRounds((prev) => ({ ...prev, [activeRoundId]: true }));
      }
      soundEngine.playCelebration();
      onCelebrate();
    } else {
      soundEngine.playWrong();
    }
  };

  const handleSwitchMode = (nextMode: 'crop' | 'emoji' | 'styles') => {
    soundEngine.playTap();
    setSelectedOptIdx(null);
    setMode(nextMode);
  };

  const goRound = (delta: number) => {
    soundEngine.playTap();
    setSelectedOptIdx(null);
    if (mode === 'styles') {
      setStyleRoundIdx(
        (i) => (i + delta + STYLE_ARTIST_ROUNDS.length) % STYLE_ARTIST_ROUNDS.length
      );
    } else {
      setRoundIdx((i) => (i + delta + GUESS_ROUNDS.length) % GUESS_ROUNDS.length);
    }
  };

  const isSelectedCorrect = selectedOptIdx !== null && selectedOptIdx === baseCorrectIdx;

  return (
    <div className="max-w-[740px] mx-auto px-4 pt-3 pb-10">
      {/* Prompt & Mode Selector */}
      <div className="text-center mb-4">
        <div className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1 rounded-full bg-[#DFD9B5] border border-[#A89B7C] mb-4">
          <button
            type="button"
            onClick={() => handleSwitchMode('crop')}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
              mode === 'crop'
                ? 'bg-[#444D36] text-[#F5E9C7]'
                : 'text-[#5E5242] hover:text-[#3E352B]'
            }`}
          >
            {copy.modeCrop}
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('emoji')}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
              mode === 'emoji'
                ? 'bg-[#444D36] text-[#F5E9C7]'
                : 'text-[#5E5242] hover:text-[#3E352B]'
            }`}
          >
            {copy.modeEmoji}
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('styles')}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
              mode === 'styles'
                ? 'bg-[#444D36] text-[#F5E9C7]'
                : 'text-[#5E5242] hover:text-[#3E352B]'
            }`}
          >
            {copy.modeStyles}
          </button>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-[#4E4436]">
          {mode === 'crop'
            ? copy.promptCrop
            : mode === 'emoji'
              ? copy.promptEmoji
              : styleRound.prompt}
        </h1>
      </div>

      {/* Clue Box matching page_guess_014539ac.jpg */}
      <div className="max-w-[500px] mx-auto mb-7 rounded-[14px] border-2 border-[#C7BA97] bg-[#EFE4C4] p-2.5 shadow-sm">
        {mode === 'crop' ? (
          <div className="w-full h-[230px] sm:h-[260px] rounded-[10px] overflow-hidden bg-[#2E261C]">
            <img
              src={resolveAssetUrl(visualRound.image)}
              alt={copy.zoomAlt}
              style={{
                transform: `scale(${visualRound.crop.scale})`,
                transformOrigin: `${visualRound.crop.posX}% ${visualRound.crop.posY}%`
              }}
              className="w-full h-full object-cover"
            />
          </div>
        ) : mode === 'emoji' ? (
          <div
            data-testid="guess-emoji-clue"
            className="w-full h-[230px] sm:h-[260px] rounded-[10px] bg-[#E5DAB9] flex flex-col items-center justify-center gap-3 px-4"
          >
            <div className="text-5xl sm:text-6xl tracking-widest select-none" dir="ltr">
              {visualRound.emojis}
            </div>
            <p className="text-xs font-bold text-[#6C5F4E]">
              {copy.hintPrefix} {visualRound.emojiHint}
            </p>
          </div>
        ) : (
          <div
            data-testid="guess-style-clue"
            className="w-full min-h-[230px] sm:min-h-[250px] rounded-[10px] bg-[#E5DAB9] p-4 flex flex-col sm:flex-row items-center gap-4 text-start"
          >
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[12px] overflow-hidden border border-[#C3B693] bg-[#DFD9B5] shrink-0 shadow-xs">
              <img
                src={resolveAssetUrl(styleRound.image)}
                alt={styleRound.clueTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-2">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#DFD9B5] border border-[#C3B693] text-[11px] font-extrabold text-[#444D36]">
                {styleRound.clueTitle}
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#3E352B] leading-[1.85]">
                {styleRound.clueText}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 4 Pill Radio Option Buttons matching page_guess_014539ac.jpg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[660px] mx-auto mb-6">
        {activeOptions.map((opt, idx) => {
          const isSelected = selectedOptIdx === idx;
          const isCorrect = selectedOptIdx !== null && idx === baseCorrectIdx;
          const isWrong = isSelected && idx !== baseCorrectIdx;

          let btnStyle =
            'bg-[#F3E7C7] border-[#9D9676] text-[#4D4438] hover:bg-[#EAE0BE]';
          if (isCorrect) {
            btnStyle = 'bg-[#C8DFC0] border-[#4B7F42] text-[#1F4219]';
          } else if (isWrong) {
            btnStyle = 'bg-[#ECC4BC] border-[#B24B3C] text-[#6B1F16]';
          } else if (isSelected) {
            btnStyle = 'bg-[#D6CCB0] border-[#8D8065] text-[#3E352B]';
          }

          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => handleSelectOption(idx)}
              className={`h-12 px-5 rounded-full border flex items-center justify-between text-base font-bold transition-all ${btnStyle}`}
            >
              <span className="flex-1 text-center truncate px-1">{opt}</span>
              <span
                className={`w-4 h-4 rounded-full border shrink-0 ${
                  isSelected
                    ? 'border-[#736955] bg-[#8E8268]'
                    : 'border-[#9D9676] bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Feedback & Score Row */}
      <div className="text-center mb-5 min-h-[24px] px-2">
        {selectedOptIdx !== null && (
          <div className="space-y-1">
            <p
              data-testid="guess-feedback"
              className={`text-sm font-extrabold ${
                isSelectedCorrect ? 'text-[#2D5E24]' : 'text-[#9B2C1F]'
              }`}
            >
              {isSelectedCorrect
                ? copy.correctFeedback(activeCorrect)
                : copy.wrongFeedback(activeCorrect)}
            </p>
            {mode === 'styles' ? (
              <p className="text-xs font-semibold text-[#5E5242] max-w-xl mx-auto">
                {styleRound.explanation}
              </p>
            ) : (
              visualRound.artistName &&
              visualRound.styleName && (
                <p className="text-xs font-semibold text-[#5E5242]">
                  {copy.artistStyleLine(visualRound.artistName, visualRound.styleName)}
                </p>
              )
            )}
          </div>
        )}
      </div>

      {/* Bottom Prev / Score / Next matching page_guess_014539ac.jpg */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => goRound(-1)}
          className="px-7 py-2.5 rounded-full bg-[#D9CEB2] border border-[#A89B7C] text-sm font-extrabold text-[#4D4438] hover:bg-[#CEC0A0] flex items-center gap-2"
        >
          {!isRtl && <span aria-hidden="true">←</span>}
          <span>{copy.prevQ}</span>
          {isRtl && <span aria-hidden="true">→</span>}
        </button>

        <span
          data-testid="guess-score"
          className="text-sm font-extrabold text-[#5E5242] tabular-nums"
        >
          {copy.scoreLine(
            formatNumber(score, lang),
            formatNumber(currentNumInMode, lang),
            formatNumber(totalInMode, lang)
          )}
        </span>

        <button
          type="button"
          onClick={() => goRound(1)}
          className="px-7 py-2.5 rounded-full bg-[#D9CEB2] border border-[#A89B7C] text-sm font-extrabold text-[#4D4438] hover:bg-[#CEC0A0] flex items-center gap-2"
        >
          {isRtl && <span aria-hidden="true">←</span>}
          <span>{copy.nextQ}</span>
          {!isRtl && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </div>
  );
}
