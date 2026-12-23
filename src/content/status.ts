import type { CaseEntry } from './queries';

/** Label of each case status, shared by the home cards and the case pages. */
export const STATUS_KEY = {
  production: 'case.status.production',
  delivered: 'case.status.delivered',
  completed: 'case.status.completed',
  'in-development': 'case.status.inProgress',
} as const satisfies Record<CaseEntry['data']['status'], string>;
