import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe,
  Landmark,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import LinkCard from '../ui/LinkCard';
import SEO from '../SEO';
import {
  BUDGET_PORTAL_LINKS,
  BUDGET_PORTAL_URL,
  FDP_CHECKLIST,
  LOCAL_FISCAL_SNAPSHOT,
  TRANSPARENCY_CATEGORIES,
  TRANSPARENCY_DOCUMENTS,
  type FdpStatus,
  type TransparencyCategory,
} from '../../data/bogoTransparency';

function FdpStatusBadge({
  status,
  label,
}: {
  status: FdpStatus;
  label: string;
}) {
  if (status === 'published') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-ed-sage/40 bg-ed-navy-tint px-2.5 py-1 text-xs font-semibold text-ed-navy">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {label}
      </span>
    );
  }
  if (status === 'national') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-ed-rule-strong bg-ed-paper-2 px-2.5 py-1 text-xs font-semibold text-ed-ink-2">
        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-ed-gold/35 bg-[#fbf7eb] px-2.5 py-1 text-xs font-semibold text-ed-gold">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}

export default function TransparencyHubView() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    TransparencyCategory | 'All'
  >('All');
  const [fdpFilter, setFdpFilter] = useState<FdpStatus | 'all'>('all');

  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('categories.transparency-documents.name'),
      href: '/government/transparency-documents',
    },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: TRANSPARENCY_DOCUMENTS.length,
    };
    for (const doc of TRANSPARENCY_DOCUMENTS) {
      counts[doc.category] = (counts[doc.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRANSPARENCY_DOCUMENTS.filter(doc => {
      if (activeCategory !== 'All' && doc.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        doc.title,
        doc.category,
        doc.issuingOffice,
        doc.coverage,
        doc.description,
        doc.format,
        doc.keywords ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  const fdpSummary = useMemo(() => {
    let published = 0;
    let national = 0;
    let missing = 0;
    for (const item of FDP_CHECKLIST) {
      if (item.status === 'published') published += 1;
      else if (item.status === 'national') national += 1;
      else missing += 1;
    }
    return { published, national, missing };
  }, []);

  const filteredFdp = useMemo(() => {
    if (fdpFilter === 'all') return FDP_CHECKLIST;
    return FDP_CHECKLIST.filter(item => item.status === fdpFilter);
  }, [fdpFilter]);

  const totalFdp = FDP_CHECKLIST.length;
  const publishedPct = (fdpSummary.published / totalFdp) * 100;
  const nationalPct = (fdpSummary.national / totalFdp) * 100;
  const missingPct = (fdpSummary.missing / totalFdp) * 100;

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title="Transparency Documents & Public Money — City of Bogo, Cebu"
        description="See how public money is spent in Bogo City: national projects (2020–2027), city bidding and purchases, grants, local ordinances, City Hall guides, and the 14 reports required by law."
        keywords="Bogo City transparency, Bogo City budget, DILG Full Disclosure Policy Bogo, Bogo BAC procurement, Bogo APP PMR, LGSF Bogo Cebu, BetterBogo budget portal"
      />

      {/* Masthead Band with At-a-Glance Summary Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                City of Bogo, Cebu · Open Public Records
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                Public Money &amp; City Records
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                See where public funds go in Bogo City — from national roads and
                city purchases to local laws and the 14 reports every city is
                required by law to share online.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <a
                href={BUDGET_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  2026 National Projects
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-moss">
                  ₱1.49B{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    (85 projects)
                  </span>
                </dd>
              </a>
              <a
                href="#budget-transparency"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  2024 City Income
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  ₱835.2M
                </dd>
              </a>
              <a
                href="#document-directory"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Verified Links
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {TRANSPARENCY_DOCUMENTS.length} records
                </dd>
              </a>
              <a
                href="#fdp-tracker"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Required Reports Online
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {fdpSummary.published} of {totalFdp}{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    on city site
                  </span>
                </dd>
              </a>
            </dl>
          </div>
        </Container>
      </section>

      {/* Section 01: Follow the Money — Bento Layout */}
      <Section id="budget-transparency">
        <SectionHeader
          index="01"
          label="Follow the money"
          title="Two separate budgets fund Bogo City"
          description="Major national roads and bridges are funded by the national government in Manila, while everyday city services are paid for by City Hall. Here is where you can check both."
          action={
            <a
              href={BUDGET_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-ed-navy px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink"
            >
              Open Bogo Budget Tracker
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        {/* Asymmetric 12-column Bento: National Budget (7 cols) + Local City Hall Budget (5 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* National Budget Featured Bento Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-white sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-ed-moss/40 bg-ed-moss/15 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ed-moss">
                  <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                  National Government Money
                </span>
                <span className="font-mono text-[11px] text-white/65">
                  betterbogo-budget.vercel.app
                </span>
              </div>

              <h3 className="mt-4 font-display text-[clamp(22px,2.6vw,30px)] font-bold leading-tight tracking-[-0.015em] text-white">
                Roads, bridges &amp; national projects in Bogo
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/80">
                Track projects funded by national agencies (like DPWH and the
                Department of Agriculture) in Bogo City and Cebu’s 4th District.
                We double-checked the list and removed 35 projects from other
                places also named “Bogo” so you only see ours.
              </p>

              {/* 3 quick cards inside the National Budget Bento */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {BUDGET_PORTAL_LINKS.map(item => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-4 text-white no-underline transition-colors hover:border-ed-moss/60 hover:bg-white/10"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="eyebrow text-[10px] text-ed-stone">
                          {item.eyebrow}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ed-moss"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 font-display text-base font-semibold leading-snug text-white">
                        {item.title}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] font-medium text-ed-moss">
                        {item.metric}
                      </p>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Local City Hall Budget Bento Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-rule border-t-4 border-t-ed-navy bg-ed-paper p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow text-ed-navy">
                  City Hall’s Own Budget
                </span>
                <Link
                  to="/city-data"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                >
                  More city facts
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                Local city money &amp; property
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Funded by local business permits, real property taxes, market
                fees, and Bogo’s regular share of national taxes.
              </p>

              <dl className="mt-5 space-y-3">
                {LOCAL_FISCAL_SNAPSHOT.map(stat => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-4 rounded-xl border border-ed-rule bg-ed-paper-2/70 px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <dt className="font-display text-sm font-semibold text-ed-ink">
                        {stat.label}
                      </dt>
                      <dd className="mt-0.5 text-xs text-ed-ink-3">
                        {stat.plainNote}
                      </dd>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-display text-xl font-bold tabular-nums text-ed-navy">
                        {stat.value}
                      </div>
                      <div className="font-mono text-[11px] text-ed-ink-4">
                        {stat.period}
                      </div>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border-t border-ed-rule pt-4">
              <p className="text-xs font-semibold text-ed-ink">
                Check full official city finance filings:
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                <a
                  href="https://fdpp.dilg.gov.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ed-navy hover:underline"
                >
                  City Budget &amp; Plans (DILG)
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://blgf.gov.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ed-navy hover:underline"
                >
                  Income &amp; Spending (BLGF)
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://www.coa.gov.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-ed-navy hover:underline"
                >
                  Audit Reports (COA)
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 02: Searchable Official Records Directory */}
      <Section id="document-directory" tone="tint">
        <SectionHeader
          index="02"
          label="Official records"
          title="City spending, bidding, laws & service guides"
          description="Every link below was checked directly on the official City of Bogo website (cityofbogocebu.gov.ph), national government websites, or BetterBogo. Pick a topic or search by keyword."
        />

        <div className="mb-8 space-y-4">
          <div className="relative max-w-lg">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
            />
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search for roads, bidding, grants, ordinances, audits, or fees…"
              aria-label="Search public records"
              className="w-full rounded-xl border border-ed-rule bg-ed-paper py-3 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ed-ink-4 hover:text-ed-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter records by topic"
          >
            {(['All', ...TRANSPARENCY_CATEGORIES] as const).map(category => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {category === 'All' ? 'All topics' : category}{' '}
                  <span
                    className={isActive ? 'text-white/80' : 'text-ed-ink-4'}
                  >
                    ({categoryCounts[category] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-ed-ink-3">
            Showing{' '}
            <strong className="text-ed-ink">{filteredDocs.length}</strong> of{' '}
            {TRANSPARENCY_DOCUMENTS.length} verified links
          </p>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-8 text-center">
            <p className="font-display text-lg font-semibold text-ed-ink">
              No matching records found
            </p>
            <p className="mt-1 text-sm text-ed-ink-2">
              Try a simpler word (like roads, bidding, grants, laws, or audits)
              or show all topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 cursor-pointer rounded-xl border border-ed-navy px-4 py-2 text-sm font-semibold text-ed-navy hover:bg-ed-paper-2"
            >
              Show all records
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map(doc => {
              const cardBody = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span className="eyebrow text-ed-navy">{doc.category}</span>
                    <span className="shrink-0 rounded-full border border-ed-rule bg-ed-paper-2 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ed-ink-3">
                      {doc.format}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ed-ink transition-colors group-hover:text-ed-navy">
                    {doc.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ed-ink-2">
                    {doc.description}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-ed-rule pt-3 text-xs text-ed-ink-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium text-ed-ink-2">
                        {doc.issuingOffice}
                      </span>
                      <span className="shrink-0 font-medium text-ed-navy">
                        {doc.latestVerified}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="truncate text-ed-ink-4">
                        {doc.coverage}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-ed-navy">
                        {doc.external ? 'Open page' : 'View here'}
                        {doc.external ? (
                          <ExternalLink className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </div>
                </>
              );

              const cardClass =
                'group flex h-full flex-col rounded-2xl border border-ed-rule bg-ed-paper p-5 text-ed-ink no-underline shadow-[0_1px_2px_rgba(27,42,34,0.05)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-ed-rule-strong hover:shadow-[0_18px_32px_-24px_rgba(27,42,34,0.45)]';

              return doc.external ? (
                <a
                  key={doc.id}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {cardBody}
                </a>
              ) : (
                <Link key={doc.id} to={doc.href} className={cardClass}>
                  {cardBody}
                </Link>
              );
            })}
          </div>
        )}
      </Section>

      {/* Section 03: 14 Reports Required by Law (Interactive Checklist) */}
      <Section id="fdp-tracker">
        <SectionHeader
          index="03"
          label="Required by law"
          title="14 reports every city must share with the public"
          description="Under national transparency rules (DILG Full Disclosure Policy), every Philippine city must post these 14 budget, spending, and bidding reports where residents can check them."
        />

        {/* Visual Progress + Clickable Status Filter Cards */}
        <div className="mb-8 rounded-2xl border border-ed-rule-strong bg-ed-paper-2 p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-ed-navy">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="eyebrow text-ed-navy">
                  Checked December 2026
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Right now, the City of Bogo’s{' '}
                <a
                  href="https://cityofbogocebu.gov.ph/full-disclosure-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  Full Disclosure
                </a>{' '}
                and{' '}
                <a
                  href="https://cityofbogocebu.gov.ph/transparency-seal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  Transparency Seal
                </a>{' '}
                pages only show banner images with no uploaded files. However,
                the city regularly posts its Bidding, Grants, Ordinances, and
                Citizen’s Charter on separate pages linked above.
              </p>

              {/* Simple stacked progress bar */}
              <div className="mt-4">
                <div
                  className="flex h-2.5 overflow-hidden rounded-full bg-ed-rule"
                  aria-label={`${fdpSummary.published} on city website, ${fdpSummary.national} on national websites, ${fdpSummary.missing} not yet posted on city site`}
                >
                  <div
                    className="h-full bg-ed-navy"
                    style={{ width: `${publishedPct}%` }}
                  />
                  <div
                    className="h-full bg-ed-moss"
                    style={{ width: `${nationalPct}%` }}
                  />
                  <div
                    className="h-full bg-ed-gold/75"
                    style={{ width: `${missingPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive status filter tiles */}
            <div
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6"
              role="tablist"
              aria-label="Filter required reports by status"
            >
              {(
                [
                  {
                    key: 'all',
                    count: totalFdp,
                    label: 'All Reports',
                    accent: 'text-ed-ink',
                  },
                  {
                    key: 'published',
                    count: fdpSummary.published,
                    label: 'On City Site',
                    accent: 'text-ed-navy',
                  },
                  {
                    key: 'national',
                    count: fdpSummary.national,
                    label: 'National Site',
                    accent: 'text-ed-ink-2',
                  },
                  {
                    key: 'missing',
                    count: fdpSummary.missing,
                    label: 'Not Posted Yet',
                    accent: 'text-ed-gold',
                  },
                ] as const
              ).map(tile => {
                const isActive = fdpFilter === tile.key;
                return (
                  <button
                    key={tile.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFdpFilter(tile.key)}
                    className={`cursor-pointer rounded-2xl border px-3 py-3.5 text-center transition-colors ${
                      isActive
                        ? 'border-ed-navy bg-ed-navy text-white'
                        : 'border-ed-rule bg-ed-paper hover:border-ed-navy'
                    }`}
                  >
                    <div
                      className={`font-display text-2xl font-bold ${
                        isActive ? 'text-white' : tile.accent
                      }`}
                    >
                      {tile.count}
                    </div>
                    <div
                      className={`mt-0.5 text-xs font-medium ${
                        isActive ? 'text-white/85' : 'text-ed-ink-3'
                      }`}
                    >
                      {tile.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 14-item Plain-English Checklist */}
        <div className="overflow-x-auto rounded-2xl border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ed-rule-strong bg-ed-paper-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ed-ink-3">
                <th className="px-4 py-3.5">#</th>
                <th className="px-4 py-3.5">Report &amp; What It Shows</th>
                <th className="px-4 py-3.5">How Often</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Where to Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ed-rule">
              {filteredFdp.map(item => (
                <tr
                  key={item.number}
                  className="align-top hover:bg-ed-paper-2/40"
                >
                  <td className="px-4 py-4 font-mono text-xs font-semibold text-ed-ink-4">
                    {item.number}
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-semibold text-ed-ink">
                      {item.document}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                      {item.plainSummary}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ed-ink-4">
                      {item.notes}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-xs text-ed-ink-3">
                    {item.frequency}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <FdpStatusBadge
                      status={item.status}
                      label={item.statusLabel}
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy hover:underline"
                      >
                        {item.whereToCheck}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy hover:underline"
                      >
                        {item.whereToCheck}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Plain-Language Right to Ask Box */}
        <div className="mt-10 rounded-2xl border border-ed-rule bg-ed-paper-2/70 p-6 md:p-8">
          <span className="eyebrow text-ed-navy">Your Right to Know</span>
          <h3 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            Can’t find a report online? You have the right to ask.
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ed-ink-2">
            Every resident has the legal right to check public city budgets and
            spending records. You can call or visit the City Budget Office, City
            Accountant, or City Treasurer at City Hall — or send an online
            request through{' '}
            <a
              href="https://www.foi.gov.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ed-navy underline underline-offset-4"
            >
              foi.gov.ph
            </a>{' '}
            for national agency records (DILG, DBM, BLGF, or DPWH).
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <LinkCard
              to="/government/departments/department-heads"
              eyebrow="City Hall Contacts"
              title="43 Department & Office Heads"
              description="Find direct phone numbers for the City Budget Office, City Accountant, City Treasurer, and Planning Office."
              icon={<Building2 className="h-5 w-5" />}
            />
            <LinkCard
              to="/government/guides-and-regulations/ordinances"
              eyebrow="Local Laws"
              title="City Ordinances & Resolutions"
              description="Search laws and resolutions passed by the City Council with official document links."
              icon={<FileText className="h-5 w-5" />}
            />
            <LinkCard
              to="/services/charter"
              eyebrow="Before You Visit"
              title="City Hall Service Guide"
              description="Check what documents to bring, exact fees, and processing times before going to City Hall."
              icon={<ShieldCheck className="h-5 w-5" />}
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
