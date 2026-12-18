import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTISTS } from '../data/artists';
import { ARTWORKS } from '../data/artworks';
import { QUIZ_LEVELS } from '../data/quizzes';
import {
  evaluateQuiz,
  formatPersianTimer,
  generateJigsawEdges,
  getJigsawLevelConfig,
  isJigsawSolved,
  searchArtists,
  searchArtworks,
  toPersianDigits,
  unlockNextQuizLevel
} from './gameLogic';

test('searchArtworks matches Persian artwork titles, artists, and Arabic letter variants', () => {
  const byTitle = searchArtworks('شب پر ستاره', ARTWORKS);
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, 'starry_night');

  // Arabic ي / ك normalization
  const byVariant = searchArtworks('ون گوگ', ARTWORKS);
  assert.ok(byVariant.length >= 3);

  const empty = searchArtworks('   ', ARTWORKS);
  assert.equal(empty.length, 0);
});

test('generateJigsawEdges creates matching interlocking edges for adjacent pieces', () => {
  const rows = 4;
  const cols = 4;
  const edges = generateJigsawEdges(rows, cols);
  assert.equal(edges.length, 16);

  // Outer borders are flat (0)
  for (let c = 0; c < cols; c++) {
    assert.equal(edges[c].top, 0);
    assert.equal(edges[(rows - 1) * cols + c].bottom, 0);
  }
  for (let r = 0; r < rows; r++) {
    assert.equal(edges[r * cols].left, 0);
    assert.equal(edges[r * cols + (cols - 1)].right, 0);
  }

  // Adjacent interior edges cancel out to 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      if (c < cols - 1) {
        assert.equal(edges[idx].right + edges[idx + 1].left, 0);
        assert.notEqual(edges[idx].right, 0);
      }
      if (r < rows - 1) {
        assert.equal(edges[idx].bottom + edges[(r + 1) * cols + c].top, 0);
        assert.notEqual(edges[idx].bottom, 0);
      }
    }
  }
});

test('isJigsawSolved checks exact slot-to-piece matching', () => {
  assert.equal(isJigsawSolved({}, 9), false);
  assert.equal(
    isJigsawSolved({ 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }, 9),
    true
  );
  assert.equal(
    isJigsawSolved({ 0: 1, 1: 0, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }, 9),
    false
  );
});

test('jigsaw levels increase piece count progressively', () => {
  const l1 = getJigsawLevelConfig(1);
  const l3 = getJigsawLevelConfig(3);
  const l5 = getJigsawLevelConfig(5);
  assert.ok(l1.rows * l1.cols < l3.rows * l3.cols);
  assert.ok(l3.rows * l3.cols < l5.rows * l5.cols);
});

test('quiz evaluation and progressive level unlocking work accurately', () => {
  const lvl1 = QUIZ_LEVELS[0];
  const allCorrect: Record<number, number> = {};
  lvl1.questions.forEach((q, idx) => {
    allCorrect[idx] = q.correctIndex;
  });

  const passRes = evaluateQuiz(lvl1.questions, allCorrect, lvl1.passScore);
  assert.equal(passRes.passed, true);
  assert.equal(passRes.correctCount, lvl1.questions.length);

  assert.equal(unlockNextQuizLevel(1, 1, true), 2);
  assert.equal(unlockNextQuizLevel(1, 1, false), 1);
  assert.equal(unlockNextQuizLevel(4, 4, true), 4);
});

test('Persian digit and timer formatters format cleanly', () => {
  assert.equal(toPersianDigits(45), '۴۵');
  assert.equal(formatPersianTimer(45), '۰۰:۴۵');
  assert.equal(formatPersianTimer(125), '۰۲:۰۵');
});

test('all artworks link to a valid artist profile and all 13 requested artists exist with works', () => {
  const artistIds = new Set(ARTISTS.map((a) => a.id));
  for (const art of ARTWORKS) {
    assert.ok(artistIds.has(art.artistId), `Missing artist profile for ${art.id} (${art.artistId})`);
  }

  const requiredIds = [
    'rubens',
    'rembrandt',
    'delacroix',
    'giacometti',
    'giotto',
    'bernini',
    'botticelli',
    'masaccio',
    'kollwitz',
    'monet',
    'kahlo',
    'millet',
    'courbet'
  ];

  for (const id of requiredIds) {
    const artist = ARTISTS.find((a) => a.id === id);
    assert.ok(artist, `Expected artist ${id} to exist`);
    assert.ok(artist.biography.length >= 2, `Expected biography for ${id}`);
    assert.ok(artist.works.length >= 2, `Expected notable works for ${id}`);
  }
});

test('searchArtists matches Persian and English artist queries accurately', () => {
  const kahloRes = searchArtists('فریدا کالو', ARTISTS);
  assert.equal(kahloRes.length, 1);
  assert.equal(kahloRes[0].id, 'kahlo');

  const rembrandtRes = searchArtists('Rembrandt', ARTISTS);
  assert.equal(rembrandtRes.length, 1);
  assert.equal(rembrandtRes[0].id, 'rembrandt');
});

test('expanded featured and history artwork lists reference valid artworks', async () => {
  const { FEATURED_IDS, HISTORY_IDS, getArtworkCardPosition } = await import('../data/artworks');
  const { getNotableWorkCardPosition } = await import('../data/artists');
  const artworkIds = new Set(ARTWORKS.map((a) => a.id));
  assert.ok(FEATURED_IDS.length >= 8);
  assert.ok(HISTORY_IDS.length >= 9);
  for (const id of [...FEATURED_IDS, ...HISTORY_IDS]) {
    assert.ok(artworkIds.has(id), `Expected artwork ${id} to exist in ARTWORKS`);
  }
  assert.equal(getArtworkCardPosition('mona_lisa'), '50% 24%');
  assert.equal(getArtworkCardPosition('unknown_id'), '50% 50%');
  assert.equal(getNotableWorkCardPosition('br-apollo'), '54% 26%');
});

test('Surrealism movement, artists, and artworks are complete and cross-linked', async () => {
  const { SURREALISM_MOVEMENT } = await import('../data/movements');
  assert.ok(SURREALISM_MOVEMENT.title.includes('سوررئالیسم'));
  assert.ok(SURREALISM_MOVEMENT.history.length >= 2);
  assert.ok(SURREALISM_MOVEMENT.characteristics.length >= 3);

  const surrealistArtists = ['dali', 'magritte', 'ernst', 'miro', 'carrington'];
  for (const id of surrealistArtists) {
    const artist = ARTISTS.find((a) => a.id === id);
    assert.ok(artist, `Expected Surrealist artist ${id}`);
    assert.ok(artist.movement.includes('سوررئالیسم'));
    assert.ok(artist.biography.length >= 2);
    assert.ok(artist.works.length >= 2);
  }

  const surrealistArtworks = [
    'persistence_of_memory',
    'son_of_man',
    'treachery_of_images',
    'golconda',
    'elephant_celebes',
    'tilled_field',
    'inn_dawn_horse'
  ];
  for (const artId of surrealistArtworks) {
    const art = ARTWORKS.find((a) => a.id === artId);
    assert.ok(art, `Expected Surrealist artwork ${artId}`);
    assert.ok(art.movement.includes('سوررئالیسم'));
    assert.ok(art.paragraphs.length >= 2);
    assert.equal(art.crops.length, 3);
  }
});

test('Impressionist backgrounds configure 2-minute rotation and harmonized translucent frame tints', async () => {
  const {
    BACKGROUND_ROTATION_INTERVAL_MS,
    IMPRESSIONIST_BACKGROUNDS,
    getNextBackgroundIndex
  } = await import('../data/backgrounds');
  assert.equal(BACKGROUND_ROTATION_INTERVAL_MS, 2 * 60 * 1000);
  assert.ok(IMPRESSIONIST_BACKGROUNDS.length >= 4);
  for (const bg of IMPRESSIONIST_BACKGROUNDS) {
    assert.ok(bg.image.startsWith('/assets/backgrounds/'));
    assert.ok(bg.frameBg.startsWith('rgba('));
    assert.ok(bg.frameBorder.startsWith('rgba('));
  }
  assert.equal(getNextBackgroundIndex(0, IMPRESSIONIST_BACKGROUNDS.length), 1);
  assert.equal(
    getNextBackgroundIndex(IMPRESSIONIST_BACKGROUNDS.length - 1, IMPRESSIONIST_BACKGROUNDS.length),
    0
  );
});

test('Coloring templates include exclusively user-attached vector templates and remove all old defaults', async () => {
  const { COLORING_TEMPLATES } = await import('../data/coloringTemplates');
  const ids = COLORING_TEMPLATES.map((t) => t.id);
  
  // Confirms all old/default templates are removed
  assert.equal(ids.includes('great_wave'), false);
  assert.equal(ids.includes('sunflowers'), false);
  assert.equal(ids.includes('the_scream'), false);

  // Confirms exclusively user-attached vector templates are present
  assert.ok(ids.includes('pearl_earring'));
  assert.ok(ids.includes('starry_night'));
  assert.ok(ids.includes('the_kiss'));
  assert.ok(ids.includes('monalisa'));

  // First template is the newly attached Girl with Pearl Earring
  assert.equal(COLORING_TEMPLATES[0].id, 'pearl_earring');
  assert.ok(COLORING_TEMPLATES[0].image.includes('photo_2026-12-05_19-23-35_675ccfbd.jpg'));

  for (const t of COLORING_TEMPLATES) {
    assert.ok(t.image.startsWith('/assets/aistudio/photo_'));
    assert.ok(t.width > 0);
    assert.ok(t.height > 0);
  }
});

test('findNearestJigsawSlot accurately snaps points to correct grid slots within bounds and margin', async () => {
  const { findNearestJigsawSlot } = await import('./gameLogic');
  const boardRect = { left: 100, top: 100, width: 300, height: 300 }; // 3x3 grid, 100x100 per slot
  const rows = 3;
  const cols = 3;

  // Center of slot 0 (col 0, row 0)
  assert.equal(findNearestJigsawSlot({ x: 150, y: 150 }, boardRect, rows, cols), 0);
  // Center of slot 1 (col 1, row 0)
  assert.equal(findNearestJigsawSlot({ x: 250, y: 150 }, boardRect, rows, cols), 1);
  // Center of slot 4 (col 1, row 1)
  assert.equal(findNearestJigsawSlot({ x: 250, y: 250 }, boardRect, rows, cols), 4);
  // Center of slot 8 (col 2, row 2)
  assert.equal(findNearestJigsawSlot({ x: 350, y: 350 }, boardRect, rows, cols), 8);

  // Near edge inside snapMargin snaps cleanly to closest slot
  assert.equal(findNearestJigsawSlot({ x: 90, y: 90 }, boardRect, rows, cols, 30), 0);
  assert.equal(findNearestJigsawSlot({ x: 410, y: 410 }, boardRect, rows, cols, 30), 8);

  // Far outside snapMargin returns null
  assert.equal(findNearestJigsawSlot({ x: 20, y: 20 }, boardRect, rows, cols, 30), null);
});

test('Modern Art movement, featured artists, and artworks are complete and cross-linked', async () => {
  const { MODERN_ART_MOVEMENT } = await import('../data/movements');
  assert.ok(MODERN_ART_MOVEMENT.title.includes('هنر مدرن'));
  assert.ok(MODERN_ART_MOVEMENT.history.length >= 2);
  assert.equal(MODERN_ART_MOVEMENT.characteristics.length, 4);

  const artistIds = new Set(ARTISTS.map((a) => a.id));
  for (const id of MODERN_ART_MOVEMENT.featuredArtistIds) {
    assert.ok(artistIds.has(id), `Expected Modern Art featured artist ${id} to exist`);
  }

  const modernArtworks = [
    'composition_viii',
    'composition_mondrian',
    'the_dance_matisse',
    'portrait_of_picasso_gris',
    'senecio_klee',
    'mont_sainte_victoire'
  ];
  for (const artId of modernArtworks) {
    const art = ARTWORKS.find((a) => a.id === artId);
    assert.ok(art, `Expected Modern Art artwork ${artId}`);
    assert.ok(art.movement.includes('هنر مدرن'), `Expected ${artId} movement to include هنر مدرن`);
    assert.ok(art.image.startsWith('/assets/artworks/'));
    assert.ok(art.paragraphs.length >= 2);
    assert.equal(art.crops.length, 3);
  }
});

test('Stage 5 Jigsaw and Quiz configurations enforce tighter Grandmaster/Legendary difficulty', () => {
  const j5 = getJigsawLevelConfig(5);
  assert.equal(j5.rows, 6);
  assert.equal(j5.cols, 6);
  assert.equal(j5.snapMargin, 18);
  assert.equal(j5.maxHintPeeks, 2);
  assert.ok((j5.hintDurationMs ?? 0) <= 3500);

  assert.equal(QUIZ_LEVELS.length, 5);
  const q5 = QUIZ_LEVELS[4];
  assert.equal(q5.level, 5);
  assert.equal(q5.questions.length, 12);
  assert.equal(q5.timeLimitSeconds, 110);
  assert.equal(q5.passScore, 10);

  assert.equal(unlockNextQuizLevel(4, 4, true, QUIZ_LEVELS.length), 5);
  assert.equal(unlockNextQuizLevel(5, 5, true, QUIZ_LEVELS.length), 5);
});

test('searchArtworks and searchArtists work bilingually in both Persian and English', () => {
  const byEnTitle = searchArtworks('Starry Night', ARTWORKS);
  assert.ok(byEnTitle.some((a) => a.id === 'starry_night'));

  const byEnMiniArtist = searchArtists('Behzad', ARTISTS);
  assert.ok(byEnMiniArtist.some((a) => a.id === 'behzad'));
});

test('English localization covers all artworks, artists, art styles, movements, games, and music tracks', async () => {
  const { ART_STYLES } = await import('../data/artStyles');
  const { COLORING_TEMPLATES } = await import('../data/coloringTemplates');
  const {
    SURREALISM_MOVEMENT,
    MODERN_ART_MOVEMENT,
    IMPRESSIONISM_MOVEMENT,
    RENAISSANCE_MOVEMENT,
    BAROQUE_MOVEMENT,
    MINIATURE_MOVEMENT
  } = await import('../data/movements');
  const { JIGSAW_LEVELS } = await import('./gameLogic');
  const { DEFAULT_MUSIC_TRACKS } = await import('./musicStorage');
  const { localizeArtwork, ARTWORKS_EN } = await import('../i18n/data/artworksEn');
  const { localizeArtist } = await import('../i18n/data/artistsEn');
  const { localizeArtStyle, ART_STYLES_EN } = await import('../i18n/data/artStylesEn');
  const {
    localizeMovement,
    localizeColoringTemplate,
    localizeJigsawLevel,
    localizeQuizLevel,
    localizeMusicTrack
  } = await import('../i18n/data/gamesAndMovementsEn');

  for (const art of ARTWORKS) {
    assert.ok(ARTWORKS_EN[art.id], `Missing English translation for artwork ${art.id}`);
    const enArt = localizeArtwork(art, 'en');
    assert.equal(enArt.paragraphs.length, art.paragraphs.length);
    assert.equal(enArt.crops.length, 3);
    assert.notEqual(enArt.title, art.title);
  }

  const hasPersianScript = (txt: string) => /[\u0600-\u06FF]/.test(txt);

  for (const artist of ARTISTS) {
    const enArtist = localizeArtist(artist, 'en');
    assert.ok(enArtist.name.length > 0, `Empty English name for ${artist.id}`);
    assert.equal(enArtist.works.length, artist.works.length);
    assert.notEqual(enArtist.name, artist.name, `Artist ${artist.id} name was not localized`);
    assert.equal(
      hasPersianScript(enArtist.name),
      false,
      `Artist ${artist.id} localized name still contains Persian script: ${enArtist.name}`
    );
    assert.equal(
      hasPersianScript(enArtist.movement),
      false,
      `Artist ${artist.id} localized movement still contains Persian script: ${enArtist.movement}`
    );
    for (const w of enArtist.works) {
      assert.equal(
        hasPersianScript(w.title),
        false,
        `Artist ${artist.id} work "${w.title}" still contains Persian script`
      );
      assert.equal(
        hasPersianScript(w.description),
        false,
        `Artist ${artist.id} work "${w.title}" description still contains Persian script`
      );
    }
  }

  for (const style of ART_STYLES) {
    assert.ok(ART_STYLES_EN[style.id], `Missing English translation for art style ${style.id}`);
    const enStyle = localizeArtStyle(style, 'en');
    assert.equal(enStyle.artists.length, style.artists.length);
    assert.notEqual(enStyle.name, style.name);
  }

  for (const lvl of QUIZ_LEVELS) {
    const enLvl = localizeQuizLevel(lvl, 'en');
    assert.equal(enLvl.questions.length, lvl.questions.length);
    assert.notEqual(enLvl.title, lvl.title);
    for (const q of enLvl.questions) {
      assert.equal(q.options.length, 4);
      assert.ok(q.explanation.length > 0);
    }
  }

  for (const j of JIGSAW_LEVELS) {
    const enJ = localizeJigsawLevel(j, 'en');
    assert.notEqual(enJ.title, j.title);
  }

  for (const t of COLORING_TEMPLATES) {
    const enT = localizeColoringTemplate(t, 'en');
    assert.notEqual(enT.title, t.title);
  }

  const movements = [
    SURREALISM_MOVEMENT,
    MODERN_ART_MOVEMENT,
    IMPRESSIONISM_MOVEMENT,
    RENAISSANCE_MOVEMENT,
    BAROQUE_MOVEMENT,
    MINIATURE_MOVEMENT
  ];
  for (const m of movements) {
    const enM = localizeMovement(m, 'en');
    assert.notEqual(enM.title, m.title);
    assert.equal(enM.characteristics.length, m.characteristics.length);
  }

  for (const track of DEFAULT_MUSIC_TRACKS) {
    const enTrack = localizeMusicTrack(track, 'en');
    assert.equal(enTrack.uploaderName, 'ARTSY Site');
    assert.notEqual(enTrack.title, track.title);
  }
});


