import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  ArrowUpRight,
  Award,
  Banknote,
  Building2,
  HeartHandshake,
  Home,
  Map,
  MapPin,
  TrendingUp,
  Users,
  Vote,
} from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import SEO from '../components/SEO';
import { bogoBarangays } from '../data/bogoBarangays';
import { CITY_POPULATION, CITY_STATS, type CityStat } from '../data/cityData';

function parseValue(
  v: string
): { num: number; prefix: string; suffix: string; decimals: number } | null {
  const m = v.match(/^([^\d]*)([\d,]+\.?\d*)(.*)$/);
  if (!m) return null;
  const prefix = m[1];
  const numStr = m[2].replace(/,/g, '');
  const num = parseFloat(numStr);
  if (isNaN(num)) return null;
  const decimals = (numStr.split('.')[1] || '').length;
  return { num, prefix, suffix: m[3], decimals };
}

function formatNumber(n: number, decimals: number): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({ value }: { value: string }) {
  const parsed = useMemo(() => parseValue(value), [value]);
  const [display, setDisplay] = useState(
    parsed ? parsed.prefix + '0' + parsed.suffix : value
  );
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!parsed) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          if (prefersReduced) {
            setDisplay(value);
            return;
          }
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = parsed.num * eased;
            setDisplay(
              parsed.prefix +
                formatNumber(current, parsed.decimals) +
                parsed.suffix
            );
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed, value]);

  if (!parsed) return <span>{value}</span>;
  return <span ref={ref}>{display}</span>;
}

function findStat(label: string): CityStat {
  return CITY_STATS.find(s => s.label === label) ?? CITY_STATS[0];
}

export default function CityData() {
  const { t } = useTranslation();
  const [selectedYear, setSelectedYear] = useState(
    CITY_POPULATION[CITY_POPULATION.length - 1].year
  );

  const population = findStat('Population');
  const barangays = findStat('Barangays');
  const landArea = findStat('Land area');
  const density = findStat('Population density');
  const households = findStat('Households');
  const incomeClass = findStat('Income class');
  const revenue = findStat('City revenue');
  const assets = findStat('City assets');
  const poverty = findStat('Poverty incidence');
  const voters = findStat('Registered voters');

  const popRows = useMemo(() => {
    return CITY_POPULATION.map((row, idx) => {
      const numeric = parseInt(row.pop.replace(/,/g, ''), 10);
      const prevRow = idx > 0 ? CITY_POPULATION[idx - 1] : null;
      const prevNumeric = prevRow
        ? parseInt(prevRow.pop.replace(/,/g, ''), 10)
        : null;
      const diff = prevNumeric !== null ? numeric - prevNumeric : null;
      const pctChange =
        prevNumeric && prevNumeric > 0 && diff !== null
          ? ((diff / prevNumeric) * 100).toFixed(1)
          : null;
      return {
        ...row,
        numeric,
        prevYear: prevRow?.year ?? null,
        diff,
        pctChange,
      };
    });
  }, []);

  const maxPop = Math.max(...popRows.map(r => r.numeric));
  const firstPop = popRows[0].numeric;
  const latestPop = popRows[popRows.length - 1].numeric;
  const totalGrowth = latestPop - firstPop;
  const totalGrowthPct = Math.round((totalGrowth / firstPop) * 100);

  const votersNum = parseInt(voters.value.replace(/,/g, ''), 10);
  const votersSharePct = Math.round((votersNum / latestPop) * 100);

  const householdsNum = parseInt(households.value.replace(/,/g, ''), 10);
  const avgHouseholdSize = (latestPop / householdsNum).toFixed(1);

  const areaNum = parseFloat(landArea.value);
  const barangaysNum = parseInt(barangays.value, 10);
  const avgAreaPerBarangay = (areaNum / barangaysNum).toFixed(2);

  const poblacionCount = bogoBarangays.filter(b => b.poblacion).length;
  const outsidePoblacionCount = bogoBarangays.length - poblacionCount;
  const orderedBarangays = useMemo(
    () =>
      [...bogoBarangays].sort(
        (a, b) => Number(b.poblacion) - Number(a.poblacion)
      ),
    []
  );

  const revenueMillions = 835.2;
  const revenuePerResident = Math.round(
    (revenueMillions * 1_000_000) / latestPop
  );

  const povertyPct = parseFloat(poverty.value);
  const abovePovertyPct = (100 - povertyPct).toFixed(1);
  const activePopRow =
    popRows.find(r => r.year === selectedYear) ?? popRows[popRows.length - 1];

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title="City data"
        description="Bogo in numbers — population, barangays, land area, economy and everyday indicators for the City of Bogo, Cebu."
        keywords="Bogo City data, Bogo City population, Bogo City statistics, City of Bogo"
      />

      {/* Hero Band with Everyday City Profile Summary */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs
            className="mb-8"
            items={[
              { label: t('common.home'), href: '/' },
              { label: t('navbar.statistics') },
            ]}
            onBand
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ed-stone">
                {t('cityData.pageEyebrow')}
              </p>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {t('cityData.pageTitle')}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                {t('cityData.pageIntro')}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Location
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ed-on-band">
                  Northern Cebu · Region VII
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  District
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ed-on-band">
                  4th District of Cebu
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Status
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ed-on-band">
                  Component City of Cebu
                </dd>
              </div>
              <div className="bg-ed-navy-ink/75 px-4 py-3.5">
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Since 2010
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold tabular-nums text-ed-moss">
                  +{totalGrowth.toLocaleString('en-US')} more people
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Section 01: Easy-to-Read Bento Overview */}
      <Section>
        <SectionHeader
          index="01"
          label="At a glance"
          title="People, places & city funds"
          description="Official numbers from PSA and COMELEC, explained in plain language."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
          {/* ROW 1 — Population (6 cols) + Voters (3 cols) + Households (3 cols) */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-ed-on-band sm:p-7 md:col-span-6 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-on-band/10 text-ed-stone">
                  <Users className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow text-ed-stone">
                    {t(population.labelKey, population.label)}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-ed-on-band/65">
                    {population.when} · {population.source}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-ed-moss/40 bg-ed-moss/15 px-3 py-1 font-mono text-[11px] font-medium text-ed-moss">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden />+
                {totalGrowthPct}% since 2010
              </span>
            </div>

            <div className="my-6">
              <p className="font-display text-[clamp(44px,5.5vw,64px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-on-band">
                <CountUp value={population.value} />
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ed-on-band/80">
                People living in Bogo City — that’s{' '}
                <strong className="text-ed-on-band">
                  {totalGrowth.toLocaleString('en-US')} more residents
                </strong>{' '}
                than in 2010.
              </p>
            </div>

            {/* Simple 4-year growth bars */}
            <div className="grid grid-cols-4 gap-3 border-t border-ed-on-band/15 pt-5">
              {popRows.map(row => {
                const pct = Math.round((row.numeric / maxPop) * 100);
                const isLatest = row.year === '2024';
                return (
                  <div key={row.year}>
                    <div className="flex h-10 items-end">
                      <div
                        className={`w-full rounded-t-md ${
                          isLatest ? 'bg-ed-moss' : 'bg-ed-on-band/25'
                        }`}
                        style={{ height: `${Math.max(30, pct)}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-1 font-mono text-[11px] tabular-nums">
                      <span className="text-ed-on-band/70">{row.year}</span>
                      <span
                        className={
                          isLatest
                            ? 'font-medium text-ed-moss'
                            : 'text-ed-on-band/85'
                        }
                      >
                        {Math.round(row.numeric / 1000)}k
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Registered Voters */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule border-t-4 border-t-ed-navy bg-ed-paper p-6 md:col-span-3 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ed-navy">
                  {t(voters.labelKey, voters.label)}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                  <Vote className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-4 font-display text-[clamp(32px,3.4vw,42px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                <CountUp value={voters.value} />
              </p>
              <p className="mt-2 font-mono text-[11px] text-ed-ink-4">
                {voters.when} · {voters.source}
              </p>
            </div>

            <div className="mt-6 border-t border-ed-rule pt-4">
              <p className="text-sm leading-relaxed text-ed-ink-2">
                About{' '}
                <strong className="text-ed-ink">6 out of 10 residents</strong> (
                {votersSharePct}%) are registered to vote.
              </p>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ed-paper-3">
                <div
                  className="h-full rounded-full bg-ed-navy"
                  style={{ width: `${votersSharePct}%` }}
                />
              </div>
            </div>
          </article>

          {/* Households */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 md:col-span-3 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ed-ink-3">
                  {t(households.labelKey, households.label)}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-ed-rule bg-ed-paper text-ed-navy">
                  <Home className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-4 font-display text-[clamp(32px,3.4vw,42px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                <CountUp value={households.value} />
              </p>
              <p className="mt-2 font-mono text-[11px] text-ed-ink-4">
                {households.when} · {households.source}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-ed-rule bg-ed-paper px-4 py-3">
              <span className="eyebrow text-[10px] text-ed-ink-3">
                Typical home size
              </span>
              <p className="mt-1 font-display text-lg font-semibold text-ed-navy">
                About 4 people{' '}
                <span className="font-sans text-xs font-normal text-ed-ink-3">
                  ({avgHouseholdSize} avg.)
                </span>
              </p>
            </div>
          </article>

          {/* ROW 2 — Barangays (4 cols) + Land Area (4 cols) + Population Density (4 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6 md:col-span-2 lg:col-span-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow text-ed-navy">
                  {t(barangays.labelKey, barangays.label)}
                </span>
                <p className="mt-3 font-display text-[clamp(36px,3.8vw,48px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                  <CountUp value={barangays.value} />
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ed-ink-3">
                  {barangays.when} · {barangays.source}
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ed-navy text-ed-on-band">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
            </div>

            {/* 29 barangay dots with hover tooltips */}
            <div className="mt-5">
              <div
                className="flex flex-wrap gap-1.5"
                aria-label={`${barangaysNum} barangays: ${poblacionCount} Poblacion and ${outsidePoblacionCount} other barangays`}
              >
                {orderedBarangays.map(b => (
                  <span
                    key={b.code}
                    title={b.poblacion ? `${b.name} (Poblacion)` : b.name}
                    className={`h-2.5 w-2.5 rounded-full ${
                      b.poblacion ? 'bg-ed-navy' : 'bg-ed-sage/75'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2.5 text-sm text-ed-ink-2">
                <strong className="text-ed-ink">{poblacionCount}</strong>{' '}
                Poblacion (town center) ·{' '}
                <strong className="text-ed-ink">{outsidePoblacionCount}</strong>{' '}
                other barangays
              </p>
              <Link
                to="/government/departments/barangays"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ed-navy no-underline hover:underline"
              >
                See all 29 barangays
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </article>

          {/* Land Area */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 md:col-span-2 lg:col-span-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow text-ed-ink-3">
                  {t(landArea.labelKey, landArea.label)}
                </span>
                <p className="mt-3 font-display text-[clamp(32px,3.6vw,44px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                  <CountUp value={landArea.value} />
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ed-ink-4">
                  {landArea.when} · {landArea.source}
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ed-paper-2 text-ed-navy">
                <Map className="h-5 w-5" aria-hidden />
              </span>
            </div>

            <p className="mt-6 border-t border-ed-rule pt-4 text-sm leading-relaxed text-ed-ink-2">
              Each barangay covers about{' '}
              <strong className="text-ed-ink">{avgAreaPerBarangay} km²</strong>{' '}
              on average, from the town center to the coast.
            </p>
          </article>

          {/* Population Density */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 md:col-span-2 lg:col-span-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow text-ed-ink-3">
                  {t(density.labelKey, density.label)}
                </span>
                <p className="mt-3 font-display text-[clamp(32px,3.6vw,44px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                  <CountUp value={density.value} />
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ed-ink-4">
                  {density.when} · {density.source}
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ed-paper-2 text-ed-navy">
                <Activity className="h-5 w-5" aria-hidden />
              </span>
            </div>

            <p className="mt-6 border-t border-ed-rule pt-4 text-sm leading-relaxed text-ed-ink-2">
              On average, <strong className="text-ed-ink">871 people</strong>{' '}
              live in every square kilometer of land in the city.
            </p>
          </article>

          {/* ROW 3 — City Funds (6 cols) + Income Class (3 cols) + Poverty Incidence (3 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-ed-on-band sm:p-7 md:col-span-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow text-ed-stone">
                City Money &amp; Property · {revenue.when}
              </span>
              <Link
                to="/government/transparency-documents"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ed-moss no-underline hover:underline"
              >
                See full city budget &amp; records
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-ed-on-band/15 bg-ed-on-band/5 p-4">
                <div className="flex items-center gap-2 text-ed-stone">
                  <Building2 className="h-4 w-4" aria-hidden />
                  <span className="eyebrow text-ed-stone">
                    {t(assets.labelKey, assets.label)}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[clamp(28px,3vw,38px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-on-band">
                  <CountUp value={assets.value} />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ed-on-band/75">
                  Total value of city-owned land, buildings, equipment, and
                  funds.
                </p>
              </div>

              <div className="rounded-xl border border-ed-on-band/15 bg-ed-on-band/5 p-4">
                <div className="flex items-center gap-2 text-ed-moss">
                  <Banknote className="h-4 w-4" aria-hidden />
                  <span className="eyebrow text-ed-moss">
                    {t(revenue.labelKey, revenue.label)}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[clamp(28px,3vw,38px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-on-band">
                  <CountUp value={revenue.value} />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ed-on-band/75">
                  Total money the city collected and received for {revenue.when}
                  .
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-ed-on-band/15 pt-4 text-sm leading-relaxed text-ed-on-band/85">
              That equals roughly{' '}
              <strong className="text-ed-moss">
                ₱{revenuePerResident.toLocaleString('en-US')} per resident
              </strong>{' '}
              in annual city funds for services, roads, health, and community
              programs.
            </div>
          </article>

          {/* Income Class */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 md:col-span-3 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ed-ink-3">
                  {t(incomeClass.labelKey, incomeClass.label)}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-ed-rule bg-ed-paper text-ed-navy">
                  <Award className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-4 font-display text-[clamp(30px,3.2vw,40px)] font-bold leading-none tracking-[-0.03em] text-ed-ink">
                {incomeClass.value}
              </p>
              <p className="mt-2 font-mono text-[11px] text-ed-ink-4">
                {incomeClass.when} · {incomeClass.source}
              </p>
            </div>

            <div className="mt-6 border-t border-ed-rule pt-4">
              <p className="text-sm leading-relaxed text-ed-ink-2">
                Cities are ranked <strong className="text-ed-ink">1st</strong>{' '}
                (highest income) to <strong className="text-ed-ink">6th</strong>
                . Bogo moved up to 4th class.
              </p>
              <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map(tier => (
                  <div
                    key={tier}
                    title={`Class ${tier}`}
                    className={`h-2 rounded-full ${
                      tier === 4
                        ? 'bg-ed-navy'
                        : tier < 4
                          ? 'bg-ed-moss/45'
                          : 'bg-ed-rule'
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>

          {/* Poverty Incidence */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 md:col-span-3 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ed-ink-3">
                  {t(poverty.labelKey, poverty.label)}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ed-paper-2 text-ed-navy">
                  <HeartHandshake className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <p className="mt-4 font-display text-[clamp(32px,3.4vw,42px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-ink">
                <CountUp value={poverty.value} />
              </p>
              <p className="mt-2 font-mono text-[11px] text-ed-ink-4">
                {poverty.when} · {poverty.source}
              </p>
            </div>

            <div className="mt-6 border-t border-ed-rule pt-4">
              <p className="text-sm leading-relaxed text-ed-ink-2">
                Roughly{' '}
                <strong className="text-ed-ink">1 in 5 residents</strong> live
                below the poverty line; about{' '}
                <strong className="text-ed-ink">
                  4 in 5 ({abovePovertyPct}%)
                </strong>{' '}
                are above it.
              </p>
              <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-ed-navy-tint">
                <div
                  className="h-full bg-ed-gold"
                  style={{ width: `${povertyPct}%` }}
                />
                <div
                  className="h-full bg-ed-sage"
                  style={{ width: `${100 - povertyPct}%` }}
                />
              </div>
            </div>
          </article>
        </div>
      </Section>

      {/* Section 02: How Bogo Has Grown (Interactive Chart + Simple Table) */}
      <Section tone="tint">
        <SectionHeader
          index="02"
          label="Over the years"
          title={t('cityData.populationTitle')}
          description={t('cityData.populationNote')}
          action={
            <div className="rounded-2xl border border-ed-rule-strong bg-ed-paper px-5 py-3.5">
              <div className="eyebrow text-[10px] text-ed-ink-3">
                Year {activePopRow.year}
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold tabular-nums text-ed-ink">
                {activePopRow.pop} people
              </div>
              <div className="mt-0.5 text-xs font-medium text-ed-navy">
                {activePopRow.diff !== null && activePopRow.prevYear
                  ? `Up by ${activePopRow.diff.toLocaleString('en-US')} people since ${activePopRow.prevYear} (+${activePopRow.pctChange}%)`
                  : 'First census year shown'}
              </div>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Simple Interactive Bar Chart */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-ed-on-band sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="eyebrow text-ed-stone">
                Population from 2010 to 2024
              </span>
              <span className="text-xs text-ed-moss">
                Tap or hover any year to compare
              </span>
            </div>

            <div className="mt-8 grid h-64 grid-cols-4 items-end gap-4 sm:gap-6">
              {popRows.map(row => {
                const heightPct = Math.round((row.numeric / maxPop) * 100);
                const isActive = row.year === selectedYear;
                return (
                  <button
                    key={row.year}
                    type="button"
                    onMouseEnter={() => setSelectedYear(row.year)}
                    onFocus={() => setSelectedYear(row.year)}
                    onClick={() => setSelectedYear(row.year)}
                    aria-pressed={isActive}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end text-center focus:outline-none"
                  >
                    <span
                      className={`mb-2 font-mono text-xs font-medium tabular-nums transition-colors ${
                        isActive
                          ? 'text-ed-moss'
                          : 'text-ed-on-band/75 group-hover:text-ed-on-band'
                      }`}
                    >
                      {row.pop}
                    </span>
                    <div className="flex w-full flex-1 items-end">
                      <div
                        className={`w-full rounded-t-xl transition-all duration-300 ${
                          isActive
                            ? 'bg-ed-moss shadow-[0_0_0_2px_rgba(255,255,255,0.25)]'
                            : 'bg-ed-on-band/20 group-hover:bg-ed-on-band/35'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span
                      className={`mt-3 font-mono text-xs font-medium ${
                        isActive ? 'text-ed-on-band' : 'text-ed-on-band/70'
                      }`}
                    >
                      {row.year}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] tabular-nums text-ed-on-band/60">
                      {row.change}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Simple Table */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink">
                Year-by-year count
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[260px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b-2 border-ed-ink">
                      <th className="py-3 text-left font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ed-ink-3">
                        {t('cityData.year')}
                      </th>
                      <th className="py-3 text-right font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ed-ink-3">
                        {t('cityData.population')}
                      </th>
                      <th className="py-3 text-right font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ed-ink-3">
                        {t('cityData.change')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ed-rule">
                    {popRows.map(row => {
                      const isActive = row.year === selectedYear;
                      return (
                        <tr
                          key={row.year}
                          onMouseEnter={() => setSelectedYear(row.year)}
                          onClick={() => setSelectedYear(row.year)}
                          className={`cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-ed-navy-tint font-semibold text-ed-ink'
                              : 'hover:bg-ed-paper-2/60'
                          }`}
                        >
                          <td className="py-3.5 pl-2 font-mono text-ed-navy">
                            {row.year}
                          </td>
                          <td className="py-3.5 text-right tabular-nums text-ed-ink">
                            {row.pop}
                          </td>
                          <td className="py-3.5 pr-2 text-right tabular-nums text-ed-ink-2">
                            {row.change}
                            {row.pctChange && (
                              <span className="ml-1.5 font-mono text-[11px] text-ed-navy">
                                (+{row.pctChange}%)
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-ed-rule bg-ed-paper-2 p-4 text-sm leading-relaxed text-ed-ink-2">
              In 14 years (2010–2024), Bogo grew by{' '}
              <strong className="font-semibold text-ed-ink">
                {totalGrowth.toLocaleString('en-US')} people (+{totalGrowthPct}
                %)
              </strong>
              . The biggest jump happened between 2015 and 2020 (+10,747
              residents).
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-ed-rule border-l-4 border-l-ed-navy bg-ed-paper p-5">
          <h3 className="font-display text-base font-semibold text-ed-ink">
            Where these numbers come from
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ed-ink-2">
            {t('cityData.sourceNote')}
          </p>
        </div>
      </Section>
    </main>
  );
}
