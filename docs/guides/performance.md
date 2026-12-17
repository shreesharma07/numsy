# <img src="../../assets/icons/quickstart.svg" width="28" alt="" /> Performance

[Docs](../README.md) › Using Numsy › Performance

Numsy validates about **2.1 million numbers per second** on a laptop: **100,000 numbers in under 50 ms**, and a full analysis of a 1,000,000-row CSV (validation, de-duplication and export) in a few seconds.

## Synthetic benchmark

Generated data in the formats real lists contain: `+91` and `0` prefixes, spaces and dashes, about 15% repeats, 5% invalid or dummy numbers and 5% cells holding two numbers.

| Numbers | Validate | Parse CSV | Analyse | Analyse + de-dupe | Export CSV |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100,000 | 47 ms (2.12 M/s) | 67 ms (2.7 MB) | 296 ms | 294 ms | 247 ms |
| 500,000 | 238 ms (2.10 M/s) | 433 ms (14.1 MB) | 1.37 s | 1.17 s | 1.16 s |
| 1,000,000 | 467 ms (2.14 M/s) | 813 ms (28.4 MB) | 2.69 s | 2.39 s | 2.94 s |

Measured on 2026-12-17 with Numsy 3.0 (pre-release, the NestJS 12 dependency upgrade) on an AMD Ryzen 7 250 laptop (Radeon 780M, 16 threads, 15 GB, Windows 11), Node.js 26.15.0, **median of 5 runs**.

- **Validate** runs every rule, including the dummy-pattern checks, on each value.
- **Analyse** detects the columns, extracts every number from every cell, validates them, tracks repeats and builds the valid, invalid, unique and duplicate sets.
- **Export CSV** formats and serialises the valid rows.

### 3.0 against 2.2.2

The 3.0 upgrade (NestJS 12, semantic-release 26 and the rest of the tooling) changes no engine code. The published `numsy@2.2.2`, installed from npm, was measured with the same script on the same machine and Node.js version:

| Numbers | Version | Validate | Parse CSV | Analyse | Analyse + de-dupe | Export CSV |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 100,000 | 2.2.2 | 43 ms | 65 ms | 248 ms | 238 ms | 233 ms |
| | 3.0 | 47 ms | 67 ms | 296 ms | 294 ms | 247 ms |
| 500,000 | 2.2.2 | 214 ms | 337 ms | 1.36 s | 1.06 s | 1.14 s |
| | 3.0 | 238 ms | 433 ms | 1.37 s | 1.17 s | 1.16 s |
| 1,000,000 | 2.2.2 | 531 ms | 1.14 s | 3.54 s | 2.43 s | 3.93 s |
| | 3.0 | 467 ms | 813 ms | 2.69 s | 2.39 s | 2.94 s |

Neither version is consistently faster: the gaps go both ways and are the size of the run-to-run spread. The same 3.0 build measured twice at 500,000 rows took 1.37 s and 1.46 s to analyse.

### By Node.js version

500,000 numbers, same 3.0 build and machine, median of 5 runs:

| Node.js | Validate | Parse CSV | Analyse | Analyse + de-dupe | Export CSV |
| --- | ---: | ---: | ---: | ---: | ---: |
| 26.15.0 | 259 ms (1.93 M/s) | 418 ms | 1.46 s | 1.47 s | 1.28 s |
| 24.24.0 | 325 ms (1.54 M/s) | 715 ms | 1.60 s | 1.09 s | 1.77 s |
| 22.24.0 | 312 ms (1.60 M/s) | 673 ms | 1.22 s | 1.15 s | 1.70 s |
| 20.20.2 | 307 ms (1.63 M/s) | 599 ms | 4.60 s | 4.55 s | 2.71 s |

Analysis is about 3× slower on Node.js 20. It is not a memory limit: Node.js 20 starts with a 2 GB heap (22 and newer get about 4 GB), but with `--max-old-space-size=4096` it still took 4.26 s to analyse. For files of 500,000+ rows, use Node.js 22 or newer.

### Previous measurement

Numsy 2.1 on an AMD Ryzen 7 5800HS laptop (16 threads, Node.js 24, Windows 11), single run:

| Numbers | Validate | Parse CSV | Analyse | Analyse + de-dupe | Export CSV |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100,000 | 89 ms (1.12 M/s) | 83 ms (2.7 MB) | 320 ms | 289 ms | 274 ms |
| 500,000 | 424 ms (1.18 M/s) | 449 ms (14.1 MB) | 1.40 s | 1.79 s | 1.65 s |
| 1,000,000 | 815 ms (1.23 M/s) | 1.39 s (28.4 MB) | 2.58 s | 2.49 s | 4.59 s |

Different hardware, so these figures say nothing about a change between versions.

Reproduce it on your own machine:

```bash
pnpm build
node scripts/benchmark.js                   # 100k, 500k and 1M numbers
node scripts/benchmark.js 250000            # any size
node scripts/benchmark.js --runs=5 --md     # median of 5 runs, as a Markdown table (as above)
```

## Real-world workbooks

Numsy 2.1 was also run against nine real contact workbooks: anonymised business lists from 17 rows to half a million. The data never left the test machine, and only these aggregate figures are published.

| Workbook | Rows | Valid | Invalid | Unique | Read | Analyse | De-dupe |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Large export, 11.7 MB | 505,277 | 504,407 | 870 | 273,123 | 8.7 s | 2.2 s | 2.3 s |
| Medium list, 0.4 MB | 15,578 | 15,551 | 27 | 9,801 | 265 ms | 92 ms | 63 ms |
| Event sign-ups, 0.1 MB | 4,188 | 4,185 | 3 | 4,092 | 75 ms | 26 ms | 24 ms |
| Five small lists | 17–386 | 17–407 | 0–9 | 16–404 | ≤ 90 ms | ≤ 6 ms | ≤ 2 ms |
| Truncated file, 6.4 MB | — | — | — | — | clear error | — | — |

- **Read** is dominated by unzipping and parsing the `.xlsx`; CSV is about 20× faster to read.
- In the dashboards, the 505,277-row workbook goes from upload to results in about 16–18 s, in both the local dashboard and the website playground, and the "Keep first" filter re-runs in 3–5 s.
- Every figure the dashboards showed matched the library's own analysis exactly (`e2e/real-files.spec.ts`).

## Where the time goes

| Surface | Parsing | Analysis | Notes |
| --- | --- | --- | --- |
| CLI and library | Node.js | Node.js | Fastest path; streams nothing to a browser |
| Local dashboard | Node.js server | Node.js server | The browser only receives the visible page of rows |
| Website playground | Web Worker | Web Worker | Same engine in the visitor's browser; the page stays responsive |

Changing the number style, row set, search or page reuses the cached analysis. Changing a filter (columns, duplicates, rules) re-runs it.
