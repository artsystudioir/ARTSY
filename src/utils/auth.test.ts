import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCurrentUser,
  getStoredUsers,
  hashPassword,
  isAdmin,
  isValidEmail,
  isValidUsername,
  logoutUser,
  registerUser,
  loginUser,
  switchUser,
  sanitizeInput,
  toggleFavoriteArtwork,
  toggleArchiveArtwork,
  recordCompletedQuiz,
  getArtworkLikeCount,
  type UserProfile
} from './auth';

test('sanitizeInput strips HTML tags, script injection, and truncates text', () => {
  const dirty = '<script>alert("xss")</script><b>سلام</b> هنر!';
  const clean = sanitizeInput(dirty);
  assert.equal(clean, 'alert("xss")سلام هنر!');

  const truncated = sanitizeInput('abcdefghijk', 5);
  assert.equal(truncated, 'abcde');
});

test('email and username validation enforce strict formatting', () => {
  assert.equal(isValidEmail('user@artsy.ir'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail(''), false);

  assert.equal(isValidUsername('ali_reza'), true);
  assert.equal(isValidUsername('هنرمند_جوان'), true);
  assert.equal(isValidUsername('ab'), false); // too short
  assert.equal(isValidUsername('---'), false); // purely special
});

test('hashPassword produces consistent SHA-256 hex string', async () => {
  const h1 = await hashPassword('secret123');
  const h2 = await hashPassword('secret123');
  const h3 = await hashPassword('different');

  assert.equal(typeof h1, 'string');
  assert.equal(h1.length, 64);
  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
});

test('isAdmin strictly separates regular users from admin', () => {
  assert.equal(isAdmin(null), false);
  assert.equal(
    isAdmin({
      id: 'u1',
      email: 'user@artsy.ir',
      username: 'user1',
      displayName: 'User 1',
      role: 'user',
      avatar: '',
      bio: '',
      createdAt: '',
      favorites: [],
      archive: [],
      completedQuizzes: []
    }),
    false
  );
  assert.equal(
    isAdmin({
      id: 'a1',
      email: 'admin@artsy.ir',
      username: 'admin',
      displayName: 'مدیر آرت‌زی',
      role: 'admin',
      avatar: '',
      bio: '',
      createdAt: '',
      favorites: [],
      archive: [],
      completedQuizzes: []
    }),
    true
  );
});

test('registerUser allows registration without email', async () => {
  const res = await registerUser({
    username: 'art_lover_' + Date.now(),
    password: 'password123',
    displayName: 'دوستدار هنر'
  });
  assert.equal(res.success, true);
  assert.ok(res.user);
  assert.equal(res.user.email, '');
  assert.equal(res.user.role, 'user');
  assert.equal(isAdmin(res.user), false);
  assert.ok(Array.isArray(res.user.favorites));
  assert.ok(Array.isArray(res.user.archive));
  assert.ok(Array.isArray(res.user.completedQuizzes));
});

test('admin login authenticates پریِ نینیا with exact password and stays isolated from regular users list', async () => {
  const wrongPass = await loginUser('پریِ نینیا', 'wrong_password');
  assert.equal(wrongPass.success, false);

  const reservedReg = await registerUser({
    username: 'پریِ نینیا',
    password: 'password123'
  });
  assert.equal(reservedReg.success, false);

  const adminLogin = await loginUser('پریِ نینیا', 'parniajam13881388/admin');
  assert.equal(adminLogin.success, true);
  assert.ok(adminLogin.user);
  assert.equal(adminLogin.user.displayName, 'پریِ نینیا');
  assert.equal(isAdmin(adminLogin.user), true);
  assert.equal(isAdmin(getCurrentUser()), true);

  // Admin never leaks into stored regular users list
  const regularUsers = getStoredUsers();
  assert.equal(regularUsers.some((u) => u.displayName === 'پریِ نینیا'), false);

  logoutUser();
  assert.equal(getCurrentUser(), null);
});

test('admin login and logout preserve all existing registered users and their saved data', async () => {
  const uniqueName = 'sara_preserve_' + Date.now();
  const reg = await registerUser({
    username: uniqueName,
    displayName: 'سارا نقاش',
    password: 'pass_user_1'
  });
  assert.equal(reg.success, true);
  assert.ok(reg.user);

  const favRes = toggleFavoriteArtwork('starry_night', reg.user);
  const archRes = toggleArchiveArtwork('mona_lisa', { ...reg.user, favorites: favRes.favorites });
  recordCompletedQuiz(
    { level: 2, score: 4, total: 4, passed: true },
    { ...reg.user, favorites: favRes.favorites, archive: archRes.archive }
  );

  logoutUser();
  const adminRes = await loginUser('پریِ نینیا', 'parniajam13881388/admin');
  assert.equal(adminRes.success, true);
  logoutUser();

  const relogin = await loginUser(uniqueName, 'pass_user_1');
  assert.equal(relogin.success, true);
  assert.ok(relogin.user);
  assert.equal(relogin.user.displayName, 'سارا نقاش');
  assert.ok(relogin.user.favorites.includes('starry_night'));
  assert.ok(relogin.user.archive.includes('mona_lisa'));
  assert.equal(relogin.user.completedQuizzes.length, 1);
  assert.equal(getStoredUsers().some((u) => u.username === uniqueName), true);
  logoutUser();
});

test('toggleFavoriteArtwork updates like status and like counter', () => {
  const initialLikes = getArtworkLikeCount('starry_night');
  const liked = toggleFavoriteArtwork('starry_night', null);
  assert.equal(liked.isLiked, true);
  assert.equal(liked.newCount, initialLikes + 1);

  const unliked = toggleFavoriteArtwork('starry_night', null);
  assert.equal(unliked.isLiked, false);
  assert.equal(unliked.newCount, initialLikes);
});

test('toggleArchiveArtwork toggles archive correctly', () => {
  const res1 = toggleArchiveArtwork('mona_lisa', null);
  assert.equal(res1.isArchived, true);
  assert.ok(res1.archive.includes('mona_lisa'));

  const res2 = toggleArchiveArtwork('mona_lisa', null);
  assert.equal(res2.isArchived, false);
  assert.ok(!res2.archive.includes('mona_lisa'));
});

test('recordCompletedQuiz records quiz score and metadata', () => {
  const res = recordCompletedQuiz(
    {
      level: 1,
      score: 3,
      total: 4,
      passed: true
    },
    null
  );
  assert.ok(res.completedQuizzes.length > 0);
  assert.equal(res.completedQuizzes[0].level, 1);
  assert.equal(res.completedQuizzes[0].passed, true);
  assert.equal(res.completedQuizzes[0].score, 3);
});

