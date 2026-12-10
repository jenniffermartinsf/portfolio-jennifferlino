#!/usr/bin/env node
// Checks that every internal href/src/srcset/poster in the built site points to a file in dist/.
// External links are not fetched, only listed at the end for a manual look.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith('.html')) yield path;
  }
}

function urlsIn(html) {
  const urls = [];
  for (const m of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) urls.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    for (const part of m[1].split(',')) urls.push(part.trim().split(/\s+/)[0]);
  }
  return urls.map((u) => u.replaceAll('&amp;', '&'));
}

function resolves(url) {
  const path = decodeURI(url.split(/[?#]/)[0]);
  if (path === '' || path === '/') return existsSync(join(dist, 'index.html'));
  const target = join(dist, path);
  return (
    (existsSync(target) && statSync(target).isFile()) ||
    existsSync(join(target, 'index.html')) ||
    existsSync(`${target}.html`)
  );
}

const broken = [];
const external = new Set();
for (const file of htmlFiles(dist)) {
  for (const url of urlsIn(readFileSync(file, 'utf8'))) {
    if (/^https?:\/\//.test(url)) external.add(url);
    else if (url.startsWith('/') && !url.startsWith('//') && !resolves(url)) {
      broken.push(`${relative(dist, file)} → ${url}`);
    }
  }
}

if (external.size) {
  console.log(`External links (not checked, ${external.size}):`);
  for (const url of [...external].sort()) console.log(`  ${url}`);
}

if (broken.length) {
  console.error(`\nBroken internal links (${broken.length}):`);
  for (const b of broken) console.error(`  ${b}`);
  process.exit(1);
}
console.log('\nAll internal links resolve.');
