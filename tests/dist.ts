import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const DIST = join(__dirname, '..', 'dist');
export const page = (route: string) => readFileSync(join(DIST, route, 'index.html'), 'utf8');
