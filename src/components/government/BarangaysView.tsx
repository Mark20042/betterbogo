import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  ExternalLink,
  HeartPulse,
  Mail,
  MapPin,
  PhoneCall,
  Search,
  Shield,
  Users,
  X,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import SEO from '../SEO';
import { BOGO_MAP_VIEWBOX } from '../../data/bogoBarangays';
import {
  BARANGAY_PROFILES,
  BARANGAYS_TOTAL_POPULATION,
} from '../../data/bogoBarangayProfiles';

type BarangayFilter = 'all' | 'poblacion' | 'urban' | 'rural';
type SortMode = 'az' | 'largest' | 'smallest';

export default function BarangaysView() {
  const { t } = useTranslation();
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<BarangayFilter>('all');
  const [sort, setSort] = useState<SortMode>('az');

  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('breadcrumbs.departments'),
      href: '/government/departments',
    },
    { label: t('breadcrumbs.barangays') },
  ];

  const activeName = hoveredName ?? selectedName;
  const active = activeName
    ? (BARANGAY_PROFILES.find(b => b.name === activeName) ?? null)
    : null;

  const counts = useMemo(() => {
    let poblacion = 0;
    let urban = 0;
    let rural = 0;
    for (const b of BARANGAY_PROFILES) {
      if (b.poblacion) poblacion += 1;
      if (b.urbanRural === 'Urban') urban += 1;
      else rural += 1;
    }
    return {
      all: BARANGAY_PROFILES.length,
      poblacion,
      urban,
      rural,
    };
  }, []);

  const maxPopulation = useMemo(
    () => Math.max(...BARANGAY_PROFILES.map(b => b.population2024)),
    []
  );

  const largestBarangay = useMemo(
    () =>
      BARANGAY_PROFILES.reduce((best, b) =>
        b.population2024 > best.population2024 ? b : best
      ),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BARANGAY_PROFILES.filter(b => {
      if (filter === 'poblacion' && !b.poblacion) return false;
      if (filter === 'urban' && b.urbanRural !== 'Urban') return false;
      if (filter === 'rural' && b.urbanRural !== 'Rural') return false;
      if (!q) return true;
      return `${b.name} ${b.nearestPolicePost} ${b.urbanRural} ${b.poblacion ? 'poblacion town center' : ''}`
        .toLowerCase()
        .includes(q);
    });

    if (sort === 'largest') {
      return [...list].sort((a, b) => b.population2024 - a.population2024);
    }
    if (sort === 'smallest') {
      return [...list].sort((a, b) => a.population2024 - b.population2024);
    }
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [query, filter, sort]);

  const activeSharePct = active
    ? ((active.population2024 / BARANGAYS_TOTAL_POPULATION) * 100).toFixed(1)
    : null;
  const activeMapsUrl = active
    ? `https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lon}`
    : null;

  const jumpToBarangayOnMap = (name: string) => {
    setSelectedName(name);
    setHoveredName(null);
    document.getElementById('barangay-map')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title="29 Barangays of Bogo City, Cebu"
        description="Interactive map and complete directory of all 29 barangays of the City of Bogo, Cebu — 2024 PSA Census population, urban or rural setting, nearest police posts, and Google Maps links."
        keywords="Bogo City barangays, 29 barangays of Bogo, Gairan Bogo, Taytayan Bogo, Dakit Bogo, Bogo Cebu map"
      />

      {/* Masthead Band with At-a-Glance Summary Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                City of Bogo, Cebu · Local Communities
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                29 Barangays of Bogo City
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                Tap any area on the map or search below to check your barangay’s
                population, urban or rural setting, nearest police post, and
                Google Maps pin.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Total Barangays
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-moss">
                  {counts.all}{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    ({counts.poblacion} town center)
                  </span>
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  2024 Population
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {BARANGAYS_TOTAL_POPULATION.toLocaleString('en-US')}
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Setting
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {counts.urban} urban · {counts.rural} rural
                </dd>
              </div>
              <button
                type="button"
                onClick={() => jumpToBarangayOnMap(largestBarangay.name)}
                className="cursor-pointer bg-ed-navy-ink/75 px-4 py-3.5 text-left transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Largest Barangay
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {largestBarangay.name}{' '}
                  <span className="font-sans text-xs font-normal text-ed-moss">
                    ({largestBarangay.population2024.toLocaleString('en-US')})
                  </span>
                </dd>
              </button>
            </dl>
          </div>
        </Container>
      </section>

      {/* Section 01: Interactive Map + Selected Barangay Profile Bento */}
      <Section id="barangay-map">
        <SectionHeader
          index="01"
          label="Interactive map"
          title="Tap a barangay to see its profile"
          description="From the downtown Poblacion out to the coastal and upland barangays. Hover or click any area on the map."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive SVG Map Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-5 sm:p-6 lg:col-span-7">
            <svg
              viewBox={BOGO_MAP_VIEWBOX}
              role="group"
              aria-label={t('barangays.mapLabel')}
              className="mx-auto block h-auto w-full max-w-[520px]"
            >
              {BARANGAY_PROFILES.map(barangay => {
                const isActive = barangay.name === activeName;
                return (
                  <path
                    key={barangay.name}
                    d={barangay.path}
                    role="button"
                    tabIndex={0}
                    aria-label={`${barangay.name}, population ${barangay.population2024.toLocaleString('en-US')}`}
                    aria-pressed={barangay.name === selectedName}
                    onClick={() =>
                      setSelectedName(prev =>
                        prev === barangay.name ? null : barangay.name
                      )
                    }
                    onMouseEnter={() => setHoveredName(barangay.name)}
                    onMouseLeave={() => setHoveredName(null)}
                    onFocus={() => setHoveredName(barangay.name)}
                    onBlur={() => setHoveredName(null)}
                    onKeyDown={event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedName(prev =>
                          prev === barangay.name ? null : barangay.name
                        );
                      }
                    }}
                    className={[
                      'cursor-pointer stroke-ed-paper stroke-[1.5] transition-colors focus:outline-none focus-visible:outline-none',
                      isActive
                        ? 'fill-ed-navy-2'
                        : barangay.poblacion
                          ? 'fill-ed-moss/65 hover:fill-ed-moss'
                          : 'fill-ed-rule hover:fill-ed-moss',
                    ].join(' ')}
                  />
                );
              })}
              {BARANGAY_PROFILES.filter(b => b.label).map(barangay => (
                <text
                  key={barangay.name}
                  x={barangay.labelX}
                  y={barangay.labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  pointerEvents="none"
                  paintOrder="stroke"
                  stroke="#ffffff"
                  strokeWidth={3}
                  className="fill-ed-ink-3 text-[13px] font-medium"
                >
                  {barangay.name}
                </text>
              ))}
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ed-rule pt-4 text-xs text-ed-ink-3">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-ed-navy-2" />
                  Selected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-ed-moss/65" />
                  Town center (Poblacion)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-ed-rule" />
                  Outside town center
                </span>
              </div>
              <span className="font-mono text-[11px] text-ed-ink-4">
                PSA / NAMRIA boundaries
              </span>
            </div>
          </div>

          {/* Live Selected Barangay Profile Card */}
          <aside className="flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-ed-on-band sm:p-7 lg:col-span-5">
            {active ? (
              <>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="eyebrow text-ed-stone">
                      Barangay Profile
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-ed-moss/40 bg-ed-moss/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ed-moss">
                        {active.urbanRural}
                      </span>
                      {active.poblacion && (
                        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-white">
                          Poblacion
                        </span>
                      )}
                      {selectedName && (
                        <button
                          type="button"
                          onClick={() => setSelectedName(null)}
                          aria-label="Clear selected barangay"
                          className="ml-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white/75 transition-colors hover:border-white hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.015em] text-white">
                    Brgy. {active.name}
                  </h3>

                  {/* Population Highlight */}
                  <div className="mt-5 rounded-xl border border-white/15 bg-white/5 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="eyebrow text-[10px] text-ed-stone/80">
                        2024 Population
                      </span>
                      <span className="font-mono text-[11px] text-ed-moss">
                        #{active.populationRank} of 29
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-4xl font-bold leading-none tabular-nums text-white">
                      {active.population2024.toLocaleString('en-US')}
                    </p>
                    <p className="mt-2 text-xs text-white/75">
                      About{' '}
                      <strong className="text-white">{activeSharePct}%</strong>{' '}
                      of Bogo City’s total population (PSA 2024 Census).
                    </p>
                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-ed-moss transition-all duration-300"
                        style={{
                          width: `${Math.max(
                            4,
                            Math.round(
                              (active.population2024 / maxPopulation) * 100
                            )
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Plain-English Local Details */}
                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                      <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ed-stone/80">
                        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                        Nearest Police Post
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {active.nearestPolicePost}
                      </dd>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-3">
                        <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ed-stone/80">
                          <HeartPulse
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Health Station
                        </dt>
                        <dd className="mt-1 text-xs font-medium text-white">
                          {active.hasHealthStation
                            ? 'Has barangay health station'
                            : 'Uses nearby main health center'}
                        </dd>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-3">
                        <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ed-stone/80">
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          Day Care
                        </dt>
                        <dd className="mt-1 text-xs font-medium text-white">
                          {active.hasDayCare
                            ? 'Has barangay day care center'
                            : 'Shares nearby Poblacion center'}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {activeMapsUrl && (
                    <a
                      href={activeMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ed-seal px-5 text-sm font-semibold text-ed-ink no-underline transition-colors hover:bg-white"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      Open Brgy. {active.name} on Google Maps
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <p className="text-center font-mono text-[11px] text-white/60">
                    PSGC Code: 07022{active.code}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className="eyebrow text-ed-stone">
                    Explore a Barangay
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.015em] text-white">
                    City of Bogo
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    Hover or tap any barangay on the map to see its 2024
                    population, nearest police post, health station, day care
                    coverage, and Google Maps link.
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                      <dt className="eyebrow text-[10px] text-ed-stone/80">
                        Barangays
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
                        {counts.all}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                      <dt className="eyebrow text-[10px] text-ed-stone/80">
                        2024 Residents
                      </dt>
                      <dd className="mt-1 font-display text-2xl font-bold tabular-nums text-ed-moss">
                        {BARANGAYS_TOTAL_POPULATION.toLocaleString('en-US')}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                      <dt className="eyebrow text-[10px] text-ed-stone/80">
                        Town Center
                      </dt>
                      <dd className="mt-1 font-display text-xl font-bold tabular-nums text-white">
                        {counts.poblacion} Poblacion
                      </dd>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                      <dt className="eyebrow text-[10px] text-ed-stone/80">
                        Urban / Rural
                      </dt>
                      <dd className="mt-1 font-display text-xl font-bold tabular-nums text-white">
                        {counts.urban} / {counts.rural}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="eyebrow text-[10px] text-ed-stone/80">
                    Quick pick
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {[
                      'Gairan',
                      'Dakit',
                      'Nailon',
                      'Cayang',
                      'Taytayan',
                      'La Paz',
                    ].map(name => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setSelectedName(name)}
                        className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:border-ed-moss hover:bg-ed-moss hover:text-ed-navy-ink"
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </aside>
        </div>
      </Section>

      {/* Section 02: Searchable & Sortable Directory of All 29 Barangays */}
      <Section tone="tint">
        <SectionHeader
          index="02"
          label="Full directory"
          title="All 29 barangays at a glance"
          description="Search by barangay name or nearest police post, filter by town center or rural setting, or sort by population size."
        />

        {/* Search, Filter & Sort Controls */}
        <div className="mb-8 rounded-2xl border border-ed-rule bg-ed-paper p-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="relative lg:col-span-5">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ed-ink-4"
              />
              <input
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Search barangay or police post (e.g., Gairan, Dakit, Taytayan)…"
                aria-label="Search barangays"
                className="w-full rounded-xl border border-ed-rule bg-ed-paper-2 py-2.5 pl-10 pr-10 text-sm text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:bg-ed-paper focus:outline-none"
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
              className="flex flex-wrap gap-1.5 lg:col-span-5"
              role="tablist"
              aria-label="Filter barangays"
            >
              {(
                [
                  { key: 'all', label: `All (${counts.all})` },
                  {
                    key: 'poblacion',
                    label: `Town Center (${counts.poblacion})`,
                  },
                  { key: 'urban', label: `Urban (${counts.urban})` },
                  { key: 'rural', label: `Rural (${counts.rural})` },
                ] as const
              ).map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    filter === tab.key
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 lg:col-span-2">
              <label htmlFor="barangay-sort" className="sr-only">
                Sort barangays
              </label>
              <select
                id="barangay-sort"
                value={sort}
                onChange={event => setSort(event.target.value as SortMode)}
                className="w-full cursor-pointer rounded-xl border border-ed-rule bg-ed-paper-2 px-3 py-2 text-xs font-semibold text-ed-ink focus:border-ed-navy focus:outline-none"
              >
                <option value="az">Sort: A to Z</option>
                <option value="largest">Sort: Largest first</option>
                <option value="smallest">Sort: Smallest first</option>
              </select>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-ed-rule bg-ed-paper p-10 text-center">
            <p className="font-display text-lg font-semibold text-ed-ink">
              No matching barangays found
            </p>
            <p className="mt-1 text-sm text-ed-ink-2">
              Try a different barangay name or reset the filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-4 cursor-pointer rounded-xl bg-ed-navy px-4 py-2 text-sm font-semibold text-white hover:bg-ed-navy-ink"
            >
              Show all 29 barangays
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(b => {
              const isSelected = b.name === selectedName;
              const barPct = Math.max(
                4,
                Math.round((b.population2024 / maxPopulation) * 100)
              );
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lon}`;
              return (
                <article
                  key={b.code}
                  className={`flex flex-col justify-between rounded-2xl border bg-ed-paper p-5 transition-all ${
                    isSelected
                      ? 'border-ed-navy ring-1 ring-ed-navy'
                      : 'border-ed-rule hover:border-ed-rule-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-ed-navy-tint px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ed-navy">
                            {b.urbanRural}
                          </span>
                          {b.poblacion && (
                            <span className="rounded-full border border-ed-rule bg-ed-paper-2 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ed-ink-3">
                              Poblacion
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.01em] text-ed-ink">
                          {b.name}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-ed-ink-4">
                        #{b.populationRank}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-2xl font-bold tabular-nums text-ed-ink">
                          {b.population2024.toLocaleString('en-US')}
                        </span>
                        <span className="font-mono text-[11px] text-ed-ink-4">
                          residents (2024)
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ed-paper-3">
                        <div
                          className="h-full rounded-full bg-ed-navy"
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                    </div>

                    <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ed-ink-2">
                      <Shield
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy"
                        aria-hidden="true"
                      />
                      <span>{b.nearestPolicePost}</span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-ed-rule pt-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => jumpToBarangayOnMap(b.name)}
                      className="cursor-pointer text-ed-navy hover:underline"
                    >
                      Show on map
                    </button>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
                    >
                      Google Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Section>

      {/* Section 03: Reaching a Barangay & Sources */}
      <Section id="reach-barangay">
        <SectionHeader
          index="03"
          label="Getting in touch"
          title="How to reach a barangay hall"
          description="Official City of Bogo barangay pages do not list individual landline numbers yet. Here is the fastest way to reach your barangay."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 lg:col-span-7">
            <span className="eyebrow text-ed-navy">
              Contact Through City Hall
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold text-ed-ink">
              Call City Hall or message official Facebook pages
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
              Barangay halls in Bogo generally use local mobile numbers or their
              own official Facebook pages rather than published landlines. Until
              official numbers are published, you can call City Hall to be
              connected to the barangay you need.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold">
              <a
                href="tel:+63322605310"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                (032) 260-5310
              </a>
              <a
                href="tel:+63322605311"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                (032) 260-5311
              </a>
              <a
                href="mailto:cityofbogo.cebu@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                cityofbogo.cebu@gmail.com
              </a>
              <a
                href="tel:911"
                className="inline-flex items-center gap-1.5 rounded-xl bg-ed-navy px-4 py-2.5 text-white no-underline hover:bg-ed-navy-ink"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                Emergency: 911
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 lg:col-span-5">
            <div>
              <span className="eyebrow text-ed-navy">
                About Police Posts &amp; Sources
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ed-ink">
                Where these facts come from
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Population and urban/rural status come from the{' '}
                <a
                  href="https://psa.gov.ph/classification/psgc/barangays/0702211000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ed-navy underline underline-offset-4"
                >
                  PSA 2024 Census (PSGC)
                </a>
                . Nearest police posts are matched by distance to Bogo’s
                published police headquarters (Taytayan), substations, and Dakit
                precinct; Taytayan HQ serves the entire city.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-ed-rule pt-4 text-xs font-semibold">
              <Link
                to="/government/facilities/protective-services"
                className="inline-flex items-center gap-1 text-ed-navy no-underline hover:underline"
              >
                View all police facilities
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href="https://cityofbogocebu.gov.ph/barangays/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ed-navy no-underline hover:underline"
              >
                Official city barangays page
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
