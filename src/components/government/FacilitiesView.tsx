import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  ExternalLink,
  GraduationCap,
  HandHeart,
  HeartPulse,
  MapPin,
  PhoneCall,
  Radio,
  Search,
  Shield,
  Trophy,
  Wrench,
  X,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SEO from '../SEO';
import {
  ALL_SEARCHABLE_FACILITIES,
  BARANGAY_HEALTH_STATIONS,
  BARANGAYS_WITHOUT_DAYCARE,
  CHURCH_RUN_HOMES,
  FACILITY_CATEGORIES,
  HEALTH_COUNTS,
  POLICE_EQUIPMENT,
  POLICE_STATIONS,
  POPULAR_FACILITY_BARANGAYS,
  PRIVATE_CLINICS,
  PUBLIC_HEALTH_FACILITIES,
  SCHOOL_COUNTS,
  SCHOOLS,
  SOCIAL_WELFARE_OFFICES,
  SPORTS_VENUES,
  TECHNICAL_CENTER,
  type FacilityCategorySlug,
  type SchoolLevel,
} from '../../data/bogoFacilities';

const CATEGORY_ICONS: Record<FacilityCategorySlug, typeof HeartPulse> = {
  health: HeartPulse,
  education: GraduationCap,
  'social-welfare': HandHeart,
  'protective-services': Shield,
  'sports-and-recreation': Trophy,
};

export default function FacilitiesView({
  activeCategory,
}: {
  activeCategory?: FacilityCategorySlug;
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [schoolLevel, setSchoolLevel] = useState<SchoolLevel | 'All'>('All');
  const [clinicKind, setClinicKind] = useState<
    'All' | 'Medical & Birthing' | 'Dental'
  >('All');

  const currentMeta = activeCategory
    ? FACILITY_CATEGORIES.find(c => c.slug === activeCategory)
    : undefined;

  const breadcrumbs = currentMeta
    ? [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government'), href: '/government' },
        { label: t('breadcrumbs.facilities'), href: '/government/facilities' },
        { label: currentMeta.shortTitle },
      ]
    : [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government'), href: '/government' },
        { label: t('breadcrumbs.facilities') },
      ];

  const trimmedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return ALL_SEARCHABLE_FACILITIES.filter(item => {
      if (activeCategory && item.category !== activeCategory) return false;
      return `${item.name} ${item.location} ${item.tag} ${item.categoryLabel} ${item.detail}`
        .toLowerCase()
        .includes(trimmedQuery);
    });
  }, [trimmedQuery, activeCategory]);

  const filteredSchools = useMemo(() => {
    return SCHOOLS.filter(school => {
      if (schoolLevel !== 'All' && school.level !== schoolLevel) return false;
      return true;
    });
  }, [schoolLevel]);

  const filteredClinics = useMemo(() => {
    return PRIVATE_CLINICS.filter(clinic => {
      if (clinicKind !== 'All' && clinic.kind !== clinicKind) return false;
      return true;
    });
  }, [clinicKind]);

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title={
          currentMeta
            ? `${currentMeta.title} — City of Bogo, Cebu`
            : 'City Facilities — City of Bogo, Cebu'
        }
        description={
          currentMeta
            ? currentMeta.summary
            : 'Find public schools, hospitals, clinics, day care centers, police stations, and sports venues across the City of Bogo, Cebu.'
        }
        keywords="Bogo City facilities, Bogo schools, Cebu Provincial Hospital Bogo, Bogo health centers, Bogo day care, Bogo police station, Bogo City Plaza"
      />

      {/* Masthead Band with At-a-Glance Summary Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                City of Bogo, Cebu · Public Places &amp; Venues
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {currentMeta ? currentMeta.title : 'City Facilities'}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                {currentMeta
                  ? currentMeta.summary
                  : 'Find schools, clinics, day care centers, police stations, and sports venues across Bogo City — search by place name or tap your barangay.'}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <Link
                to="/government/facilities/education"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Schools &amp; Colleges
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-moss">
                  47 schools{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    + BogoLiTeS
                  </span>
                </dd>
              </Link>
              <Link
                to="/government/facilities/health"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Health &amp; Rescue
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  100-bed hospital{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    · 7 rescue
                  </span>
                </dd>
              </Link>
              <Link
                to="/government/facilities/social-welfare"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Day Care Centers
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  27 centers{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    · 30 workers
                  </span>
                </dd>
              </Link>
              <Link
                to="/government/facilities/sports-and-recreation"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Courts &amp; Police
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  27 courts{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    · 6 police posts
                  </span>
                </dd>
              </Link>
            </dl>
          </div>
        </Container>
      </section>

      <Section>
        {/* Category Switcher Pills (always visible so jumping between facility types is 1 click) */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="navigation"
          aria-label="Facility categories"
        >
          <Link
            to="/government/facilities"
            className={`rounded-full border px-4 py-2 text-xs font-semibold no-underline transition-colors ${
              !activeCategory
                ? 'border-ed-navy bg-ed-navy text-white'
                : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
            }`}
          >
            All Facilities
          </Link>
          {FACILITY_CATEGORIES.map(cat => {
            const Icon = CATEGORY_ICONS[cat.slug];
            const isActive = activeCategory === cat.slug;
            return (
              <Link
                key={cat.slug}
                to={`/government/facilities/${cat.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold no-underline transition-colors ${
                  isActive
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {cat.shortTitle}
              </Link>
            );
          })}
        </div>

        {/* Plain-English Barangay & Facility Finder Bar */}
        <div className="mb-10 rounded-2xl border border-ed-rule bg-ed-paper-2 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl flex-1">
              <label
                htmlFor="facility-search"
                className="block text-xs font-semibold text-ed-ink-2"
              >
                {currentMeta
                  ? `Search inside ${currentMeta.shortTitle.toLowerCase()} by name or barangay`
                  : 'Find a facility near you — search by name or barangay'}
              </label>
              <div className="relative mt-2">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
                />
                <input
                  id="facility-search"
                  type="search"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Try: Taytayan, Gairan, La Paz, hospital, dental, high school, plaza…"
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
            </div>

            <div>
              <span className="block text-xs font-semibold text-ed-ink-2">
                Quick-pick a barangay
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {POPULAR_FACILITY_BARANGAYS.map(brgy => {
                  const isPicked = trimmedQuery === brgy.toLowerCase();
                  return (
                    <button
                      key={brgy}
                      type="button"
                      onClick={() => setQuery(isPicked ? '' : brgy)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        isPicked
                          ? 'border-ed-navy bg-ed-navy text-white'
                          : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                      }`}
                    >
                      {brgy}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Instant search results inside the finder when user searches or taps a barangay */}
          {trimmedQuery && (
            <div className="mt-6 border-t border-ed-rule pt-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm text-ed-ink-2">
                  Found{' '}
                  <strong className="text-ed-ink">
                    {searchResults.length}
                  </strong>{' '}
                  {searchResults.length === 1 ? 'place' : 'places'} matching “
                  <strong className="text-ed-ink">{query.trim()}</strong>”
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="cursor-pointer text-xs font-semibold text-ed-navy hover:underline"
                >
                  Clear search
                </button>
              </div>

              {searchResults.length === 0 ? (
                <div className="rounded-2xl border border-ed-rule bg-ed-paper p-6 text-center text-sm text-ed-ink-2">
                  No matching facilities listed for “{query.trim()}”. Try a
                  nearby barangay like Taytayan, Gairan, or La Paz.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map(item => (
                    <Link
                      key={item.id}
                      to={`/government/facilities/${item.category}`}
                      className="group flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-4 text-ed-ink no-underline transition-colors hover:border-ed-navy"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-ed-navy-tint px-2.5 py-0.5 text-[11px] font-semibold text-ed-navy">
                            {item.tag}
                          </span>
                          <span className="text-[11px] text-ed-ink-4">
                            {item.categoryLabel}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold text-ed-ink group-hover:text-ed-navy">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                          {item.detail}
                        </p>
                      </div>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ed-ink-3">
                        <MapPin
                          className="h-3.5 w-3.5 text-ed-navy"
                          aria-hidden="true"
                        />
                        {item.location}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* OVERVIEW MODE: Asymmetric 12-Col Bento Hub of all 5 Facility Areas */}
        {!activeCategory && (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
              {FACILITY_CATEGORIES.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[cat.slug];
                const isFeatured = idx === 0;
                const colSpan =
                  idx < 2
                    ? 'md:col-span-3 lg:col-span-6'
                    : 'md:col-span-2 lg:col-span-4';

                return (
                  <Link
                    key={cat.slug}
                    to={`/government/facilities/${cat.slug}`}
                    className={`group flex flex-col justify-between rounded-2xl border p-6 no-underline transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${colSpan} ${
                      isFeatured
                        ? 'border-ed-navy-ink bg-ed-navy-ink text-white'
                        : idx === 1
                          ? 'border-ed-rule-strong bg-ed-navy-tint text-ed-ink hover:border-ed-navy'
                          : 'border-ed-rule bg-ed-paper text-ed-ink hover:border-ed-navy'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`grid h-12 w-12 place-items-center rounded-2xl ${
                            isFeatured
                              ? 'bg-white/10 text-ed-moss'
                              : 'bg-ed-navy text-white'
                          }`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span
                          aria-hidden="true"
                          className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
                            isFeatured
                              ? 'border-white/25 text-white group-hover:border-ed-moss group-hover:bg-ed-moss group-hover:text-ed-navy-ink'
                              : 'border-ed-rule-strong text-ed-ink-3 group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white'
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <h2
                        className={`mt-5 font-display text-2xl font-bold leading-snug ${
                          isFeatured ? 'text-white' : 'text-ed-ink'
                        }`}
                      >
                        {cat.title}
                      </h2>
                      <p
                        className={`mt-1.5 font-mono text-[11px] font-medium ${
                          isFeatured ? 'text-ed-moss' : 'text-ed-navy'
                        }`}
                      >
                        {cat.headlineMetric}
                      </p>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isFeatured ? 'text-white/80' : 'text-ed-ink-2'
                        }`}
                      >
                        {cat.summary}
                      </p>
                    </div>

                    <div
                      className={`mt-6 text-xs font-semibold ${
                        isFeatured ? 'text-ed-stone' : 'text-ed-navy'
                      }`}
                    >
                      Open {cat.shortTitle.toLowerCase()} directory →
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Helpful emergency & city services footer strip */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Link
                to="/contact"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 text-ed-ink no-underline transition-colors hover:border-ed-navy"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ed-navy text-white">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                      Need urgent help or an ambulance?
                    </p>
                    <p className="mt-0.5 text-sm text-ed-ink-2">
                      View 24/7 emergency numbers for 911, hospital, fire, and
                      police.
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ed-navy" />
              </Link>

              <Link
                to="/government/departments/barangays"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 text-ed-ink no-underline transition-colors hover:border-ed-navy"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ed-navy text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-ed-ink group-hover:text-ed-navy">
                      Looking for your barangay hall?
                    </p>
                    <p className="mt-0.5 text-sm text-ed-ink-2">
                      Browse all 29 barangays of Bogo City in one directory.
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ed-navy" />
              </Link>
            </div>
          </>
        )}

        {/* DETAIL VIEW: HEALTH */}
        {activeCategory === 'health' && (
          <div className="space-y-10">
            {/* Count Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {HEALTH_COUNTS.map(stat => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ed-rule bg-ed-paper-2 p-4 text-center"
                >
                  <div className="font-display text-2xl font-bold text-ed-navy">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-ed-ink-2">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Public Hospital & Main Health Centers Bento */}
            <div>
              <h2 className="font-display text-2xl font-bold text-ed-ink">
                Public hospital &amp; main health centers
              </h2>
              <p className="mt-1 text-sm text-ed-ink-2">
                Primary government medical care in Bogo City.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                {PUBLIC_HEALTH_FACILITIES.map((item, idx) => {
                  const isMain = idx === 0;
                  return (
                    <article
                      key={item.name}
                      className={`flex flex-col justify-between rounded-2xl border p-6 ${
                        isMain
                          ? 'border-ed-navy-ink bg-ed-navy-ink text-white lg:col-span-6'
                          : 'border-ed-rule bg-ed-paper text-ed-ink lg:col-span-3'
                      }`}
                    >
                      <div>
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                            isMain
                              ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                              : 'bg-ed-navy-tint text-ed-navy'
                          }`}
                        >
                          {item.highlight}
                        </span>
                        <h3
                          className={`mt-3 font-display text-xl font-bold ${
                            isMain ? 'text-white' : 'text-ed-ink'
                          }`}
                        >
                          {item.name}
                        </h3>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            isMain ? 'text-white/80' : 'text-ed-ink-2'
                          }`}
                        >
                          {item.note}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-4 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                        {item.phone && (
                          <a
                            href={`tel:${item.phone.tel}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-ed-moss px-3 py-1 font-semibold text-ed-navy-ink no-underline hover:bg-white"
                          >
                            <PhoneCall
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {item.phone.label}
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Barangay Health Stations */}
            <div className="rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ed-ink">
                Barangay Health Stations
              </h2>
              <p className="mt-1 text-sm text-ed-ink-2">
                Visit your local barangay health station for basic check-ups,
                immunizations, and prenatal visits.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {BARANGAY_HEALTH_STATIONS.map(brgy => (
                  <span
                    key={brgy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ed-rule-strong bg-ed-paper px-3.5 py-1.5 text-sm font-medium text-ed-ink"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 text-ed-navy"
                      aria-hidden="true"
                    />
                    Brgy. {brgy}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-ed-ink-3">
                Note: The official city page lists the summary count as 15 and
                names these 16 stations.
              </p>
            </div>

            {/* Private Clinics */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-ed-ink">
                    Private medical, birthing &amp; dental clinics
                  </h2>
                  <p className="mt-1 text-sm text-ed-ink-2">
                    {PRIVATE_CLINICS.length} private clinics published on the
                    city’s health facilities list.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'Medical & Birthing', 'Dental'] as const).map(
                    kind => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => setClinicKind(kind)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          clinicKind === kind
                            ? 'border-ed-navy bg-ed-navy text-white'
                            : 'border-ed-rule bg-ed-paper text-ed-ink-2 hover:border-ed-navy'
                        }`}
                      >
                        {kind}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredClinics.map(clinic => (
                  <div
                    key={clinic.name}
                    className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-5"
                  >
                    <div>
                      <span className="rounded-full bg-ed-paper-2 px-2.5 py-0.5 text-[11px] font-semibold text-ed-navy">
                        {clinic.kind}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-ed-ink">
                        {clinic.name}
                      </h3>
                    </div>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ed-ink-3">
                      <MapPin
                        className="h-3.5 w-3.5 text-ed-navy"
                        aria-hidden="true"
                      />
                      Brgy. {clinic.barangay}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DETAIL VIEW: EDUCATION */}
        {activeCategory === 'education' && (
          <div className="space-y-10">
            {/* School Counts Bento */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {SCHOOL_COUNTS.map(stat => (
                <button
                  key={stat.level}
                  type="button"
                  onClick={() =>
                    setSchoolLevel(
                      schoolLevel === stat.level ? 'All' : stat.level
                    )
                  }
                  className={`cursor-pointer rounded-2xl border p-4 text-center transition-colors ${
                    schoolLevel === stat.level
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper-2 hover:border-ed-navy'
                  }`}
                >
                  <div
                    className={`font-display text-3xl font-bold ${
                      schoolLevel === stat.level ? 'text-white' : 'text-ed-navy'
                    }`}
                  >
                    {stat.publishedTotal}
                  </div>
                  <div
                    className={`mt-1 text-xs font-medium ${
                      schoolLevel === stat.level
                        ? 'text-white/85'
                        : 'text-ed-ink-2'
                    }`}
                  >
                    {stat.level}
                  </div>
                </button>
              ))}
            </div>

            {/* BogoLiTeS Technical Center Spotlight */}
            <div className="rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-white sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ed-moss/40 bg-ed-moss/15 px-3 py-1 text-xs font-semibold text-ed-moss">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    Vocational &amp; Job Skills Training
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-white">
                    {TECHNICAL_CENTER.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {TECHNICAL_CENTER.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-ed-stone">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {TECHNICAL_CENTER.location}
                </span>
              </div>
            </div>

            {/* School Directory */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-ed-ink">
                    Schools &amp; colleges in Bogo City
                  </h2>
                  <p className="mt-1 text-sm text-ed-ink-2">
                    Showing {filteredSchools.length} named schools. Click any
                    level box above to filter.
                  </p>
                </div>
                {schoolLevel !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setSchoolLevel('All')}
                    className="cursor-pointer text-xs font-semibold text-ed-navy hover:underline"
                  >
                    Show all school levels
                  </button>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSchools.map((school, i) => (
                  <div
                    key={`${school.level}-${school.name}-${i}`}
                    className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-5"
                  >
                    <div>
                      <span className="rounded-full bg-ed-navy-tint px-2.5 py-0.5 text-[11px] font-semibold text-ed-navy">
                        {school.level}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold leading-snug text-ed-ink">
                        {school.name}
                      </h3>
                    </div>
                    {school.barangay && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ed-ink-3">
                        <MapPin
                          className="h-3.5 w-3.5 text-ed-navy"
                          aria-hidden="true"
                        />
                        Brgy. {school.barangay}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-ed-ink-4">
                Note: The City of Bogo facilities page states 23 public
                elementary schools in total and names the 21 listed above.
              </p>
            </div>
          </div>
        )}

        {/* DETAIL VIEW: SOCIAL WELFARE */}
        {activeCategory === 'social-welfare' && (
          <div className="space-y-10">
            {/* Day Care Bento Spotlight */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-white sm:p-7 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ed-moss/40 bg-ed-moss/15 px-3 py-1 text-xs font-semibold text-ed-moss">
                  Early Childhood Care
                </span>
                <p className="mt-4 font-display text-5xl font-bold text-white">
                  27{' '}
                  <span className="text-xl font-semibold text-ed-moss">
                    day care centers
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Run across Bogo City by{' '}
                  <strong className="text-white">30 day care workers</strong>{' '}
                  through the City Social Welfare and Development Office
                  (CSWDO). Nearly every barangay has its own center.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 lg:col-span-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-ed-ink">
                    Barangays without a separate day care center
                  </h2>
                  <p className="mt-1.5 text-sm text-ed-ink-2">
                    Only four town-center (Poblacion) barangays do not have
                    their own building and share nearby centers:
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {BARANGAYS_WITHOUT_DAYCARE.map(brgy => (
                      <span
                        key={brgy}
                        className="rounded-full border border-ed-rule bg-ed-paper px-3 py-1 text-xs font-semibold text-ed-ink"
                      >
                        Brgy. {brgy}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to="/services/education/enroll-children-in-lgu-daycare-or-preschool-programs"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy no-underline hover:underline"
                >
                  How to enroll a child in day care
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* City Support Offices */}
            <div>
              <h2 className="font-display text-2xl font-bold text-ed-ink">
                City support desks &amp; centers
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                {SOCIAL_WELFARE_OFFICES.map(item => (
                  <article
                    key={item.name}
                    className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6"
                  >
                    <div>
                      <span className="rounded-full bg-ed-navy-tint px-2.5 py-0.5 text-[11px] font-semibold text-ed-navy">
                        {item.tag}
                      </span>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-ed-ink">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 border-t border-ed-rule pt-3 text-xs font-medium text-ed-ink-3">
                      <MapPin
                        className="h-3.5 w-3.5 text-ed-navy"
                        aria-hidden="true"
                      />
                      {item.location}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Church-run Homes */}
            <div>
              <h2 className="font-display text-2xl font-bold text-ed-ink">
                Church-run care homes supported by the city
              </h2>
              <p className="mt-1 text-sm text-ed-ink-2">
                Managed by religious orders with city funding and outreach
                support through CSWDO.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                {CHURCH_RUN_HOMES.map(item => (
                  <article
                    key={item.name}
                    className="flex flex-col justify-between rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6"
                  >
                    <div>
                      <span className="rounded-full bg-ed-paper px-2.5 py-0.5 text-[11px] font-semibold text-ed-navy">
                        {item.tag}
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-bold text-ed-ink">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DETAIL VIEW: PROTECTIVE SERVICES */}
        {activeCategory === 'protective-services' && (
          <div className="space-y-8">
            {/* Quick Emergency Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6">
              <div>
                <p className="eyebrow text-ed-navy">
                  Need police help right now?
                </p>
                <p className="mt-1 text-sm text-ed-ink-2">
                  Call the national emergency line or Bogo City Police directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="tel:911"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ed-navy px-4 py-2.5 text-xs font-semibold text-white no-underline hover:bg-ed-navy-ink"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  Call 911
                </a>
                <a
                  href="tel:+639056002028"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ed-navy bg-ed-paper px-4 py-2.5 text-xs font-semibold text-ed-navy no-underline hover:bg-ed-paper-2"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  0905-600-2028
                </a>
                <a
                  href="tel:+639212365637"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ed-navy bg-ed-paper px-4 py-2.5 text-xs font-semibold text-ed-navy no-underline hover:bg-ed-paper-2"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  0921-236-5637
                </a>
              </div>
            </div>

            {/* Police Stations Bento */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {POLICE_STATIONS.map((station, idx) => {
                const isMain = idx === 0;
                return (
                  <article
                    key={station.name}
                    className={`flex flex-col justify-between rounded-2xl border p-6 ${
                      isMain
                        ? 'border-ed-navy-ink bg-ed-navy-ink text-white lg:col-span-6'
                        : 'border-ed-rule bg-ed-paper text-ed-ink lg:col-span-3'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          isMain
                            ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                            : 'bg-ed-navy-tint text-ed-navy'
                        }`}
                      >
                        {station.tag}
                      </span>
                      <h2
                        className={`mt-3 font-display text-xl font-bold ${
                          isMain ? 'text-white' : 'text-ed-ink'
                        }`}
                      >
                        {station.name}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isMain ? 'text-white/80' : 'text-ed-ink-2'
                        }`}
                      >
                        {station.description}
                      </p>
                    </div>
                    <p className="mt-5 inline-flex items-center gap-1.5 border-t border-current/15 pt-4 text-xs font-medium">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {station.location}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Vehicles & Radios */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {POLICE_EQUIPMENT.map(eq => (
                <div
                  key={eq.label}
                  className="flex items-center gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ed-paper text-ed-navy border border-ed-rule">
                    <Radio className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ed-ink-3">
                      {eq.label}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-ed-ink">
                      {eq.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DETAIL VIEW: SPORTS & RECREATION */}
        {activeCategory === 'sports-and-recreation' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {SPORTS_VENUES.map((venue, idx) => {
                const isFeatured = idx === 0;
                return (
                  <article
                    key={venue.name}
                    className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                      isFeatured
                        ? 'border-ed-navy-ink bg-ed-navy-ink text-white'
                        : 'border-ed-rule bg-ed-paper text-ed-ink'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          isFeatured
                            ? 'border border-ed-moss/40 bg-ed-moss/15 text-ed-moss'
                            : 'bg-ed-navy-tint text-ed-navy'
                        }`}
                      >
                        {venue.tag}
                      </span>
                      <h2
                        className={`mt-3 font-display text-2xl font-bold leading-snug ${
                          isFeatured ? 'text-white' : 'text-ed-ink'
                        }`}
                      >
                        {venue.name}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isFeatured ? 'text-white/80' : 'text-ed-ink-2'
                        }`}
                      >
                        {venue.description}
                      </p>
                    </div>
                    <p className="mt-5 inline-flex items-center gap-1.5 border-t border-current/15 pt-4 text-xs font-medium">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {venue.location}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6 sm:p-8">
              <div>
                <span className="eyebrow text-ed-navy">
                  Neighborhood Courts
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-ed-ink">
                  27 Barangay Basketball Courts
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-ed-ink-2">
                  Nearly every barangay in Bogo City has its own community
                  basketball court for youth leagues, barangay fiestas, and
                  local gatherings.
                </p>
              </div>
              <Link
                to="/services/infrastructure-public-works/use-public-facilities-like-gyms-barangay-halls-or-multipurpose-centers"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ed-navy px-4 py-2.5 text-xs font-semibold text-white no-underline hover:bg-ed-navy-ink"
              >
                How to book a public venue
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Source Footer Strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/70 px-6 py-4 text-sm text-ed-ink-2">
          <span>
            Facility lists and counts come from the official City Government of
            Bogo website.
          </span>
          <a
            href={
              currentMeta?.sourceUrl ??
              'https://cityofbogocebu.gov.ph/residents/facilities/'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ed-navy hover:underline"
          >
            Official City of Bogo facilities page
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Section>
    </main>
  );
}
