import { AuthorCard } from '../components/sections/AuthorCard';
import { BuiltWithClaude } from '../components/sections/BuiltWithClaude';
import { DocsIndex } from '../components/sections/DocsIndex';
import { FeatureGrid } from '../components/sections/FeatureGrid';
import { HomeHero } from '../components/sections/HomeHero';
import { LiveStats } from '../components/sections/LiveStats';
import { Ticker } from '../components/sections/Ticker';
import { UsageTrio } from '../components/sections/UsageTrio';
import { Button, Section, Stat, StatGrid } from '../components/ui';
import { pages } from '../content/pages';
import { headlineStats } from '../content/performance';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(pages.home);
  return (
    <>
      <HomeHero />
      <Ticker />
      <Section id="stats" className="section--compact">
        <LiveStats />
      </Section>
      <Section
        id="features"
        num="01"
        label="Features / What's inside"
        title="Small package. Serious cleanup."
        lede="Phone columns in real spreadsheets are chaos. Numsy turns them into clean 10-digit Indian mobile numbers and tells you exactly why the rest were rejected."
        tone="alt"
      >
        <FeatureGrid />
      </Section>
      <Section
        id="usage"
        num="02"
        label="Usage / Three ways in"
        title="Terminal, code, or browser."
      >
        <UsageTrio />
      </Section>
      <Section
        id="playground-teaser"
        num="03"
        label="Playground / Runs in your browser"
        title="Paste. Validate. Download."
        lede="Try the rules on your own data without installing anything. Nothing you add leaves the page."
        tone="alt"
      >
        <div className="row">
          <Button variant="violet" to={pages.playground.path} icon="ph:play-bold">
            Open the playground
          </Button>
          <Button to={pages.faq.path} icon="ph:question-bold">
            Which numbers are valid?
          </Button>
        </div>
      </Section>
      <Section
        id="performance"
        num="04"
        label="Performance / Measured, not guessed"
        title="Built for big lists."
        lede="A million-row CSV analysed and de-duplicated in under three seconds on a laptop, with every figure reproducible from a seeded benchmark."
      >
        <StatGrid label="Benchmark highlights">
          {headlineStats.map((s) => (
            <Stat key={s.label} label={s.label} value={s.value} tone={s.tone} />
          ))}
        </StatGrid>
        <div className="row mt-6">
          <Button variant="coral" to={pages.performance.path} icon="ph:gauge-bold">
            See the benchmarks
          </Button>
          <Button to={pages.webui.path} icon="ph:browser-bold">
            Local dashboard for big files
          </Button>
        </div>
      </Section>
      <Section
        id="docs"
        num="05"
        label="Docs / Everything in one place"
        title="Read the manual."
        tone="alt"
      >
        <DocsIndex />
      </Section>
      <Section id="author" num="06" label="Author / Who builds it">
        <AuthorCard />
      </Section>
      <Section id="built-with" className="section--compact">
        <BuiltWithClaude id="built-with-claude" />
      </Section>
    </>
  );
}
