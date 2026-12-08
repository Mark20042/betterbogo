import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  Users,
  MapPin,
  Map,
  Home,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useTranslation } from '../../hooks/useTranslation';
import { CITY_STATS } from '../../data/cityData';

// Four headline numbers that best represent the city.
const HEADLINE = [
  { ...CITY_STATS[0], icon: Users }, // Population
  { ...CITY_STATS[1], icon: MapPin }, // Barangays
  { ...CITY_STATS[2], icon: Map }, // Land area
  { ...CITY_STATS[4], icon: Home }, // Households
];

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
  const [numericText, setNumericText] = useState(() =>
    parsed ? formatNumber(0, parsed.decimals) : value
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

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          if (prefersReduced) {
            setNumericText(formatNumber(parsed.num, parsed.decimals));
            return;
          }
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = t < 1 ? parsed.num * eased : parsed.num;
            setNumericText(formatNumber(current, parsed.decimals));
            if (t < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [parsed]);

  if (!parsed) return <span>{value}</span>;
  const trimmedSuffix = parsed.suffix.trim();

  return (
    <span ref={ref} className="inline-flex items-baseline whitespace-nowrap">
      {parsed.prefix}
      {numericText}
      {trimmedSuffix && (
        <span className="ml-1 text-[0.52em] font-semibold tracking-[-0.01em] text-ed-seal/90">
          {trimmedSuffix}
        </span>
      )}
    </span>
  );
}

export default function CityDataSection() {
  const { t } = useTranslation();

  return (
    <Section id="city-data" tone="paper" className="!bg-white md:pt-14">
      <SectionHeader
        label={t('cityData.label')}
        title={t('cityData.title')}
        className="md:mb-8"
        action={
          <Link
            to="/city-data"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy no-underline transition-colors hover:text-ed-ink"
          >
            <span className="underline decoration-ed-navy/30 underline-offset-4 group-hover:decoration-ed-navy">
              {t('cityData.seeMore')}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {HEADLINE.map(stat => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to="/city-data"
              className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-ed-navy-ink bg-gradient-to-br from-ed-navy-2 via-ed-navy-ink to-ed-navy-ink p-6 text-ed-on-band no-underline shadow-[0_2px_4px_rgba(27,42,34,0.1),0_16px_36px_-24px_rgba(27,42,34,0.45)] ring-1 ring-inset ring-ed-on-band/10 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ed-moss/50 hover:shadow-[0_22px_44px_-24px_rgba(27,42,34,0.58)]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ed-moss/85 via-ed-seal/55 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full bg-ed-moss/15 opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ed-on-band/15 bg-ed-on-band/10 text-ed-seal transition-[transform,background-color,border-color] duration-300 ease-out group-hover:-rotate-6 group-hover:border-ed-moss/40 group-hover:bg-ed-moss/20">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span
                  aria-hidden
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ed-on-band/15 text-ed-on-band/65 transition-colors duration-300 group-hover:border-ed-moss/50 group-hover:bg-ed-moss/20 group-hover:text-ed-on-band"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>

              <p className="mt-6 font-display text-[clamp(32px,3.2vw,42px)] font-bold leading-none tracking-[-0.03em] tabular-nums text-ed-on-band">
                <CountUp value={stat.value} />
              </p>

              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-ed-on-band/95">
                {t(stat.labelKey, stat.label)}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center gap-2.5" aria-hidden>
                  <span className="h-[2px] w-7 bg-ed-moss transition-all duration-300 group-hover:w-12" />
                  <span className="h-px flex-1 bg-ed-on-band/15" />
                </div>
                <p className="mt-3 font-mono text-[11px] tracking-[0.04em] text-ed-on-band/70">
                  {stat.when} · {stat.source}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
