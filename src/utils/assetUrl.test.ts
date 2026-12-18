import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl joins root-relative and relative asset paths cleanly with "/" base', () => {
  assert.equal(resolveAssetUrl('/assets/aistudio/logo_c7a0e443.png', '/'), '/assets/aistudio/logo_c7a0e443.png');
  assert.equal(resolveAssetUrl('assets/aistudio/logo_c7a0e443.png', '/'), '/assets/aistudio/logo_c7a0e443.png');
  assert.equal(resolveAssetUrl('./assets/artworks/mona_lisa.jpg', '/'), '/assets/artworks/mona_lisa.jpg');
  assert.equal(resolveAssetUrl('//assets/artworks/mona_lisa.jpg', '/'), '/assets/artworks/mona_lisa.jpg');
  assert.equal(resolveAssetUrl('/logo.png', '/'), '/logo.png');
});

test('resolveAssetUrl prefixes "/ARTSY/" subpath cleanly without duplicate slashes', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo_c7a0e443.png', '/ARTSY/'),
    '/ARTSY/assets/aistudio/logo_c7a0e443.png'
  );
  assert.equal(
    resolveAssetUrl('assets/artworks/starry_night.jpg', '/ARTSY'),
    '/ARTSY/assets/artworks/starry_night.jpg'
  );
  assert.equal(
    resolveAssetUrl('/assets/music/starry_nocturne.wav', '//ARTSY//'),
    '/ARTSY/assets/music/starry_nocturne.wav'
  );
  assert.equal(
    resolveAssetUrl('/logo.png', '/ARTSY/'),
    '/ARTSY/logo.png'
  );
  // Idempotent when already prefixed
  assert.equal(
    resolveAssetUrl('/ARTSY/assets/artworks/starry_night.jpg', '/ARTSY/'),
    '/ARTSY/assets/artworks/starry_night.jpg'
  );
});

test('resolveAssetUrl supports relative "./" base without double slashes', () => {
  assert.equal(resolveAssetUrl('/assets/aistudio/logo2_a40b83cb.png', './'), './assets/aistudio/logo2_a40b83cb.png');
  assert.equal(resolveAssetUrl('assets/artists/van_gogh.jpg', '.'), './assets/artists/van_gogh.jpg');
});

test('resolveAssetUrl preserves data, blob, external, protocol-relative, API, and empty URLs', () => {
  assert.equal(resolveAssetUrl('', '/ARTSY/'), '');
  assert.equal(resolveAssetUrl(undefined, '/ARTSY/'), '');
  assert.equal(resolveAssetUrl('data:image/png;base64,AAAA', '/ARTSY/'), 'data:image/png;base64,AAAA');
  assert.equal(resolveAssetUrl('blob:http://localhost:3000/abc-123', '/ARTSY/'), 'blob:http://localhost:3000/abc-123');
  assert.equal(resolveAssetUrl('https://example.com/image.png', '/ARTSY/'), 'https://example.com/image.png');
  assert.equal(resolveAssetUrl('http://example.com/image.png', '/ARTSY/'), 'http://example.com/image.png');
  assert.equal(resolveAssetUrl('//cdn.example.com/image.png', '/ARTSY/'), '//cdn.example.com/image.png');
  assert.equal(resolveAssetUrl('/api/music/tracks/track_1/audio', '/ARTSY/'), '/api/music/tracks/track_1/audio');
});
