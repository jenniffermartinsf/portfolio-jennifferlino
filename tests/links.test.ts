import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const SCRIPT = join(__dirname, '..', 'scripts', 'check-links.mjs');

function fakeDist(pages: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'dist-'));
  for (const [path, html] of Object.entries(pages)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), html);
  }
  return dir;
}

const run = (dir: string) => spawnSync('node', [SCRIPT, dir], { encoding: 'utf8' });

test('fails and names a broken internal link', () => {
  const dir = fakeDist({ 'index.html': '<a href="/nao-existe">x</a><a href="/">home</a>' });
  const result = run(dir);
  expect(result.status).toBe(1);
  expect(result.stdout + result.stderr).toContain('/nao-existe');
});

test('passes when internal links, anchors and assets resolve', () => {
  const dir = fakeDist({
    'index.html':
      '<a href="/en">en</a><a href="/en#work">work</a><a href="#top">top</a><img src="/foto.webp">' +
      '<a href="https://github.com/x">ext</a><video poster="/p.webp"><source src="/v.mp4"></video>',
    'en/index.html': '<a href="/">pt</a>',
    'foto.webp': '',
    'p.webp': '',
    'v.mp4': '',
  });
  const result = run(dir);
  expect(result.status, result.stdout + result.stderr).toBe(0);
});

test('reports a missing video source', () => {
  const dir = fakeDist({ 'index.html': '<video poster="/p.webp"><source src="/sumiu.mp4"></video>', 'p.webp': '' });
  const result = run(dir);
  expect(result.status).toBe(1);
  expect(result.stdout + result.stderr).toContain('/sumiu.mp4');
});
