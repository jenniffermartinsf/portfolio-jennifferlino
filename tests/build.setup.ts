import { execSync } from 'node:child_process';

/** Pages that query content collections are tested on the real build output. */
export default function setup() {
  execSync('pnpm astro build', { stdio: 'pipe' });
}
