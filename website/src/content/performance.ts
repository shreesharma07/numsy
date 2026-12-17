/**
 * Benchmark results shown on /performance. Keep in step with docs/guides/performance.md and the
 * README "Performance" section; regenerate with `node scripts/benchmark.js --runs=5 --md`.
 */
import type { Tone } from '../types';

/** Where and how the synthetic benchmark below was measured. */
export const benchMachine = {
  date: '17 December 2026',
  numsy: 'Numsy 3.0 (pre-release)',
  cpu: 'AMD Ryzen 7 250 laptop (Radeon 780M, 16 threads, 15 GB)',
  os: 'Windows 11',
  node: 'Node.js 26.15.0',
  method: 'median of 5 runs',
} as const;

export const headlineStats: { label: string; value: string; tone: Tone }[] = [
  { label: 'Validations per second', value: '2.1 M', tone: 'coral' },
  { label: 'Validate 100,000 numbers', value: '47 ms', tone: 'violet' },
  { label: 'Parse a 28.4 MB CSV', value: '0.81 s', tone: 'amber' },
  { label: 'Analyse + de-dupe 1M rows', value: '2.4 s', tone: 'ink' },
];

export interface BenchRow {
  numbers: string;
  validate: string;
  parse: string;
  analyse: string;
  dedupe: string;
  exportCsv: string;
}

/** Synthetic benchmark: Numsy 3.0, Node.js 26.15, median of 5 runs. */
export const syntheticRows: BenchRow[] = [
  {
    numbers: '100,000',
    validate: '47 ms (2.12 M/s)',
    parse: '67 ms (2.7 MB)',
    analyse: '296 ms',
    dedupe: '294 ms',
    exportCsv: '247 ms',
  },
  {
    numbers: '500,000',
    validate: '238 ms (2.10 M/s)',
    parse: '433 ms (14.1 MB)',
    analyse: '1.37 s',
    dedupe: '1.17 s',
    exportCsv: '1.16 s',
  },
  {
    numbers: '1,000,000',
    validate: '467 ms (2.14 M/s)',
    parse: '813 ms (28.4 MB)',
    analyse: '2.69 s',
    dedupe: '2.39 s',
    exportCsv: '2.94 s',
  },
];

/** The published numsy@2.2.2 (from npm) against the 3.0 build, same script, machine and Node.js. */
export const versionRows: (BenchRow & { version: string })[] = [
  {
    numbers: '100,000',
    version: '2.2.2',
    validate: '43 ms',
    parse: '65 ms',
    analyse: '248 ms',
    dedupe: '238 ms',
    exportCsv: '233 ms',
  },
  {
    numbers: '100,000',
    version: '3.0',
    validate: '47 ms',
    parse: '67 ms',
    analyse: '296 ms',
    dedupe: '294 ms',
    exportCsv: '247 ms',
  },
  {
    numbers: '500,000',
    version: '2.2.2',
    validate: '214 ms',
    parse: '337 ms',
    analyse: '1.36 s',
    dedupe: '1.06 s',
    exportCsv: '1.14 s',
  },
  {
    numbers: '500,000',
    version: '3.0',
    validate: '238 ms',
    parse: '433 ms',
    analyse: '1.37 s',
    dedupe: '1.17 s',
    exportCsv: '1.16 s',
  },
  {
    numbers: '1,000,000',
    version: '2.2.2',
    validate: '531 ms',
    parse: '1.14 s',
    analyse: '3.54 s',
    dedupe: '2.43 s',
    exportCsv: '3.93 s',
  },
  {
    numbers: '1,000,000',
    version: '3.0',
    validate: '467 ms',
    parse: '813 ms',
    analyse: '2.69 s',
    dedupe: '2.39 s',
    exportCsv: '2.94 s',
  },
];

/** 500,000 numbers, same 3.0 build and machine, median of 5 runs. */
export const nodeRows: (Omit<BenchRow, 'numbers'> & { node: string })[] = [
  {
    node: '26.15.0',
    validate: '259 ms (1.93 M/s)',
    parse: '418 ms',
    analyse: '1.46 s',
    dedupe: '1.47 s',
    exportCsv: '1.28 s',
  },
  {
    node: '24.24.0',
    validate: '325 ms (1.54 M/s)',
    parse: '715 ms',
    analyse: '1.60 s',
    dedupe: '1.09 s',
    exportCsv: '1.77 s',
  },
  {
    node: '22.24.0',
    validate: '312 ms (1.60 M/s)',
    parse: '673 ms',
    analyse: '1.22 s',
    dedupe: '1.15 s',
    exportCsv: '1.70 s',
  },
  {
    node: '20.20.2',
    validate: '307 ms (1.63 M/s)',
    parse: '599 ms',
    analyse: '4.60 s',
    dedupe: '4.55 s',
    exportCsv: '2.71 s',
  },
];

/** Numsy 2.1 against nine anonymised real contact workbooks (only aggregates are published). */
export const workbookRows: {
  workbook: string;
  rows: string;
  valid: string;
  invalid: string;
  unique: string;
  read: string;
  analyse: string;
  dedupe: string;
}[] = [
  {
    workbook: 'Large export, 11.7 MB',
    rows: '505,277',
    valid: '504,407',
    invalid: '870',
    unique: '273,123',
    read: '8.7 s',
    analyse: '2.2 s',
    dedupe: '2.3 s',
  },
  {
    workbook: 'Medium list, 0.4 MB',
    rows: '15,578',
    valid: '15,551',
    invalid: '27',
    unique: '9,801',
    read: '265 ms',
    analyse: '92 ms',
    dedupe: '63 ms',
  },
  {
    workbook: 'Event sign-ups, 0.1 MB',
    rows: '4,188',
    valid: '4,185',
    invalid: '3',
    unique: '4,092',
    read: '75 ms',
    analyse: '26 ms',
    dedupe: '24 ms',
  },
  {
    workbook: 'Five small lists',
    rows: '17–386',
    valid: '17–407',
    invalid: '0–9',
    unique: '16–404',
    read: '≤ 90 ms',
    analyse: '≤ 6 ms',
    dedupe: '≤ 2 ms',
  },
  {
    workbook: 'Truncated file, 6.4 MB',
    rows: '-',
    valid: '-',
    invalid: '-',
    unique: '-',
    read: 'clear error',
    analyse: '-',
    dedupe: '-',
  },
];

export const surfaceRows: { surface: string; parsing: string; analysis: string; notes: string }[] =
  [
    {
      surface: 'CLI and library',
      parsing: 'Node.js',
      analysis: 'Node.js',
      notes: 'Fastest path; streams nothing to a browser',
    },
    {
      surface: 'Local dashboard',
      parsing: 'Node.js server',
      analysis: 'Node.js server',
      notes: 'The browser only receives the visible page of rows',
    },
    {
      surface: 'Website playground',
      parsing: 'Web Worker',
      analysis: 'Web Worker',
      notes: "Same engine in the visitor's browser; the page stays responsive",
    },
  ];

export const benchCommands = `$ pnpm build
$ node scripts/benchmark.js                   # 100k, 500k and 1M numbers
$ node scripts/benchmark.js 250000            # any size
$ node scripts/benchmark.js --runs=5 --md     # median of 5 runs, as a Markdown table`;
