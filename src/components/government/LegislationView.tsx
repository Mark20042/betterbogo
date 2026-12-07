import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Search,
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

const PAGE_SIZE = 25;

export type LegislationKind = 'ordinances' | 'resolutions';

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

function pageWindow(current: number, total: number): number[] {
  const first = Math.max(1, Math.min(current - 2, total - 4));
  const pages: number[] = [];
  for (let i = first; i <= Math.min(total, first + 4); i += 1) pages.push(i);
  return pages;
}

export default function LegislationView({ kind }: { kind: LegislationKind }) {
  const { t } = useTranslation();
  const copy = {
    ...COPY_META[kind],
    plural: t(`legislation.${kind}.plural`),
    singular: t(`legislation.${kind}.singular`),
    description: t(`legislation.${kind}.description`),
  };
  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('categories.guides-and-regulations.name'),
      href: '/government/guides-and-regulations',
    },
  ];
  const records: LegislativeRecord[] =
    kind === 'ordinances' ? ORDINANCES : RESOLUTIONS;

  const [query, setQuery] = useState('');
  const [year, setYear] = useState('All');
  const [page, setPage] = useState(1);

  const years = useMemo(() => {
    const found = new Set(records.map(record => record.year));
    return [...found].sort((a, b) => b.localeCompare(a));
  }, [records]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter(record => {
      if (year !== 'All' && record.year !== year) return false;
      if (!q) return true;
      return `${record.no} ${record.title}`.toLowerCase().includes(q);
    });
  }, [records, query, year]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const resetPage = () => setPage(1);

  return (
    <>
      <SEO
        title={`${copy.plural} — City of Bogo, Cebu`}
        description={`${copy.description} ${records.length} ${copy.plural.toLowerCase()} listed.`}
        keywords={copy.keywords}
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs
            className="mb-8"
            items={[...breadcrumbs, { label: copy.plural }]}
            onBand
          />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">
              Sangguniang Panlungsod · {records.length} {copy.plural}
            </span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {copy.plural}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {copy.description}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-wrap gap-2" role="tablist">
          {(['ordinances', 'resolutions'] as const).map(item => {
            const isActive = item === kind;
            return (
              <Link
                key={item}
                to={`/government/guides-and-regulations/${item}`}
                role="tab"
                aria-selected={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {t(`legislation.${item}.plural`)}{' '}
                <span className={isActive ? 'text-white/80' : 'text-ed-ink-4'}>
                  (
                  {item === 'ordinances'
                    ? ORDINANCES.length
                    : RESOLUTIONS.length}
                  )
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mb-6 space-y-4">
          <div className="relative max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
            />
            <input
              type="search"
              value={query}
              onChange={event => {
                setQuery(event.target.value);
                resetPage();
              }}
              placeholder={t('legislation.searchPlaceholder', {
                kind: copy.plural.toLowerCase(),
              })}
              aria-label={t('legislation.searchAria', {
                kind: copy.plural.toLowerCase(),
              })}
              className="w-full rounded-xl border border-ed-rule bg-ed-paper py-2.5 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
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

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={t('legislation.filterAria')}
          >
            {['All', ...years].map(option => {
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
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {option === 'All' ? t('legislation.allYears') : option}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-ed-ink-4">
            {t('legislation.showing', {
              shown: filtered.length,
              total: records.length,
              kind: copy.plural.toLowerCase(),
            })}
            {filtered.length > PAGE_SIZE &&
              t('legislation.pageOf', {
                page: currentPage,
                pages: totalPages,
              })}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-8 text-center">
            <p className="font-display text-lg font-semibold text-ed-ink">
              {t('legislation.noResults', {
                kind: copy.plural.toLowerCase(),
              })}
            </p>
            <p className="mt-1 text-sm text-ed-ink-2">
              {t('legislation.noResultsHint')}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setYear('All');
                resetPage();
              }}
              className="mt-4 rounded-xl border border-ed-navy px-4 py-2 text-sm font-semibold text-ed-navy hover:bg-ed-paper-2"
            >
              {t('legislation.reset')}
            </button>
          </div>
        ) : (
          <ol className="divide-y divide-ed-rule overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper">
            {visible.map(record => (
              <li
                key={record.no}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ed-navy">
                    {record.no}
                  </span>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ed-ink max-md:text-sm">
                    {record.title}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs font-semibold sm:pl-6">
                  {record.preview ? (
                    <a
                      href={record.preview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ed-navy hover:underline"
                    >
                      {t('legislation.preview')}{' '}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-ed-ink-4">
                      {t('legislation.noDocument')}
                    </span>
                  )}
                  {record.download && (
                    <a
                      href={record.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ed-navy hover:underline"
                    >
                      {t('legislation.download')}{' '}
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        {totalPages > 1 && (
          <nav
            aria-label={t('legislation.pagination')}
            className="mt-8 flex flex-wrap items-center justify-between gap-4"
          >
            <button
              type="button"
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule px-3.5 py-2 text-sm font-semibold text-ed-navy disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-ed-paper-2"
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
                  className={`h-9 min-w-9 rounded-lg border px-2 text-sm font-semibold ${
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule px-3.5 py-2 text-sm font-semibold text-ed-navy disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-ed-paper-2"
            >
              {t('legislation.next')} <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/60 px-6 py-4 text-sm text-ed-ink-2">
          <span>{t('legislation.sourceNote')}</span>
          <a
            href={copy.source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
          >
            {t('legislation.officialList', {
              kind: copy.plural.toLowerCase(),
            })}{' '}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </Section>
    </>
  );
}
