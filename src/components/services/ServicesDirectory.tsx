import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  Menu,
  Search,
  ShieldCheck,
  Store,
  Users,
  X,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import { serviceCategories } from '../../data/yamlLoader';
import { BPLO_ONLINE_PORTAL } from '../../data/startingPoints';
import {
  bogoServicesDirectory,
  normalizeCategorySlug,
  type BogoServiceEntry,
} from '../../data/bogoServicesDirectory';

interface ServicesDirectoryProps {
  /** Optional category slug from /services/:category path route */
  initialCategory?: string;
}

const POPULAR_SEARCHES = [
  'business permit',
  'birth certificate',
  'senior',
  'scholarship',
  'building permit',
  'vaccine',
];

const QUICK_SERVICES = [
  {
    title: 'Business Permits & Renewals',
    subtitle: 'Register a new business or renew your Mayor’s Permit at BPLO.',
    tag: 'Most requested',
    to: '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
    Icon: Store,
    featured: true,
  },
  {
    title: 'Birth, Marriage & Civil Records',
    subtitle:
      'Request certified copies or register vital records at City Hall.',
    tag: 'Civil Registry',
    to: '/services/social-welfare/request-civil-registry-documents',
    Icon: FileCheck2,
    featured: false,
  },
  {
    title: 'Free Check-Ups & Vaccines',
    subtitle:
      'Basic consultations, medicines, and immunizations at city health centers.',
    tag: 'Public Health',
    to: '/services/health-services/get-free-check-ups-basic-medicines-and-vaccines',
    Icon: HeartPulse,
    featured: false,
  },
  {
    title: 'Senior, PWD & Solo Parent Aid',
    subtitle:
      'Apply for IDs, discounts, social pensions, and family welfare support.',
    tag: 'Social Support',
    to: '/services/social-welfare/apply-for-senior-citizen-solo-parent-or-pwd-assistance',
    Icon: Users,
    featured: false,
  },
];

type EntryKindFilter = 'all' | 'guide' | 'charter';

export default function ServicesDirectory({
  initialCategory,
}: ServicesDirectoryProps) {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [entryKind, setEntryKind] = useState<EntryKindFilter>('all');

  const queryCategory = searchParams.get('category');
  const activeCategorySlug = normalizeCategorySlug(
    queryCategory ?? initialCategory
  );
  const activeSubcategory = searchParams.get('subcategory') ?? '';
  const activeQuery = searchParams.get('q') ?? '';
  const [searchInput, setSearchInput] = useState(activeQuery);
  const [prevQuery, setPrevQuery] = useState(activeQuery);
  if (prevQuery !== activeQuery) {
    setPrevQuery(activeQuery);
    setSearchInput(activeQuery);
  }

  const activeCategoryObj = useMemo(
    () => serviceCategories.categories.find(c => c.slug === activeCategorySlug),
    [activeCategorySlug]
  );

  const totalCharterCount = useMemo(
    () => bogoServicesDirectory.filter(e => Boolean(e.charterYear)).length,
    []
  );
  const totalGuideCount = bogoServicesDirectory.length - totalCharterCount;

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
      if (entryKind === 'charter' && !entry.charterYear) return false;
      if (entryKind === 'guide' && entry.charterYear) return false;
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
  }, [activeCategorySlug, activeSubcategory, activeQuery, entryKind]);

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

    if (sub && cat) params.set('subcategory', sub);
    if (q.trim()) params.set('q', q.trim());

    const basePath = cat ? `/services/${cat}` : '/services';
    const qs = params.toString();
    const isQueryOnly =
      next.q !== undefined &&
      next.category === undefined &&
      next.subcategory === undefined;
    navigate(qs ? `${basePath}?${qs}` : basePath, { replace: isQueryOnly });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ q: searchInput });
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setEntryKind('all');
    navigate('/services');
  };

  const hasActiveFilters = Boolean(
    activeCategorySlug ||
    activeSubcategory ||
    activeQuery.trim() ||
    entryKind !== 'all'
  );

  const heroTitle = activeCategoryObj
    ? t(`categories.${activeCategoryObj.slug}.name`, activeCategoryObj.category)
    : t('servicesDirectory.titleAll');

  const heroDescription = activeCategoryObj
    ? t('servicesDirectory.descriptionCategory', { category: heroTitle })
    : 'Find what documents to bring, where to go, how much it costs, and how long each service takes before visiting City Hall.';

  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.services'), href: '/services' },
    ...(activeCategoryObj
      ? [
          {
            label: t(
              `categories.${activeCategoryObj.slug}.name`,
              activeCategoryObj.category
            ),
            href: `/services/${activeCategoryObj.slug}`,
          },
        ]
      : []),
    ...(activeCategoryObj && activeSubcategory
      ? [{ label: activeSubcategory }]
      : []),
  ];

  return (
    <main className="min-h-screen flex-grow bg-ed-paper text-ed-ink">
      {/* Hero Band with Search + At-a-Glance Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ed-stone">
                City of Bogo, Cebu · Step-by-Step Guides
              </p>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {heroTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:mt-2.5 max-md:text-[15px] max-md:leading-snug">
                {heroDescription}
              </p>

              {/* Friendly Rounded Search Box */}
              <div className="mt-6 max-w-2xl max-md:mt-4">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-stretch overflow-hidden rounded-2xl border border-ed-on-band/30 bg-ed-paper shadow-sm max-sm:flex-col"
                >
                  <div className="relative flex flex-1 items-center">
                    <Search
                      className="pointer-events-none absolute left-4 h-4 w-4 text-ed-ink-4"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchInput}
                      onChange={e => {
                        const val = e.target.value;
                        setSearchInput(val);
                        updateFilters({ q: val });
                      }}
                      placeholder="What do you need help with? (e.g., business permit, birth certificate, vaccines…)"
                      aria-label={t('servicesDirectory.searchAria')}
                      className="min-w-0 flex-1 border-0 bg-transparent py-3.5 pl-11 pr-10 text-base text-ed-ink outline-none placeholder:text-ed-ink-4 max-md:text-sm"
                    />
                    {searchInput && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput('');
                          updateFilters({ q: '' });
                        }}
                        aria-label={t('common.clearSearch')}
                        className="absolute right-3 text-ed-ink-4 hover:text-ed-ink"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 bg-ed-navy-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ed-ink"
                  >
                    <span>{t('servicesDirectory.search')}</span>
                  </button>
                </form>

                {/* Quick popular search chips */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="mr-1 text-ed-on-band/70">Popular:</span>
                  {POPULAR_SEARCHES.map(term => {
                    const isPicked =
                      activeQuery.trim().toLowerCase() === term.toLowerCase();
                    return (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          const nextVal = isPicked ? '' : term;
                          setSearchInput(nextVal);
                          updateFilters({ q: nextVal });
                        }}
                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isPicked
                            ? 'border-ed-moss bg-ed-moss text-ed-navy-ink'
                            : 'border-ed-on-band/25 bg-ed-navy-ink/40 text-ed-on-band/90 hover:border-ed-on-band/60 hover:bg-ed-navy-ink/70'
                        }`}
                      >
                        {term}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2x2 Quick Summary & Shortcuts Strip */}
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Total Services
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-moss">
                  {bogoServicesDirectory.length}{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    guides &amp; standards
                  </span>
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Service Topics
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {serviceCategories.categories.length} areas
                </dd>
              </div>
              <Link
                to="/services/charter"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Citizens’ Charter
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-display text-sm font-semibold text-ed-on-band">
                  Fees &amp; steps
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </dd>
              </Link>
              <a
                href={BPLO_ONLINE_PORTAL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Online Business Permits
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-display text-sm font-semibold text-ed-moss">
                  Open BPLS
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </dd>
              </a>
            </dl>
          </div>
        </Container>
      </section>

      {/* Most Requested Bento Strip (shown on main /services overview with no active filter) */}
      {!hasActiveFilters && (
        <section className="border-b border-ed-rule bg-ed-paper-2 py-12 max-md:py-8">
          <Container>
            <SectionHeader
              label="Start here"
              title="Most requested City Hall services"
              className="mb-8 max-md:mb-6"
              action={
                <Link
                  to="/services/charter"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy no-underline hover:underline"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  View full Citizens’ Charter fees &amp; waiting times
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {QUICK_SERVICES.map(item => {
                const Icon = item.Icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 no-underline transition-all duration-200 hover:-translate-y-0.5 ${
                      item.featured
                        ? 'border-ed-navy-ink bg-ed-navy-ink text-white'
                        : 'border-ed-rule bg-ed-paper text-ed-ink hover:border-ed-navy'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`grid h-10 w-10 place-items-center rounded-xl ${
                            item.featured
                              ? 'bg-white/10 text-ed-moss'
                              : 'bg-ed-navy-tint text-ed-navy'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.featured
                              ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                              : 'bg-ed-paper-2 text-ed-ink-3'
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <h3
                        className={`mt-4 font-display text-lg font-bold leading-snug ${
                          item.featured
                            ? 'text-white'
                            : 'text-ed-ink group-hover:text-ed-navy'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          item.featured ? 'text-white/80' : 'text-ed-ink-2'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                    <span
                      className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                        item.featured ? 'text-ed-stone' : 'text-ed-navy'
                      }`}
                    >
                      See requirements &amp; steps
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Two-Column Directory: Rounded Filter Sidebar + Card Results List */}
      <section id="services-results" className="scroll-mt-24 py-10 max-md:py-6">
        <Container>
          {/* Mobile refine button */}
          <div className="mb-6 md:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(open => !open)}
              aria-expanded={sidebarOpen}
              aria-controls="services-sidebar"
              className="inline-flex w-full cursor-pointer items-center justify-between rounded-2xl border border-ed-rule bg-ed-paper-2 px-4 py-3 text-xs font-semibold text-ed-ink"
            >
              <span>
                Filter topics ·{' '}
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

          <div className="grid grid-cols-[276px_1fr] gap-8 max-lg:gap-6 max-md:grid-cols-1">
            {/* Sticky Left Rounded Filter Card */}
            <aside
              id="services-sidebar"
              aria-label={t('servicesDirectory.filterAria')}
              className={`rounded-2xl border border-ed-rule bg-ed-paper-2 p-5 md:sticky md:top-[calc(var(--header-height,0px)+1.5rem)] md:block md:self-start ${
                sidebarOpen ? 'block' : 'hidden'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="eyebrow text-ed-navy">Browse by topic</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="cursor-pointer text-xs font-semibold text-ed-navy hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  aria-current={!activeCategorySlug ? 'true' : undefined}
                  onClick={() => {
                    updateFilters({ category: '', subcategory: '' });
                    setSidebarOpen(false);
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    !activeCategorySlug
                      ? 'bg-ed-navy font-semibold text-white'
                      : 'text-ed-ink-2 hover:bg-ed-paper hover:text-ed-navy'
                  }`}
                >
                  <span>{t('servicesDirectory.allCategories')}</span>
                  <span
                    className={`text-xs ${
                      !activeCategorySlug ? 'text-white/80' : 'text-ed-ink-4'
                    }`}
                  >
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
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                          isSelected
                            ? 'bg-ed-navy font-semibold text-white'
                            : 'text-ed-ink-2 hover:bg-ed-paper hover:text-ed-navy'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          {t(`categories.${cat.slug}.name`, cat.category)}
                          {isSelected && activeSubcategories.length > 0 && (
                            <ChevronDown
                              className="h-3.5 w-3.5 rotate-180 opacity-80"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span
                          className={`text-xs ${
                            isSelected ? 'text-white/80' : 'text-ed-ink-4'
                          }`}
                        >
                          {count}
                        </span>
                      </button>

                      {isSelected && activeSubcategories.length > 0 && (
                        <div className="ml-3 mt-1.5 mb-1 flex flex-col gap-0.5 border-l-2 border-ed-navy/30 pl-3">
                          <button
                            type="button"
                            onClick={() => {
                              updateFilters({ subcategory: '' });
                              setSidebarOpen(false);
                            }}
                            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                              !activeSubcategory
                                ? 'bg-ed-paper font-semibold text-ed-navy'
                                : 'text-ed-ink-2 hover:text-ed-navy'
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
                              className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                                activeSubcategory === sub.name
                                  ? 'bg-ed-paper font-semibold text-ed-navy'
                                  : 'text-ed-ink-2 hover:text-ed-navy'
                              }`}
                            >
                              <span>{sub.name}</span>
                              <span className="text-[11px] text-ed-ink-4">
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
            </aside>

            {/* Right Results Column */}
            <div>
              {/* Filter Bar: Result Count + Guide Type Switcher */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ed-rule bg-ed-paper-2 px-4 py-3">
                <div className="text-sm text-ed-ink-2">
                  Showing{' '}
                  <strong className="font-bold text-ed-ink">
                    {filteredServices.length}
                  </strong>{' '}
                  {filteredServices.length === 1 ? 'service' : 'services'}
                  {activeQuery.trim() && (
                    <span>
                      {' '}
                      for “
                      <strong className="text-ed-ink">
                        {activeQuery.trim()}
                      </strong>
                      ”
                    </span>
                  )}
                </div>

                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="tablist"
                  aria-label="Filter by service type"
                >
                  {(
                    [
                      {
                        key: 'all',
                        label: `All (${bogoServicesDirectory.length})`,
                      },
                      { key: 'guide', label: `Guides (${totalGuideCount})` },
                      {
                        key: 'charter',
                        label: `Charter Fees (${totalCharterCount})`,
                      },
                    ] as const
                  ).map(tab => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={entryKind === tab.key}
                      onClick={() => setEntryKind(tab.key)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                        entryKind === tab.key
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredServices.length === 0 ? (
                <div className="rounded-2xl border border-ed-rule bg-ed-paper p-10 text-center">
                  <p className="font-display text-xl font-semibold text-ed-ink">
                    {t('servicesDirectory.noResultsTitle')}
                  </p>
                  <p className="mt-2 text-sm text-ed-ink-2">
                    Try a simpler word (like permit, certificate, health, or
                    tax) or reset your filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-5 inline-flex cursor-pointer items-center rounded-xl bg-ed-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ed-navy-ink"
                  >
                    Show all services
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5" role="list">
                  {filteredServices.map(entry => (
                    <ServiceCard key={entry.id} entry={entry} />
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

function ServiceCard({ entry }: { entry: BogoServiceEntry }) {
  const isCharter = Boolean(entry.charterYear);

  return (
    <li role="listitem">
      <Link
        to={entry.guidePath}
        className="group block rounded-2xl border border-ed-rule bg-ed-paper p-5 text-ed-ink no-underline transition-all duration-150 hover:border-ed-navy hover:shadow-[0_14px_28px_-22px_rgba(27,42,34,0.45)] sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            {/* Clear everyday tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-ed-navy-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-ed-navy">
                {entry.categoryName}
              </span>
              <span className="text-xs text-ed-ink-3">{entry.subcategory}</span>
              <span className="rounded-full border border-ed-rule bg-ed-paper-2 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ed-ink-3">
                {isCharter ? 'Official Charter' : 'Step-by-Step Guide'}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy sm:text-xl">
              {entry.title}
            </h3>

            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ed-ink-2">
              {entry.description}
            </p>

            {/* Plain-English quick facts pills */}
            <div className="mt-3.5 flex flex-wrap gap-2 text-xs text-ed-ink-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-ed-paper-2 px-2.5 py-1">
                <Building2
                  className="h-3.5 w-3.5 shrink-0 text-ed-navy"
                  aria-hidden="true"
                />
                <span>{entry.office}</span>
              </span>
              {entry.duration && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-ed-paper-2 px-2.5 py-1">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0 text-ed-navy"
                    aria-hidden="true"
                  />
                  <span>{entry.duration}</span>
                </span>
              )}
              {entry.fee && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-ed-paper-2 px-2.5 py-1">
                  <Banknote
                    className="h-3.5 w-3.5 shrink-0 text-ed-navy"
                    aria-hidden="true"
                  />
                  <span>
                    {entry.fee.length <= 50
                      ? entry.fee
                      : 'See exact fees inside'}
                  </span>
                </span>
              )}
            </div>

            {entry.note && (
              <p className="mt-3 rounded-xl border border-ed-rule bg-ed-paper-2/60 px-3.5 py-2.5 text-xs leading-relaxed text-ed-ink-2">
                <strong className="font-semibold text-ed-ink">
                  Good to know:
                </strong>{' '}
                {entry.note}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center lg:flex-col lg:items-end lg:justify-between lg:self-stretch">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper-2 px-3.5 py-2 text-xs font-semibold text-ed-navy transition-colors group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white">
              {isCharter ? 'See fees & steps' : 'Read guide'}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
