import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileCheck2,
  Scale,
  Search,
  Users,
  X,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SEO from '../SEO';
import {
  ORDINANCES,
  ORDINANCES_SOURCE,
  RESOLUTIONS,
  RESOLUTIONS_SOURCE,
  type LegislativeRecord,
} from '../../data/ordinances';

const PAGE_SIZE = 20;

export type LegislationKind = 'ordinances' | 'resolutions';

interface TopicRule {
  id: string;
  label: string;
  pattern: RegExp;
}

const TOPIC_RULES: TopicRule[] = [
  {
    id: 'budget',
    label: 'Budget & Fees',
    pattern:
      /budget|appropriat|fund|tax|revenue|fee|supplemental|grant|incentive/i,
  },
  {
    id: 'business',
    label: 'Business & Permits',
    pattern:
      /business|permit|licens|market|vendor|stall|trade|franchise|store|shop|enterprise|timbangan/i,
  },
  {
    id: 'traffic',
    label: 'Roads & Traffic',
    pattern:
      /traffic|road|tricycle|vehicle|transport|parking|bridge|street|cement|terminal|driver/i,
  },
  {
    id: 'health',
    label: 'Health & Welfare',
    pattern:
      /health|hospital|medical|social|senior|pwd|welfare|covid|vaccine|water|sanitation|waste|garbage|disaster/i,
  },
  {
    id: 'education',
    label: 'Schools & Youth',
    pattern:
      /school|student|scholar|graduate|education|youth|sport|training|lites|teacher|college|daycare/i,
  },
  {
    id: 'barangay',
    label: 'Barangays',
    pattern: /barangay|purok|\bsk\b|sangguniang kabataan/i,
  },
  {
    id: 'agreements',
    label: 'Agreements & Land',
    pattern:
      /memorandum|moa|agreement|authoriz|reclassif|zoning|land|deed|donation|accredit/i,
  },
];

const KEEP_UPPERCASE = new Set([
  'PHP',
  'RA',
  'R.A.',
  'LGU',
  'LGUs',
  'SK',
  'PWD',
  'PWDS',
  'BPLO',
  'BTMO',
  'DILG',
  'DPWH',
  'DOH',
  'DEPED',
  'DSWD',
  'TESDA',
  'COMELEC',
  'PNP',
  'BFP',
  'MOA',
  'MOU',
  'DRRM',
  'DRRMO',
  'CDRRMO',
  'CBDRRMO',
  'COVID-19',
  'LITES',
  'GAD',
  'AIP',
  'APP',
  'LGSF',
  'COA',
  'CSWD',
  'NBI',
  'BIR',
  'DTI',
  'PSA',
  'SSS',
  'GSIS',
  'ABC',
  'SKF',
  'II',
  'III',
  'IV',
  'VI',
  'VII',
  'VIII',
  'IX',
  'XI',
  'XII',
  'DNFBPS',
  'BAC',
  'DENR',
  'DA',
  'DBM',
  'DOF',
  'DOLE',
  'DOST',
  'DOT',
  'NHA',
  'NEDA',
  'NIA',
  'PHILHEALTH',
  'PAG-IBIG',
  'NGO',
  'CSO',
  'PO',
  'BHW',
  'BNS',
  'CVO',
  'CCT',
  '4PS',
  'CCTVS',
  'CCTV',
  'ICT',
  'IT',
  'HRMO',
  'CPDO',
  'GSO',
  'MTO',
  'CTO',
]);

const PROPER_NOUNS: Record<string, string> = {
  bogo: 'Bogo',
  bogohanon: 'Bogohanon',
  bogohanons: 'Bogohanons',
  cebu: 'Cebu',
  philippines: 'Philippines',
  philippine: 'Philippine',
  mayor: 'Mayor',
  sangguniang: 'Sangguniang',
  panlungsod: 'Panlungsod',
  kabataan: 'Kabataan',
  barangay: 'Barangay',
  barangays: 'Barangays',
  republic: 'Republic',
  act: 'Act',
  january: 'January',
  february: 'February',
  march: 'March',
  april: 'April',
  june: 'June',
  july: 'July',
  august: 'August',
  september: 'September',
  october: 'October',
  november: 'November',
  december: 'December',
  hon: 'Hon.',
  honorable: 'Honorable',
  atty: 'Atty.',
  dr: 'Dr.',
  engr: 'Engr.',
  mr: 'Mr.',
  ms: 'Ms.',
  mrs: 'Mrs.',
  jr: 'Jr.',
  sr: 'Sr.',
  city: 'City',
  province: 'Province',
  provincial: 'Provincial',
  cebuano: 'Cebuano',
  visayas: 'Visayas',
  timbangan: 'Timbangan',
  bayan: 'Bayan',
  bayanihan: 'Bayanihan',
  cayang: 'Cayang',
  gairan: 'Gairan',
  taytayan: 'Taytayan',
  dakit: 'Dakit',
  nailon: 'Nailon',
  polambato: 'Polambato',
  bungtod: 'Bungtod',
  carbon: 'Carbon',
  cogon: 'Cogon',
  banban: 'Banban',
  binabag: 'Binabag',
  anonang: 'Anonang',
  norte: 'Norte',
  sur: 'Sur',
  marangog: 'Marangog',
  libertad: 'Libertad',
  guadalupe: 'Guadalupe',
  la: 'La',
  paz: 'Paz',
  purisima: 'Purisima',
  concepcion: 'Concepcion',
  santo: 'Santo',
  rosario: 'Rosario',
  niño: 'Niño',
  nino: 'Niño',
  san: 'San',
  vicente: 'Vicente',
  lourdes: 'Lourdes',
  pandan: 'Pandan',
  siocon: 'Siocon',
  sudlonon: 'Sudlonon',
  malingin: 'Malingin',
  odlot: 'Odlot',
  don: 'Don',
  pedro: 'Pedro',
  rodriguez: 'Rodriguez',
  martinez: 'Martinez',
  philhealth: 'PhilHealth',
};

/**
 * Converts ALL-CAPS legal headings into comfortable, readable sentence case
 * while keeping known acronyms and local place names properly capitalized.
 */
function toReadableTitle(raw: string): string {
  const letters = raw.replace(/[^A-Za-z]/g, '');
  const upper = raw.replace(/[^A-Z]/g, '');
  const isMostlyCaps =
    letters.length > 10 && upper.length / letters.length > 0.7;
  if (!isMostlyCaps) return raw;

  const words = raw.trim().split(/\s+/);
  return words
    .map((word, index) => {
      const match = word.match(
        /^([^A-Za-z0-9]*)([A-Za-z0-9'.-]+)([^A-Za-z0-9]*)$/
      );
      if (!match) return word;
      const [, leading, core, trailing] = match;
      const upperCore = core.toUpperCase();
      const lowerCore = core.toLowerCase();

      let formatted: string;
      if (KEEP_UPPERCASE.has(upperCore)) {
        formatted = upperCore;
      } else if (PROPER_NOUNS[lowerCore]) {
        formatted = PROPER_NOUNS[lowerCore];
      } else if (/^\d+(st|nd|rd|th)$/i.test(lowerCore)) {
        formatted = lowerCore;
      } else {
        formatted = lowerCore;
      }

      if (
        index === 0 &&
        formatted.length > 0 &&
        !KEEP_UPPERCASE.has(upperCore)
      ) {
        formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
      }
      return `${leading}${formatted}${trailing}`;
    })
    .join(' ');
}

function formatDocNumber(no: string): string {
  return no
    .replace(/^ORDINANCE NO\./i, 'Ordinance No.')
    .replace(/^RESOLUTION NO\./i, 'Resolution No.');
}

function getRecordTopics(title: string): TopicRule[] {
  return TOPIC_RULES.filter(rule => rule.pattern.test(title));
}

function pageWindow(current: number, total: number): number[] {
  const first = Math.max(1, Math.min(current - 2, total - 4));
  const pages: number[] = [];
  for (let i = first; i <= Math.min(total, first + 4); i += 1) pages.push(i);
  return pages;
}

const COPY_META: Record<
  LegislationKind,
  {
    source: string;
    keywords: string;
  }
> = {
  ordinances: {
    source: ORDINANCES_SOURCE,
    keywords:
      'Bogo City ordinances, Sangguniang Panlungsod Bogo, city ordinance Bogo Cebu, local legislation, ordinance list',
  },
  resolutions: {
    source: RESOLUTIONS_SOURCE,
    keywords:
      'Bogo City resolutions, Sangguniang Panlungsod Bogo, city resolution Bogo Cebu, local legislation, resolution list',
  },
};

export default function LegislationView({
  kind,
  isOverview = false,
}: {
  kind: LegislationKind;
  /** True when rendered at /government/guides-and-regulations */
  isOverview?: boolean;
}) {
  const { t } = useTranslation();
  const copy = {
    ...COPY_META[kind],
    plural: t(`legislation.${kind}.plural`),
    singular: t(`legislation.${kind}.singular`),
    description: t(`legislation.${kind}.description`),
  };

  const breadcrumbs = isOverview
    ? [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government'), href: '/government' },
        { label: t('categories.guides-and-regulations.name') },
      ]
    : [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government'), href: '/government' },
        {
          label: t('categories.guides-and-regulations.name'),
          href: '/government/guides-and-regulations',
        },
        { label: copy.plural },
      ];

  const records: LegislativeRecord[] =
    kind === 'ordinances' ? ORDINANCES : RESOLUTIONS;

  const [query, setQuery] = useState('');
  const [year, setYear] = useState('All');
  const [topic, setTopic] = useState('all');
  const [page, setPage] = useState(1);

  const yearCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const record of records) {
      counts[record.year] = (counts[record.year] || 0) + 1;
    }
    return counts;
  }, [records]);

  const years = useMemo(() => {
    return Object.keys(yearCounts).sort((a, b) => b.localeCompare(a));
  }, [yearCounts]);

  const recentYears = years.slice(0, 4);
  const olderYears = years.slice(4);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = { all: records.length };
    for (const rule of TOPIC_RULES) {
      counts[rule.id] = records.filter(r => rule.pattern.test(r.title)).length;
    }
    return counts;
  }, [records]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeRule = TOPIC_RULES.find(r => r.id === topic);
    return records.filter(record => {
      if (year !== 'All' && record.year !== year) return false;
      if (activeRule && !activeRule.pattern.test(record.title)) return false;
      if (!q) return true;
      return `${record.no} ${record.year} ${record.title}`
        .toLowerCase()
        .includes(q);
    });
  }, [records, query, year, topic]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const hasFilters = Boolean(query.trim() || year !== 'All' || topic !== 'all');
  const resetPage = () => setPage(1);
  const clearFilters = () => {
    setQuery('');
    setYear('All');
    setTopic('all');
    setPage(1);
  };

  const totalLegislation = ORDINANCES.length + RESOLUTIONS.length;
  const latestYear = years[0] ?? '2025';
  const downloadableCount = records.filter(r => Boolean(r.download)).length;

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title={
          isOverview
            ? 'Ordinances & Resolutions — City of Bogo, Cebu'
            : `${copy.plural} — City of Bogo, Cebu`
        }
        description={`${copy.description} ${records.length} ${copy.plural.toLowerCase()} listed.`}
        keywords={copy.keywords}
      />

      {/* Hero Band with At-a-Glance Summary Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                Bogo City Council · Local Laws &amp; Decisions
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {isOverview ? 'Ordinances & Resolutions' : copy.plural}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                Search local laws and official approvals passed by the Bogo City
                Council. Pick a topic or year below — every entry links directly
                to the official copy from City Hall.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <Link
                to="/government/guides-and-regulations/ordinances"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Ordinances
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-moss">
                  {ORDINANCES.length}{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    local laws
                  </span>
                </dd>
              </Link>
              <Link
                to="/government/guides-and-regulations/resolutions"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Council Resolutions
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {RESOLUTIONS.length}{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    approvals
                  </span>
                </dd>
              </Link>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Total Records
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {totalLegislation} posted
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Latest Year
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {latestYear}
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <Section>
        {/* Bento Switcher: Plain-English Explanation of Ordinances vs. Resolutions */}
        <div
          className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2"
          role="tablist"
          aria-label="Choose ordinances or resolutions"
        >
          <Link
            to="/government/guides-and-regulations/ordinances"
            role="tab"
            aria-selected={kind === 'ordinances'}
            className={`group flex flex-col justify-between rounded-2xl border p-6 no-underline transition-all ${
              kind === 'ordinances'
                ? 'border-ed-navy-ink bg-ed-navy-ink text-white shadow-sm'
                : 'border-ed-rule bg-ed-paper text-ed-ink hover:-translate-y-0.5 hover:border-ed-navy'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    kind === 'ordinances'
                      ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                      : 'bg-ed-navy-tint text-ed-navy'
                  }`}
                >
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  Local City Laws
                </span>
                <span
                  className={`font-display text-2xl font-bold tabular-nums ${
                    kind === 'ordinances' ? 'text-ed-moss' : 'text-ed-navy'
                  }`}
                >
                  {ORDINANCES.length}
                </span>
              </div>
              <h2
                className={`mt-4 font-display text-2xl font-bold ${
                  kind === 'ordinances' ? 'text-white' : 'text-ed-ink'
                }`}
              >
                {t('legislation.ordinances.plural')}
              </h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  kind === 'ordinances' ? 'text-white/80' : 'text-ed-ink-2'
                }`}
              >
                Permanent rules that apply across Bogo City — such as city
                budgets, business permits, traffic regulations, local fees, and
                student or citizen benefits.
              </p>
            </div>
            <div
              className={`mt-4 text-xs font-semibold ${
                kind === 'ordinances' ? 'text-ed-stone' : 'text-ed-navy'
              }`}
            >
              {kind === 'ordinances'
                ? 'Currently viewing ordinances'
                : 'Switch to ordinances →'}
            </div>
          </Link>

          <Link
            to="/government/guides-and-regulations/resolutions"
            role="tab"
            aria-selected={kind === 'resolutions'}
            className={`group flex flex-col justify-between rounded-2xl border p-6 no-underline transition-all ${
              kind === 'resolutions'
                ? 'border-ed-navy-ink bg-ed-navy-ink text-white shadow-sm'
                : 'border-ed-rule bg-ed-paper text-ed-ink hover:-translate-y-0.5 hover:border-ed-navy'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    kind === 'resolutions'
                      ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                      : 'bg-ed-navy-tint text-ed-navy'
                  }`}
                >
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Official Council Approvals
                </span>
                <span
                  className={`font-display text-2xl font-bold tabular-nums ${
                    kind === 'resolutions' ? 'text-ed-moss' : 'text-ed-navy'
                  }`}
                >
                  {RESOLUTIONS.length}
                </span>
              </div>
              <h2
                className={`mt-4 font-display text-2xl font-bold ${
                  kind === 'resolutions' ? 'text-white' : 'text-ed-ink'
                }`}
              >
                {t('legislation.resolutions.plural')}
              </h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  kind === 'resolutions' ? 'text-white/80' : 'text-ed-ink-2'
                }`}
              >
                Formal council approvals and statements — such as allowing the
                Mayor to sign agreements, approving barangay requests, or
                recognizing community achievements.
              </p>
            </div>
            <div
              className={`mt-4 text-xs font-semibold ${
                kind === 'resolutions' ? 'text-ed-stone' : 'text-ed-navy'
              }`}
            >
              {kind === 'resolutions'
                ? 'Currently viewing resolutions'
                : 'Switch to resolutions →'}
            </div>
          </Link>
        </div>

        {/* Friendly Search, Topic Chips & Compact Year Picker Panel */}
        <div className="mb-8 rounded-2xl border border-ed-rule bg-ed-paper-2 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <label
                htmlFor="legislation-search"
                className="block text-xs font-semibold text-ed-ink-2"
              >
                Search {copy.plural.toLowerCase()} by keyword or number
              </label>
              <div className="relative mt-2">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
                />
                <input
                  id="legislation-search"
                  type="search"
                  value={query}
                  onChange={event => {
                    setQuery(event.target.value);
                    resetPage();
                  }}
                  placeholder="Try: budget, market, tricycle, scholarship, barangay, or 027-2025…"
                  aria-label={t('legislation.searchAria', {
                    kind: copy.plural.toLowerCase(),
                  })}
                  className="w-full rounded-xl border border-ed-rule bg-ed-paper py-3 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      resetPage();
                    }}
                    aria-label={t('common.clearSearch')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ed-ink-4 hover:text-ed-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Compact Year Filter */}
            <div className="lg:col-span-5">
              <span className="block text-xs font-semibold text-ed-ink-2">
                Filter by year
              </span>
              <div
                className="mt-2 flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label={t('legislation.filterAria')}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={year === 'All'}
                  onClick={() => {
                    setYear('All');
                    resetPage();
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    year === 'All'
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {t('legislation.allYears')}
                </button>
                {recentYears.map(option => {
                  const isActive = year === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setYear(option);
                        resetPage();
                      }}
                      className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                      }`}
                    >
                      {option}{' '}
                      <span
                        className={isActive ? 'text-white/75' : 'text-ed-ink-4'}
                      >
                        ({yearCounts[option]})
                      </span>
                    </button>
                  );
                })}
                {olderYears.length > 0 && (
                  <select
                    aria-label="Earlier years"
                    value={olderYears.includes(year) ? year : ''}
                    onChange={event => {
                      setYear(event.target.value || 'All');
                      resetPage();
                    }}
                    className={`cursor-pointer rounded-full border px-3 py-2 text-xs font-semibold focus:border-ed-navy focus:outline-none ${
                      olderYears.includes(year)
                        ? 'border-ed-navy bg-ed-navy text-white'
                        : 'border-ed-rule bg-ed-paper text-ed-ink-2'
                    }`}
                  >
                    <option value="" className="bg-ed-paper text-ed-ink">
                      Earlier years ({olderYears[olderYears.length - 1]}–
                      {olderYears[0]})
                    </option>
                    {olderYears.map(y => (
                      <option
                        key={y}
                        value={y}
                        className="bg-ed-paper text-ed-ink"
                      >
                        {y} ({yearCounts[y]})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>

          {/* Everyday Topic Chips */}
          <div className="mt-5 border-t border-ed-rule pt-4">
            <span className="block text-xs font-semibold text-ed-ink-2">
              Browse by topic
            </span>
            <div
              className="mt-2.5 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter by topic"
            >
              <button
                type="button"
                role="tab"
                aria-selected={topic === 'all'}
                onClick={() => {
                  setTopic('all');
                  resetPage();
                }}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  topic === 'all'
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                All topics{' '}
                <span
                  className={
                    topic === 'all' ? 'text-white/80' : 'text-ed-ink-4'
                  }
                >
                  ({topicCounts.all})
                </span>
              </button>
              {TOPIC_RULES.map(rule => {
                const isActive = topic === rule.id;
                const count = topicCounts[rule.id] ?? 0;
                if (count === 0) return null;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setTopic(rule.id);
                      resetPage();
                    }}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-ed-navy bg-ed-navy text-white'
                        : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                    }`}
                  >
                    {rule.label}{' '}
                    <span
                      className={isActive ? 'text-white/80' : 'text-ed-ink-4'}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ed-rule pt-4 text-sm text-ed-ink-3">
            <p>
              Showing <strong className="text-ed-ink">{filtered.length}</strong>{' '}
              of {records.length} {copy.plural.toLowerCase()}
              {filtered.length > PAGE_SIZE &&
                t('legislation.pageOf', {
                  page: currentPage,
                  pages: totalPages,
                })}
              {downloadableCount > 0 && !hasFilters && (
                <span className="ml-2 text-xs text-ed-ink-4">
                  · {downloadableCount} with direct PDF download
                </span>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-xs font-semibold text-ed-navy hover:underline"
              >
                Reset all filters
              </button>
            )}
          </div>
        </div>

        {/* Readable Record Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-10 text-center">
            <p className="font-display text-xl font-semibold text-ed-ink">
              No matching {copy.plural.toLowerCase()} found
            </p>
            <p className="mt-2 text-sm text-ed-ink-2">
              Try a simpler word, pick “All topics”, or switch back to “All
              years”.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 cursor-pointer rounded-xl bg-ed-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ed-navy-ink"
            >
              Show all {copy.plural.toLowerCase()}
            </button>
          </div>
        ) : (
          <ol className="space-y-3">
            {visible.map(record => {
              const matchedTopics = getRecordTopics(record.title).slice(0, 2);
              return (
                <li
                  key={record.no}
                  className="rounded-2xl border border-ed-rule bg-ed-paper p-5 transition-colors hover:border-ed-rule-strong"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-ed-navy-tint px-3 py-0.5 font-mono text-[11px] font-medium text-ed-navy">
                          {formatDocNumber(record.no)}
                        </span>
                        <span className="rounded-full border border-ed-rule bg-ed-paper-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ed-ink-3">
                          {record.year}
                        </span>
                        {matchedTopics.map(tag => (
                          <button
                            key={tag.id}
                            type="button"
                            onClick={() => {
                              setTopic(tag.id);
                              resetPage();
                            }}
                            className="cursor-pointer rounded-full border border-ed-rule px-2.5 py-0.5 text-[11px] font-medium text-ed-ink-3 transition-colors hover:border-ed-navy hover:text-ed-navy"
                          >
                            {tag.label}
                          </button>
                        ))}
                      </div>

                      <p className="mt-2.5 text-[15px] leading-relaxed text-ed-ink max-md:text-sm">
                        {toReadableTitle(record.title)}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      {record.preview ? (
                        <a
                          href={record.preview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-ed-navy bg-ed-navy px-3.5 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink"
                        >
                          <BookOpen
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Read official copy
                          <ExternalLink
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span className="rounded-xl border border-ed-rule bg-ed-paper-2 px-3 py-2 text-xs text-ed-ink-4">
                          No online copy yet
                        </span>
                      )}
                      {record.download && (
                        <a
                          href={record.download}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper px-3.5 py-2 text-xs font-semibold text-ed-navy no-underline transition-colors hover:border-ed-navy hover:bg-ed-navy-tint"
                        >
                          <Download
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Download PDF
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label={t('legislation.pagination')}
            className="mt-8 flex flex-wrap items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-ed-rule px-4 py-2 text-sm font-semibold text-ed-navy disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-ed-paper-2"
            >
              <ChevronLeft className="h-4 w-4" /> {t('legislation.previous')}
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {pageWindow(currentPage, totalPages).map(number => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  aria-current={number === currentPage ? 'page' : undefined}
                  className={`h-9 min-w-9 cursor-pointer rounded-lg border px-2 text-sm font-semibold ${
                    number === currentPage
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {number}
                </button>
              ))}
              <span className="ml-1 text-xs text-ed-ink-4">
                {t('legislation.of')} {totalPages}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-ed-rule px-4 py-2 text-sm font-semibold text-ed-navy disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-ed-paper-2"
            >
              {t('legislation.next')} <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}

        {/* Source & Council Footer Strip */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/70 px-6 py-5 text-sm text-ed-ink-2 lg:col-span-7">
            <div>
              <p className="font-semibold text-ed-ink">
                Where these records come from
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ed-ink-3">
                Titles and links come directly from the official City of Bogo
                website (checked December 2025).
              </p>
            </div>
            <a
              href={copy.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ed-navy hover:underline"
            >
              Official {copy.plural.toLowerCase()} page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <Link
            to="/government/departments/legislative"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper px-6 py-5 text-ed-ink no-underline transition-colors hover:border-ed-navy lg:col-span-5"
          >
            <div className="flex items-center gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ed-ink group-hover:text-ed-navy">
                  Meet the Bogo City Council
                </p>
                <p className="text-xs text-ed-ink-3">
                  See the Vice Mayor &amp; councilors who pass these laws
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ed-navy" />
          </Link>
        </div>
      </Section>
    </main>
  );
}
