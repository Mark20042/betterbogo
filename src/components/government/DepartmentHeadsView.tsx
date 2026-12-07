import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Phone, Search, X } from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SEO from '../SEO';
import {
  CITIZENS_CHARTER_SOURCE,
  DEPARTMENT_CLUSTERS,
  DEPARTMENT_HEADS,
  type DepartmentCluster,
} from '../../data/bogoOfficials';

function toTelHref(contact: string): string | null {
  const base = contact.replace(/\(local[^)]*\)/gi, '').trim();
  const digits = base.replace(/\D/g, '');
  if (digits.length < 7) return null;
  if (digits.startsWith('0')) {
    return `tel:+63${digits.slice(1)}`;
  }
  return `tel:${digits}`;
}

export default function DepartmentHeadsView() {
  const { t } = useTranslation();
  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('categories.departments.name'),
      href: '/government/departments',
    },
    {
      label: t('departmentHeads.title'),
      href: '/government/departments/department-heads',
    },
  ];
  const [query, setQuery] = useState('');
  const [activeCluster, setActiveCluster] = useState<DepartmentCluster | 'All'>(
    'All'
  );

  const clusterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: DEPARTMENT_HEADS.length };
    for (const head of DEPARTMENT_HEADS) {
      counts[head.cluster] = (counts[head.cluster] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredHeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEPARTMENT_HEADS.filter(head => {
      if (activeCluster !== 'All' && head.cluster !== activeCluster) {
        return false;
      }
      if (!q) return true;
      const haystack = [head.office, head.name, head.cluster, ...head.contacts]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCluster, query]);

  return (
    <>
      <SEO
        title="Department & Office Heads — City of Bogo, Cebu"
        description={`Directory of all ${DEPARTMENT_HEADS.length} City of Bogo department heads, office chiefs, and unit administrators with official portraits and phone numbers from the Citizen's Charter.`}
        keywords="Bogo City department heads, Bogo City Hall offices, City Treasurer Bogo, City Engineer Bogo, City Health Officer Bogo, Bogo Citizen's Charter"
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">
              {t('departmentHeads.eyebrow', {
                count: DEPARTMENT_HEADS.length,
              })}
            </span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('departmentHeads.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {t('departmentHeads.intro')}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
            />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t('departmentHeads.searchPlaceholder')}
              aria-label={t('departmentHeads.searchAria')}
              className="w-full rounded-xl border border-ed-rule bg-ed-paper py-2.5 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('departmentHeads.clearSearch')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ed-ink-4 hover:text-ed-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={t('departmentHeads.filterAria')}
          >
            {(['All', ...DEPARTMENT_CLUSTERS] as const).map(cluster => {
              const isActive = activeCluster === cluster;
              return (
                <button
                  key={cluster}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCluster(cluster)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {cluster === 'All' ? t('departmentHeads.all') : cluster}{' '}
                  <span
                    className={isActive ? 'text-white/80' : 'text-ed-ink-4'}
                  >
                    ({clusterCounts[cluster] ?? 0})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-ed-ink-4">
            {t('departmentHeads.showing', {
              shown: filteredHeads.length,
              total: DEPARTMENT_HEADS.length,
            })}
          </p>
        </div>

        {filteredHeads.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-8 text-center">
            <p className="font-display text-lg font-semibold text-ed-ink">
              {t('departmentHeads.noResults')}
            </p>
            <p className="mt-1 text-sm text-ed-ink-2">
              {t('departmentHeads.noResultsHint')}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCluster('All');
              }}
              className="mt-4 rounded-xl border border-ed-navy px-4 py-2 text-sm font-semibold text-ed-navy hover:bg-ed-paper-2"
            >
              {t('departmentHeads.reset')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredHeads.map(head => (
              <article
                key={head.slug}
                className="flex h-full flex-col rounded-2xl border border-ed-rule bg-ed-paper p-5"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={head.image}
                    alt={`${head.name}, ${head.office}`}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-full border border-ed-rule bg-ed-paper-2 object-cover"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ed-navy">
                      {head.office}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-semibold leading-snug text-ed-ink">
                      {head.name}
                    </h2>
                    <p className="mt-1 text-xs text-ed-ink-4">{head.cluster}</p>
                  </div>
                </div>

                {head.contacts.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-ed-rule pt-3 text-xs text-ed-ink-2">
                    {head.contacts.map(contact => {
                      const tel = toTelHref(contact);
                      return tel ? (
                        <a
                          key={contact}
                          href={tel}
                          className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          <span>{contact}</span>
                        </a>
                      ) : (
                        <span
                          key={contact}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Phone className="h-3.5 w-3.5 shrink-0 text-ed-ink-4" />
                          <span>{contact}</span>
                        </span>
                      );
                    })}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/60 px-6 py-4 text-sm text-ed-ink-2">
          <span>{t('departmentHeads.sourceNote')}</span>
          <div className="flex flex-wrap gap-4">
            <a
              href={CITIZENS_CHARTER_SOURCE.posters.departmentHeads1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              Poster 1 <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={CITIZENS_CHARTER_SOURCE.posters.departmentHeads2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              Poster 2 <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={CITIZENS_CHARTER_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              {t('departmentHeads.charter')}{' '}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
