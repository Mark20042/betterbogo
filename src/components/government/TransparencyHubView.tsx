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

  return (
    <>
      <SEO
        title="Transparency Documents & Budget Hub — City of Bogo, Cebu"
        description="Verified public finance, national budget portal (FY 2020–2027), BAC procurement, LGSF utilization, Sangguniang Panlungsod legislation, Citizen’s Charter, and DILG Full Disclosure Policy tracker for Bogo City, Cebu."
        keywords="Bogo City transparency, Bogo City budget, DILG Full Disclosure Policy Bogo, Bogo BAC procurement, Bogo APP PMR, LGSF Bogo Cebu, BetterBogo budget portal"
      />

      {/* Masthead Band */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">
              City of Bogo, Cebu · Public Finance &amp; Accountability
            </span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              Transparency Documents &amp; Budget Hub
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              One civic index of Bogo City’s public money, procurement notices,
              grant reports, local laws, and mandatory DILG Full Disclosure
              records — separating national GAA allocations from local city
              finances and flagging what is not yet posted online.
            </p>
          </div>
        </Container>
      </section>

      {/* Section 01: Featured National Budget Transparency Portal + Local Fiscal Snapshot */}
      <Section id="budget-transparency">
        <SectionHeader
          index="01"
          label="National & Local Budget Transparency"
          title="Follow public money in Bogo City"
          description="National government projects in Bogo City live in our dedicated Budget Transparency Portal (synced with the live BetterGov.ph Budget API), separate from the City Government’s own local LGU budget."
          action={
            <a
              href={BUDGET_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ed-navy px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink"
            >
              Open Bogo Budget Portal
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        {/* Featured 3-up National Budget Panel */}
        <div className="overflow-hidden rounded-2xl border border-ed-rule-strong bg-ed-rule grid grid-cols-1 gap-px lg:grid-cols-3">
          {BUDGET_PORTAL_LINKS.map((item, idx) => {
            const featured = idx === 0;
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between p-6 no-underline transition-colors md:p-7 ${
                  featured
                    ? 'bg-ed-navy-ink text-white hover:bg-ed-navy-2'
                    : 'bg-ed-paper text-ed-ink hover:bg-ed-paper-2'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`eyebrow ${
                        featured ? 'text-ed-stone' : 'text-ed-navy'
                      }`}
                    >
                      {item.eyebrow}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                        featured
                          ? 'border-white/30 text-white group-hover:border-white group-hover:bg-white group-hover:text-ed-navy-ink'
                          : 'border-ed-rule-strong text-ed-ink-3 group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3
                    className={`mt-3 font-display text-xl font-bold leading-snug ${
                      featured ? 'text-white' : 'text-ed-ink'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] ${
                      featured ? 'text-ed-moss' : 'text-ed-navy'
                    }`}
                  >
                    {item.metric}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      featured ? 'text-white/80' : 'text-ed-ink-2'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold ${
                    featured ? 'text-ed-stone' : 'text-ed-navy'
                  }`}
                >
                  <span>betterbogo-budget.vercel.app</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>

        {/* National vs. Local Budget Explanation + Local Fiscal Snapshot */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-ed-rule bg-ed-paper-2/70 p-6 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Landmark className="h-4 w-4 text-ed-navy" aria-hidden="true" />
              <span className="eyebrow text-ed-navy">
                National vs. Local Budget
              </span>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-ed-ink">
              Two separate budgets fund Bogo City
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ed-ink-2">
              <li>
                <strong className="text-ed-ink">
                  National Budget (GAA / NEP):
                </strong>{' '}
                DPWH roads, farm-to-market roads, and national agency projects
                implemented in Bogo City. Tracked line by line on{' '}
                <a
                  href={BUDGET_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  betterbogo-budget.vercel.app
                </a>
                .
              </li>
              <li>
                <strong className="text-ed-ink">Local LGU City Budget:</strong>{' '}
                City Hall’s own Annual Budget Ordinance, Statement of Receipts
                &amp; Expenditures (SRE), and Annual Investment Program (AIP),
                funded by local taxes and the National Tax Allotment (NTA).
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="eyebrow text-ed-navy">
                  Local City Fiscal Snapshot
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-ed-ink">
                  Verified City of Bogo headline figures
                </h3>
              </div>
              <Link
                to="/city-data"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy hover:underline"
              >
                All city statistics
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {LOCAL_FISCAL_SNAPSHOT.map(stat => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-ed-rule bg-ed-paper-2/60 p-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ed-ink-3">
                    {stat.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-bold text-ed-ink">
                    {stat.value}
                  </dd>
                  <p className="mt-1 text-xs text-ed-ink-4">
                    {stat.period} · {stat.source}
                  </p>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ed-rule pt-4 text-xs text-ed-ink-2">
              <span className="font-semibold text-ed-ink">
                Full LGU fiscal filings:
              </span>
              <a
                href="https://blgf.gov.ph/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ed-navy hover:underline"
              >
                BLGF eSRE <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://fdpp.dilg.gov.ph/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ed-navy hover:underline"
              >
                DILG FDPP (Budget &amp; AIP){' '}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://www.coa.gov.ph/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ed-navy hover:underline"
              >
                COA Audit Reports <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 02: Searchable & Filterable Document Directory */}
      <Section id="document-directory" tone="tint">
        <SectionHeader
          index="02"
          label="Verified Public Records Directory"
          title="Procurement, grants, legislation & service standards"
          description="Every entry below was verified directly against official City of Bogo pages (cityofbogocebu.gov.ph), national registries, or BetterBogo’s own structured archives."
        />

        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
            />
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search APP, PMR, LGSF, ordinances, COA, PhilGEPS..."
              aria-label="Search transparency documents"
              className="w-full rounded-xl border border-ed-rule bg-ed-paper py-2.5 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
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
            aria-label="Filter documents by category"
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
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={isActive ? 'text-white/80' : 'text-ed-ink-4'}
                  >
                    ({categoryCounts[category] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-ed-ink-4">
            Showing {filteredDocs.length} of {TRANSPARENCY_DOCUMENTS.length}{' '}
            verified records
          </p>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-8 text-center">
            <p className="font-display text-lg font-semibold text-ed-ink">
              No matching transparency records found
            </p>
            <p className="mt-1 text-sm text-ed-ink-2">
              Try a different keyword (like APP, LGSF, ordinance, or COA) or
              reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 rounded-xl border border-ed-navy px-4 py-2 text-sm font-semibold text-ed-navy hover:bg-ed-paper-2"
            >
              Reset filters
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

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-ed-ink transition-colors group-hover:text-ed-navy">
                    {doc.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ed-ink-2">
                    {doc.description}
                  </p>

                  <div className="mt-4 space-y-1 border-t border-ed-rule pt-3 text-xs text-ed-ink-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium text-ed-ink-3">
                        {doc.issuingOffice}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-ed-navy">
                        {doc.latestVerified}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="truncate">{doc.coverage}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-ed-navy">
                        {doc.external ? 'Open' : 'View'}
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

      {/* Section 03: DILG Full Disclosure Policy (FDP) Tracker */}
      <Section id="fdp-tracker">
        <SectionHeader
          index="03"
          label="DILG Full Disclosure Policy (FDP)"
          title="14 mandatory LGU disclosure tracker"
          description="Under the DILG Full Disclosure Policy, Philippine cities must publish 14 core budget, financial, and procurement documents in public places, on the city website, and on the DILG FDPP portal."
        />

        {/* Honest audit banner + counts */}
        <div className="mb-8 rounded-2xl border border-ed-rule-strong bg-ed-paper-2 p-5 md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-ed-navy">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="eyebrow text-ed-navy">
                  Verification Note · December 2026
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                As of December 2026, the City of Bogo’s{' '}
                <a
                  href="https://cityofbogocebu.gov.ph/full-disclosure-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  /full-disclosure-policy/
                </a>{' '}
                and{' '}
                <a
                  href="https://cityofbogocebu.gov.ph/transparency-seal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  /transparency-seal/
                </a>{' '}
                pages display only placeholder banner images with no uploaded
                PDFs. Procurement (BAC), LGSF reports, legislation, and
                Citizen’s Charter pages are actively maintained on separate URLs
                indexed above.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-ed-rule bg-ed-paper px-4 py-3">
                <div className="font-display text-2xl font-bold text-ed-navy">
                  {fdpSummary.published}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-ed-ink-3">
                  On City Site
                </div>
              </div>
              <div className="rounded-xl border border-ed-rule bg-ed-paper px-4 py-3">
                <div className="font-display text-2xl font-bold text-ed-ink">
                  {fdpSummary.national}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-ed-ink-3">
                  National Portal
                </div>
              </div>
              <div className="rounded-xl border border-ed-rule bg-ed-paper px-4 py-3">
                <div className="font-display text-2xl font-bold text-ed-gold">
                  {fdpSummary.missing}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-ed-ink-3">
                  Not on City Site
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 14-item FDP table */}
        <div className="overflow-x-auto rounded-2xl border border-ed-rule bg-ed-paper">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ed-rule-strong bg-ed-paper-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ed-ink-3">
                <th className="px-4 py-3.5 font-semibold">#</th>
                <th className="px-4 py-3.5 font-semibold">
                  Mandatory Document
                </th>
                <th className="px-4 py-3.5 font-semibold">Cycle</th>
                <th className="px-4 py-3.5 font-semibold">
                  Availability Status
                </th>
                <th className="px-4 py-3.5 font-semibold">Where to Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ed-rule">
              {FDP_CHECKLIST.map(item => (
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
                    <p className="mt-1 text-xs leading-relaxed text-ed-ink-3">
                      {item.notes}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-ed-ink-3">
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

        {/* How to Request Missing Documents */}
        <div className="mt-10 rounded-2xl border border-ed-rule bg-ed-paper-2/60 p-6 md:p-8">
          <span className="eyebrow text-ed-navy">Right to Information</span>
          <h3 className="mt-2 font-display text-2xl font-bold text-ed-ink">
            Need a document that isn’t posted online yet?
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ed-ink-2">
            Under the 1987 Constitution (Art. III, Sec. 7) and the Local
            Government Code, residents can inspect public LGU budget and
            financial records. Request local city records directly from the
            responsible City Hall office (City Budget Office, City Accountant,
            or City Treasurer), or file an online request through{' '}
            <a
              href="https://www.foi.gov.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ed-navy underline underline-offset-4"
            >
              foi.gov.ph
            </a>{' '}
            for national agency records (DILG, DBM, BLGF, DPWH).
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <LinkCard
              to="/government/departments/department-heads"
              eyebrow="City Hall Contacts"
              title="43 Department & Office Heads"
              description="Look up direct trunklines for the City Budget Office, City Accountant, City Treasurer, and CPDO."
              icon={<Building2 className="h-5 w-5" />}
            />
            <LinkCard
              to="/government/guides-and-regulations/ordinances"
              eyebrow="Local Legislation"
              title="City Ordinances & Resolutions"
              description="Browse enacted Sangguniang Panlungsod ordinances and resolutions with official PDF links."
              icon={<FileText className="h-5 w-5" />}
            />
            <LinkCard
              to="/services/charter"
              eyebrow="Frontline Standards"
              title="Citizen’s Charter"
              description="Check documentary requirements, official fees, and processing times before transacting at City Hall."
              icon={<ShieldCheck className="h-5 w-5" />}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
