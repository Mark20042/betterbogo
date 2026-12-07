import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Users, MapPin, Map, Home, ArrowRight } from 'lucide-react';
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
  const parsed = parseValue(value);
  const [display, setDisplay] = useState(
    parsed ? parsed.prefix + '0' + parsed.suffix : value
  );
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!parsed) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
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
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed, value]);

  if (!parsed) return <span>{value}</span>;
  return <span ref={ref}>{display}</span>;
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HEADLINE.map(stat => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 transition-colors hover:bg-ed-navy"
            >
              <div className="flex items-start justify-between gap-4">
                <Icon className="h-8 w-8 text-ed-on-band" aria-hidden />
                <p className="font-display text-[clamp(30px,4vw,44px)] font-bold leading-none tracking-[-0.03em] text-ed-on-band">
                  <CountUp value={stat.value} />
                </p>
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-ed-on-band">
                {t(stat.labelKey, stat.label)}
              </p>
              <p className="mt-1 text-xs text-ed-on-band/60">
                {stat.when} · {stat.source}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
