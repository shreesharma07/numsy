import { Link } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { Button, Callout, CodeBlock, Section, Stat, StatGrid, Table } from '../components/ui';
import { pages } from '../content/pages';
import {
  benchCommands,
  benchMachine,
  headlineStats,
  nodeRows,
  surfaceRows,
  syntheticRows,
  versionRows,
  workbookRows,
} from '../content/performance';
import { repo } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';

const timingColumns = [
  { key: 'validate', header: 'Validate' },
  { key: 'parse', header: 'Parse CSV' },
  { key: 'analyse', header: 'Analyse' },
  { key: 'dedupe', header: 'Analyse + de-dupe' },
  { key: 'exportCsv', header: 'Export CSV' },
];

export function PerformancePage() {
  usePageMeta(pages.performance);
  const measured = `${benchMachine.numsy} on an ${benchMachine.cpu}, ${benchMachine.os}, ${benchMachine.node}, ${benchMachine.method}. Measured ${benchMachine.date}.`;
  return (
    <>
      <PageHeader
        label="Docs / Performance"
        num="Benchmarks"
        title="Millions per second."
        lede="Numsy validates about 2.1 million Indian mobile numbers per second on a laptop, and analyses and de-duplicates a million-row CSV in under three seconds. Here is how that was measured, and how to measure it yourself."
      >
        <div className="row">
          <Button variant="violet" to={pages.playground.path} icon="ph:play-bold">
            Try it on your data
          </Button>
          <Button href={repo.file('scripts/benchmark.js')} icon="ph:code-bold">
            Benchmark script
          </Button>
        </div>
      </PageHeader>

      <Section id="headline" className="section--compact">
        <StatGrid label="Headline results">
          {headlineStats.map((s) => (
            <Stat key={s.label} label={s.label} value={s.value} tone={s.tone} />
          ))}
        </StatGrid>
      </Section>

      <Section
        id="synthetic"
        num="01"
        label="Synthetic benchmark"
        title="One laptop, a million numbers."
        lede="Generated data in the formats real lists contain: +91 and 0 prefixes, spaces and dashes, about 15% repeats, 5% invalid or dummy numbers and 5% cells holding two numbers."
      >
        <Table
          caption="Synthetic benchmark, Numsy 3.0"
          columns={[{ key: 'numbers', header: 'Numbers', rowHeader: true }, ...timingColumns]}
          rows={syntheticRows.map((r) => ({ ...r }))}
        />
        <p className="muted">{measured}</p>
        <ul>
          <li>
            <strong>Validate</strong> runs every rule, including the dummy-pattern checks, on each
            value.
          </li>
          <li>
            <strong>Analyse</strong> detects the columns, extracts every number from every cell,
            validates them, tracks repeats and builds the valid, invalid, unique and duplicate sets.
          </li>
          <li>
            <strong>Export CSV</strong> formats and serialises the valid rows.
          </li>
        </ul>
      </Section>

      <Section
        id="versions"
        num="02"
        label="3.0 against 2.2.2"
        title="Upgraded, not slowed down."
        lede="Numsy 3.0 moves the dashboard to NestJS 12 and refreshes the tooling, but changes no engine code. The published numsy@2.2.2, installed from npm, ran through the same script on the same machine."
        tone="alt"
      >
        <Table
          caption="numsy@2.2.2 against 3.0, Node.js 26.15"
          columns={[
            { key: 'numbers', header: 'Numbers', rowHeader: true },
            { key: 'version', header: 'Version' },
            ...timingColumns,
          ]}
          rows={versionRows.map((r) => ({ ...r }))}
          rowKey={(r, i) => `${i}-${String(r.version)}`}
        />
        <p className="muted">
          Neither version is consistently faster: the gaps go both ways and are the size of the
          run-to-run spread. The same 3.0 build measured twice at 500,000 rows took 1.37 s and 1.46
          s to analyse.
        </p>
      </Section>

      <Section
        id="node"
        num="03"
        label="By Node.js version"
        title="Pick a recent Node.js."
        lede="500,000 numbers, the same 3.0 build and machine, median of 5 runs. Numsy 3.0 supports Node.js 20.19+ and 22.12+."
      >
        <Table
          caption="500,000 numbers by Node.js version"
          columns={[{ key: 'node', header: 'Node.js', rowHeader: true }, ...timingColumns]}
          rows={nodeRows.map((r) => ({ ...r }))}
        />
        <Callout tone="tip" title="Large files on Node.js 20">
          <p>
            Analysis is about 3× slower on Node.js 20 than on 22 and newer. It is not a memory
            limit: with <code>--max-old-space-size=4096</code> Node.js 20 still took 4.26 s. For
            files of 500,000+ rows, use Node.js 22 or newer.
          </p>
        </Callout>
      </Section>

      <Section
        id="real-world"
        num="04"
        label="Real-world workbooks"
        title="Real files, real numbers."
        lede="Numsy 2.1 against nine anonymised business contact workbooks, from 17 rows to half a million. The data never left the test machine; only these aggregates are published."
        tone="alt"
      >
        <Table
          caption="Real contact workbooks, Numsy 2.1"
          columns={[
            { key: 'workbook', header: 'Workbook', rowHeader: true },
            { key: 'rows', header: 'Rows' },
            { key: 'valid', header: 'Valid' },
            { key: 'invalid', header: 'Invalid' },
            { key: 'unique', header: 'Unique' },
            { key: 'read', header: 'Read' },
            { key: 'analyse', header: 'Analyse' },
            { key: 'dedupe', header: 'De-dupe' },
          ]}
          rows={workbookRows.map((r) => ({ ...r }))}
        />
        <ul>
          <li>
            <strong>Read</strong> is dominated by unzipping and parsing the <code>.xlsx</code>; CSV
            is about 20× faster to read.
          </li>
          <li>
            In the dashboards, the 505,277-row workbook goes from upload to results in about 16–18
            s, both in the <Link to={pages.webui.path}>local dashboard</Link> and the{' '}
            <Link to={pages.playground.path}>playground</Link>, and the "Keep first" filter re-runs
            in 3–5 s.
          </li>
          <li>Measured on an AMD Ryzen 7 5800HS laptop with Node.js 24.</li>
        </ul>
      </Section>

      <Section
        id="surfaces"
        num="05"
        label="Where the time goes"
        title="Same engine, three places."
      >
        <Table
          caption="Where parsing and analysis run"
          columns={[
            { key: 'surface', header: 'Surface', rowHeader: true },
            { key: 'parsing', header: 'Parsing' },
            { key: 'analysis', header: 'Analysis' },
            { key: 'notes', header: 'Notes' },
          ]}
          rows={surfaceRows.map((r) => ({ ...r }))}
        />
        <p className="muted">
          Changing the number style, row set, search or page reuses the cached analysis. Changing a
          filter (columns, duplicates, rules) re-runs it.
        </p>
      </Section>

      <Section
        id="reproduce"
        num="06"
        label="Run it yourself"
        title="Measure on your machine."
        lede="The benchmark uses a seeded random generator, so every run sees the same data. No real contacts are involved."
        tone="alt"
      >
        <CodeBlock code={benchCommands} lang="sh" label="Shell" />
        <div className="row mt-6">
          <Button
            variant="primary"
            href={repo.file('docs/guides/performance.md')}
            icon="ph:book-open-bold"
          >
            Performance guide
          </Button>
          <Button to={pages.webui.path} icon="ph:browser-bold">
            Local dashboard for big files
          </Button>
          <Button to={pages.cli.path} icon="ph:terminal-window-bold">
            CLI reference
          </Button>
        </div>
      </Section>
    </>
  );
}
