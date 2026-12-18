import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MUSIC_TRACKS,
  SITE_LOGO_AVATAR,
  SITE_UPLOADER_NAME,
  canDeleteMusicTrack,
  deleteUploadedTrackById,
  formatAudioTime,
  getAllMusicTracks,
  getMusicPlaybackState,
  getNextTrackId,
  getPrevTrackId,
  mergeSharedMusicTracks,
  saveMusicPlaybackState,
  saveUploadedTrack,
  validateAudioDuration,
  validateAudioFile,
  validateImageFile,
  type MusicTrack
} from './musicStorage';

test('default music tracks exist with verified local audio and static uploader info', () => {
  assert.ok(DEFAULT_MUSIC_TRACKS.length >= 3);
  for (const track of DEFAULT_MUSIC_TRACKS) {
    assert.ok(track.title.length > 0);
    assert.ok(track.artist.length > 0);
    assert.ok(track.audioUrl.startsWith('/assets/music/'));
    assert.ok(track.coverUrl.startsWith('/assets/'));
    assert.equal(track.isBuiltIn, true);
    assert.ok(!track.uploadedByAdmin);
    assert.equal(track.uploaderName, SITE_UPLOADER_NAME);
    assert.equal(track.uploaderName, 'سایت آرتزی');
    assert.equal(track.uploaderAvatar, SITE_LOGO_AVATAR);
  }
});

test('saveUploadedTrack and deleteUploadedTrackById persist and sanitize uploaded tracks', () => {
  const newTrack: MusicTrack = {
    id: 'test_track_1',
    title: '<b>قطعه تست</b>',
    artist: 'خواننده نمونه',
    coverUrl: '/assets/artworks/the_kiss.jpg',
    audioUrl: 'data:audio/wav;base64,UklGRg==',
    uploaderName: 'نگار',
    uploaderAvatar: '/assets/artworks/mona_lisa.jpg',
    uploadedByAdmin: false,
    createdAt: '2026-12-06T12:00:00.000Z'
  };

  const afterAdd = saveUploadedTrack(newTrack);
  assert.equal(afterAdd[0].id, 'test_track_1');
  assert.equal(afterAdd[0].title, 'قطعه تست');
  assert.equal(afterAdd[0].isBuiltIn, false);
  assert.equal(afterAdd[0].uploadedByAdmin, false);

  const adminTrack: MusicTrack = {
    id: 'test_admin_track_1',
    title: 'سمفونی مدیریت',
    artist: 'ادمین',
    coverUrl: '/assets/artworks/the_kiss.jpg',
    audioUrl: 'data:audio/wav;base64,UklGRg==',
    uploaderName: 'پریِ نینیا',
    uploaderAvatar: '/assets/artworks/pearl_earring.jpg',
    uploadedByAdmin: true,
    createdAt: '2026-12-06T12:05:00.000Z'
  };
  const afterAdminAdd = saveUploadedTrack(adminTrack);
  assert.equal(afterAdminAdd[0].uploadedByAdmin, true);

  const fetched = getAllMusicTracks();
  assert.ok(fetched.some((t) => t.id === 'test_track_1'));
  assert.ok(fetched.some((t) => t.id === 'test_admin_track_1' && t.uploadedByAdmin === true));

  deleteUploadedTrackById('test_admin_track_1');
  const afterDel = deleteUploadedTrackById('test_track_1');
  assert.equal(afterDel.some((t) => t.id === 'test_track_1'), false);
  // Built-in tracks are never deleted
  assert.equal(afterDel.length, DEFAULT_MUSIC_TRACKS.length);
});

test('canDeleteMusicTrack allows deleting uploaded tracks for admin only and protects built-in songs', () => {
  const userUploaded: MusicTrack = {
    id: 'u_track_perm',
    title: 'ترانه کاربر',
    artist: 'کاربر',
    coverUrl: '/assets/artworks/starry_night.jpg',
    audioUrl: 'data:audio/wav;base64,UklGRg==',
    uploaderName: 'علی',
    uploaderAvatar: '/assets/artworks/mona_lisa.jpg',
    isBuiltIn: false,
    uploadedByAdmin: false,
    createdAt: '2026-12-06T12:00:00.000Z'
  };

  assert.equal(canDeleteMusicTrack(userUploaded, false), false);
  assert.equal(canDeleteMusicTrack(userUploaded, true), true);
  assert.equal(canDeleteMusicTrack(DEFAULT_MUSIC_TRACKS[0], true), false);
  assert.equal(canDeleteMusicTrack(DEFAULT_MUSIC_TRACKS[0], false), false);

  saveUploadedTrack(userUploaded);
  const keepTrack: MusicTrack = {
    ...userUploaded,
    id: 'u_track_keep',
    title: 'ترانه ماندگار'
  };
  saveUploadedTrack(keepTrack);

  const afterSelectiveDelete = deleteUploadedTrackById('u_track_perm');
  assert.equal(afterSelectiveDelete.some((t) => t.id === 'u_track_perm'), false);
  assert.equal(afterSelectiveDelete.some((t) => t.id === 'u_track_keep'), true);
  assert.equal(
    afterSelectiveDelete.filter((t) => t.isBuiltIn).length,
    DEFAULT_MUSIC_TRACKS.length
  );
  deleteUploadedTrackById('u_track_keep');
});

test('getNextTrackId and getPrevTrackId wrap cleanly around playlist', () => {
  const tracks = DEFAULT_MUSIC_TRACKS;
  assert.equal(getNextTrackId(tracks, tracks[0].id), tracks[1].id);
  assert.equal(getNextTrackId(tracks, tracks[tracks.length - 1].id), tracks[0].id);
  assert.equal(getPrevTrackId(tracks, tracks[0].id), tracks[tracks.length - 1].id);
  assert.equal(getPrevTrackId(tracks, tracks[1].id), tracks[0].id);
});

test('playback state persists and restores cleanly', () => {
  saveMusicPlaybackState({
    currentTrackId: DEFAULT_MUSIC_TRACKS[1].id,
    playerBarVisible: true
  });
  const state = getMusicPlaybackState();
  assert.equal(state.currentTrackId, DEFAULT_MUSIC_TRACKS[1].id);
  assert.equal(state.playerBarVisible, true);
});

test('audio and image file validators allow up to 100MB and 5 minutes (300s) while rejecting invalid/overlong files', () => {
  assert.equal(validateAudioFile({ type: 'audio/mpeg', name: 'song.mp3', size: 1024 }).valid, true);
  assert.equal(validateAudioFile({ type: '', name: 'melody.wav', size: 1024 }).valid, true);
  assert.equal(
    validateAudioFile({ type: 'audio/wav', name: 'five_min_song.wav', size: 55 * 1024 * 1024 }).valid,
    true
  );
  assert.equal(validateAudioFile({ type: 'text/plain', name: 'notes.txt', size: 100 }).valid, false);
  assert.equal(
    validateAudioFile({ type: 'audio/mpeg', name: 'huge.mp3', size: 105 * 1024 * 1024 }).valid,
    false
  );

  assert.equal(validateAudioDuration(180).valid, true);
  assert.equal(validateAudioDuration(300).valid, true);
  assert.equal(validateAudioDuration(300.5).valid, true);
  assert.equal(validateAudioDuration(null).valid, true);
  assert.equal(validateAudioDuration(305).valid, false);

  assert.equal(validateImageFile({ type: 'image/jpeg', name: 'cover.jpg', size: 1024 }).valid, true);
  assert.equal(validateImageFile({ type: 'application/pdf', name: 'doc.pdf', size: 1024 }).valid, false);
});

test('formatAudioTime formats seconds in Persian MM:SS including 5-minute tracks and handles invalid values', () => {
  assert.equal(formatAudioTime(0), '۰۰:۰۰');
  assert.equal(formatAudioTime(25), '۰۰:۲۵');
  assert.equal(formatAudioTime(125), '۰۲:۰۵');
  assert.equal(formatAudioTime(300), '۰۵:۰۰');
  assert.equal(formatAudioTime(NaN), '۰۰:۰۰');
});

test('mergeSharedMusicTracks merges server and local tracks without duplicates and preserves built-in songs', () => {
  const serverTracks: MusicTrack[] = [
    {
      id: 'shared_1',
      title: 'ملودی اشتراکی',
      artist: 'هنرمند',
      coverUrl: '/assets/artworks/starry_night.jpg',
      audioUrl: '/api/music/audio/shared_1',
      uploaderName: 'پریِ نینیا',
      uploaderAvatar: '/assets/artworks/pearl_earring.jpg',
      isBuiltIn: false,
      uploadedByAdmin: true,
      duration: 210,
      createdAt: '2026-12-06T12:10:00.000Z'
    }
  ];
  const localTracks: MusicTrack[] = [
    {
      id: 'shared_1',
      title: 'ملودی اشتراکی',
      artist: 'هنرمند',
      coverUrl: '/assets/artworks/starry_night.jpg',
      audioUrl: 'blob:http://localhost:3000/abc',
      uploaderName: 'پریِ نینیا',
      uploaderAvatar: '/assets/artworks/pearl_earring.jpg',
      isBuiltIn: false,
      uploadedByAdmin: true,
      createdAt: '2026-12-06T12:10:00.000Z'
    },
    {
      id: 'local_only_1',
      title: 'قطعه محلی قدیمی',
      artist: 'کاربر قدیمی',
      coverUrl: '/assets/artworks/mona_lisa.jpg',
      audioUrl: 'data:audio/wav;base64,UklGRg==',
      uploaderName: 'سارا',
      uploaderAvatar: '/assets/artworks/mona_lisa.jpg',
      isBuiltIn: false,
      uploadedByAdmin: false,
      createdAt: '2026-12-06T11:00:00.000Z'
    }
  ];

  const merged = mergeSharedMusicTracks(serverTracks, localTracks);
  assert.equal(merged.filter((t) => t.id === 'shared_1').length, 1);
  assert.equal(merged.find((t) => t.id === 'shared_1')?.audioUrl, '/api/music/audio/shared_1');
  assert.equal(merged.some((t) => t.id === 'local_only_1'), true);
  assert.equal(merged.filter((t) => t.isBuiltIn).length, DEFAULT_MUSIC_TRACKS.length);
  assert.equal(merged.length, 2 + DEFAULT_MUSIC_TRACKS.length);
});
