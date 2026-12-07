import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { serviceCategories } from '../../data/yamlLoader';
import {
  bogoServicesDirectory,
  normalizeCategorySlug,
  type BogoServiceEntry,
} from '../../data/bogoServicesDirectory';

interface ServicesDirectoryProps {
  /** Optional category slug from /services/:category path route */
  initialCategory?: string;
}

export default function ServicesDirectory({
  initialCategory,
}: ServicesDirectoryProps) {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const queryCategory = searchParams.get('category');
  const activeCategorySlug = normalizeCategorySlug(
    queryCategory ?? initialCategory
  );
  const activeSubcategory = searchParams.get('subcategory') ?? '';
  const activeQuery = searchParams.get('q') ?? '';
  const [searchInput, setSearchInput] = useState(activeQuery);

  const activeCategoryObj = useMemo(
    () => serviceCategories.categories.find(c => c.slug === activeCategorySlug),
    [activeCategorySlug]
  );

  // Category counts across the full directory
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of bogoServicesDirectory) {
      counts[entry.categorySlug] = (counts[entry.categorySlug] || 0) + 1;
    }
    return counts;
  }, []);

  // Subcategories for the currently selected category
  const activeSubcategories = useMemo(() => {
    if (!activeCategorySlug) return [];
    const map = new Map<string, number>();
    for (const entry of bogoServicesDirectory) {
      if (entry.categorySlug === activeCategorySlug) {
        map.set(entry.subcategory, (map.get(entry.subcategory) || 0) + 1);
      }
    }
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [activeCategorySlug]);

  // Filtered service entries
  const filteredServices = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    return bogoServicesDirectory.filter(entry => {
      if (activeCategorySlug && entry.categorySlug !== activeCategorySlug) {
        return false;
      }
      if (activeSubcategory && entry.subcategory !== activeSubcategory) {
        return false;
      }
      if (q) {
        const haystack = [
          entry.title,
          entry.description,
          entry.categoryName,
          entry.subcategory,
          entry.office,
          entry.note ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [activeCategorySlug, activeSubcategory, activeQuery]);

  const updateFilters = (next: {
    category?: string;
    subcategory?: string;
    q?: string;
  }) => {
    const params = new URLSearchParams();
    const cat =
      next.category !== undefined ? next.category : activeCategorySlug;
    const sub =
      next.subcategory !== undefined ? next.subcategory : activeSubcategory;
    const q = next.q !== undefined ? next.q : activeQuery;

    if (cat) params.set('category', cat);
    if (sub && cat) params.set('subcategory', sub);
    if (q.trim()) params.set('q', q.trim());

    if (initialCategory) {
      const qs = params.toString();
      navigate(qs ? `/services?${qs}` : '/services');
    } else {
      setSearchParams(params);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ q: searchInput });
  };

  const clearAllFilters = () => {
    setSearchInput('');
    if (initialCategory) {
      navigate('/services');
    } else {
      setSearchParams({});
    }
  };

  const hasActiveFilters = Boolean(
    activeCategorySlug || activeSubcategory || activeQuery.trim()
  );

  const heroTitle = activeCategoryObj
    ? t(`categories.${activeCategoryObj.slug}.name`, activeCategoryObj.category)
    : t('servicesDirectory.titleAll');

  const heroDescription = activeCategoryObj
    ? t('servicesDirectory.descriptionCategory', { category: heroTitle })
    : t('servicesDirectory.descriptionAll');

  return (
    <main className="min-h-screen flex-grow bg-ed-paper text-ed-ink">
      {/* Flat Hunter Green Hero Band with live search (BetterGov.ph pattern) */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <p className="eyebrow text-ed-stone">
            {t('servicesDirectory.eyebrow')}
          </p>
          <h1 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
            {heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:mt-2.5 max-md:text-[15px] max-md:leading-snug">
            {heroDescription}
          </p>

          <div className="mt-6 max-w-2xl max-md:mt-4">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-stretch border-[1.5px] border-ed-on-band bg-ed-paper max-md:flex-col"
            >
              <input
                type="search"
                value={searchInput}
                onChange={e => {
                  const val = e.target.value;
                  setSearchInput(val);
                  updateFilters({ q: val });
                }}
                placeholder={t('servicesDirectory.searchPlaceholder')}
                aria-label={t('servicesDirectory.searchAria')}
                className="min-w-0 flex-1 border-0 bg-transparent px-[18px] py-4 font-display text-lg text-ed-ink outline-none placeholder:italic placeholder:text-ed-ink-4 max-md:px-3.5 max-md:py-3 max-md:text-base"
              />
              <button
                type="submit"
                className="flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap border-0 bg-ed-navy-ink px-8 text-sm font-medium tracking-[0.04em] text-white transition-colors hover:bg-ed-ink max-md:px-5 max-md:py-3"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{t('servicesDirectory.search')}</span>
              </button>
            </form>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              to="/services/charter"
              className="inline-flex items-center gap-2.5 border-[1.5px] border-ed-on-band bg-ed-paper px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ed-ink no-underline transition-colors hover:bg-ed-on-band hover:text-ed-navy-2"
            >
              {t('servicesDirectory.charterLink')}
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ed-on-band/70">
              {t('servicesDirectory.charterNote')}
            </span>
          </div>
        </Container>
      </section>

      {/* Two-Column Directory: Sticky Sidebar + Broadsheet Results List */}
      <section id="services-results" className="scroll-mt-24 py-10 max-md:py-6">
        <Container>
          {/* Mobile refine button */}
          <div className="mb-6 md:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(open => !open)}
              aria-expanded={sidebarOpen}
              aria-controls="services-sidebar"
              className="inline-flex w-full items-center justify-between border border-ed-rule bg-ed-paper px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ed-ink"
            >
              <span>
                {t('servicesDirectory.refine')} ·{' '}
                {activeCategoryObj
                  ? t(
                      `categories.${activeCategoryObj.slug}.name`,
                      activeCategoryObj.category
                    )
                  : t('servicesDirectory.allCategories')}
              </span>
              {sidebarOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-[260px_1fr] gap-12 max-lg:gap-8 max-md:grid-cols-1 max-md:gap-6">
            {/* Sticky Left Sidebar */}
            <aside
              id="services-sidebar"
              aria-label={t('servicesDirectory.filterAria')}
              className={`border-t border-ed-ink pt-5 md:sticky md:top-[calc(var(--header-height,0px)+1.5rem)] md:block md:self-start max-md:pt-4 ${
                sidebarOpen ? 'block' : 'hidden'
              }`}
            >
              <div className="mb-4">
                <span className="eyebrow text-ed-ink-3">
                  {t('servicesDirectory.refine')}
                </span>
              </div>

              <div className="mb-6">
                <div className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ed-ink-2">
                  {t('servicesDirectory.category')}
                </div>
                <div className="flex flex-col">
                  <button
                    type="button"
                    aria-current={!activeCategorySlug ? 'true' : undefined}
                    onClick={() => {
                      updateFilters({ category: '', subcategory: '' });
                      setSidebarOpen(false);
                    }}
                    className={`flex cursor-pointer items-center justify-between gap-2 border-b border-ed-rule py-2 text-left text-sm transition-colors hover:text-ed-navy ${
                      !activeCategorySlug
                        ? 'font-semibold text-ed-ink'
                        : 'text-ed-ink-2'
                    }`}
                  >
                    <span>{t('servicesDirectory.allCategories')}</span>
                    <span className="font-mono text-[11px] text-ed-ink-4">
                      {bogoServicesDirectory.length}
                    </span>
                  </button>

                  {serviceCategories.categories.map(cat => {
                    const isSelected = cat.slug === activeCategorySlug;
                    const count = categoryCounts[cat.slug] || 0;
                    return (
                      <div key={cat.slug}>
                        <button
                          type="button"
                          aria-current={isSelected ? 'true' : undefined}
                          onClick={() => {
                            updateFilters({
                              category: cat.slug,
                              subcategory: '',
                            });
                            if (!isSelected) setSidebarOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 border-b border-ed-rule py-2 text-left text-sm transition-colors hover:text-ed-navy ${
                            isSelected
                              ? 'font-semibold text-ed-ink'
                              : 'text-ed-ink-2'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {t(`categories.${cat.slug}.name`, cat.category)}
                            {isSelected && activeSubcategories.length > 0 && (
                              <ChevronDown
                                className="h-3 w-3 rotate-180 opacity-70"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="font-mono text-[11px] text-ed-ink-4">
                            {count}
                          </span>
                        </button>

                        {isSelected && activeSubcategories.length > 0 && (
                          <div className="ml-3 mt-1 flex flex-col border-l border-ed-rule pl-3">
                            <button
                              type="button"
                              onClick={() => {
                                updateFilters({ subcategory: '' });
                                setSidebarOpen(false);
                              }}
                              className={`cursor-pointer py-1.5 text-left text-[13px] transition-colors hover:text-ed-navy ${
                                !activeSubcategory
                                  ? 'font-semibold text-ed-ink'
                                  : 'text-ed-ink-2'
                              }`}
                            >
                              {t('servicesDirectory.allOf', {
                                category: t(
                                  `categories.${cat.slug}.name`,
                                  cat.category
                                ),
                              })}
                            </button>
                            {activeSubcategories.map(sub => (
                              <button
                                key={sub.name}
                                type="button"
                                onClick={() => {
                                  updateFilters({ subcategory: sub.name });
                                  setSidebarOpen(false);
                                }}
                                className={`flex cursor-pointer items-center justify-between gap-2 py-1.5 text-left text-[13px] transition-colors hover:text-ed-navy ${
                                  activeSubcategory === sub.name
                                    ? 'font-semibold text-ed-ink'
                                    : 'text-ed-ink-2'
                                }`}
                              >
                                <span>{sub.name}</span>
                                <span className="font-mono text-[11px] text-ed-ink-4">
                                  {sub.count}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Results Column */}
            <div>
              <div className="flex items-center justify-between border-b border-ed-ink pb-3.5">
                <div className="font-mono text-xs uppercase tracking-[0.1em] text-ed-ink-2">
                  <strong className="text-sm text-ed-ink">
                    {filteredServices.length}
                  </strong>{' '}
                  {filteredServices.length === 1
                    ? t('servicesDirectory.result')
                    : t('servicesDirectory.results')}
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.1em] text-ed-navy no-underline transition-colors hover:text-ed-red"
                  >
                    {t('servicesDirectory.clearFilters')}
                  </button>
                )}
              </div>

              {filteredServices.length === 0 ? (
                <div className="border-b border-ed-rule py-14 text-center">
                  <p className="font-display text-xl font-semibold text-ed-ink">
                    {t('servicesDirectory.noResultsTitle')}
                  </p>
                  <p className="mt-2 text-sm text-ed-ink-2">
                    {t('servicesDirectory.noResultsHint')}
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-5 inline-flex cursor-pointer items-center border border-ed-navy bg-ed-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ed-navy-ink"
                  >
                    {t('servicesDirectory.clearFilters')}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-ed-rule" role="list">
                  {filteredServices.map(entry => (
                    <ServiceRow key={entry.id} entry={entry} />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

function ServiceRow({ entry }: { entry: BogoServiceEntry }) {
  const { t } = useTranslation();

  return (
    <li role="listitem">
      <Link
        to={entry.guidePath}
        className="group grid grid-cols-[1fr_220px] gap-6 py-7 text-ed-ink no-underline transition-colors hover:bg-ed-paper-2/50 max-lg:grid-cols-1 max-lg:gap-4 max-md:py-4"
      >
        <div>
          <div className="flex flex-wrap items-baseline gap-3 max-md:gap-2">
            <Badge variant="navy">{entry.categoryName}</Badge>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ed-ink-3">
              {entry.subcategory}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-[22px] font-semibold leading-tight tracking-[-0.005em] text-ed-ink group-hover:text-ed-navy max-md:mt-1.5 max-md:text-[18px]">
            {entry.title}
          </h3>

          <p className="mt-1.5 max-w-[640px] text-sm leading-relaxed text-ed-ink-2 max-md:mt-1 max-md:text-xs">
            {entry.description}
          </p>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ed-ink-3">
            {entry.office} · {entry.channel}
          </p>

          {(entry.duration || entry.fee) && (
            <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ed-ink-3">
              {entry.duration && (
                <span>
                  <strong className="font-semibold text-ed-ink-2">
                    {t('servicesDirectory.processingTime')}
                  </strong>{' '}
                  {entry.duration}
                </span>
              )}
              {entry.fee && (
                <span>
                  <strong className="font-semibold text-ed-ink-2">
                    {t('servicesDirectory.fees')}
                  </strong>{' '}
                  {entry.fee.length <= 60
                    ? entry.fee
                    : t('servicesDirectory.feesInStandard')}
                </span>
              )}
            </p>
          )}

          {entry.note && (
            <p className="mt-2 max-w-[640px] text-xs leading-normal text-ed-ink-3">
              <strong className="text-ed-ink">
                {t('servicesDirectory.note')}
              </strong>{' '}
              {entry.note}
            </p>
          )}

          <p className="mt-2 font-mono text-[10px] text-ed-ink-4">
            {entry.charterYear
              ? t('servicesDirectory.charterMeta', {
                  year: entry.charterYear,
                  date: entry.reviewedDate,
                })
              : t('servicesDirectory.guideMeta', {
                  date: entry.reviewedDate,
                })}
          </p>
        </div>

        <div className="border-l border-ed-rule pl-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ed-ink-3 max-lg:hidden">
          <div>
            {entry.charterYear
              ? t('servicesDirectory.standard')
              : t('servicesDirectory.guide')}
          </div>
          <div className="mt-1 font-sans text-[13px] font-medium normal-case tracking-normal text-ed-navy">
            {entry.charterYear
              ? t('servicesDirectory.charterStandardLink')
              : t('servicesDirectory.guideLink')}
          </div>
        </div>
      </Link>
    </li>
  );
}
