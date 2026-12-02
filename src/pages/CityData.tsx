import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  Users,
  MapPin,
  Map,
  Activity,
  Home,
  Award,
  Banknote,
  Building2,
  HeartHandshake,
  Vote,
} from 'lucide-react';
import Container from '../components/ui/Container';
import SEO from '../components/SEO';
import { CITY_STATS, CITY_POPULATION } from '../data/cityData';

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
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed, value]);

  if (!parsed) return <span>{value}</span>;
  return <span ref={ref}>{display}</span>;
}

export default function CityData() {
  return (
    <main className="flex-grow">
      <SEO
        title="City data"
        description="Bogo in numbers — population, barangays, land area, economy and everyday indicators for the City of Bogo, Cebu."
        keywords="Bogo City data, Bogo City population, Bogo City statistics, City of Bogo"
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-12 text-ed-on-band md:py-16">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ed-on-band/70">
              <li className="flex items-center gap-2">
                <Link
                  to="/"
                  className="text-ed-on-band/80 underline-offset-4 hover:text-ed-on-band hover:underline"
                >
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden className="text-ed-on-band/40">
                  /
                </span>
                <span
                  className="font-medium text-ed-on-band"
                  aria-current="page"
                >
                  Statistics
                </span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-6 text-ed-stone">Bogo in numbers</p>
          <h1 className="mt-4 font-display text-[clamp(36px,6vw,64px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band">
            A clearer picture of the city.
          </h1>
          <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-ed-on-band/80">
            Explore Bogo's population, economy and everyday indicators in one
            place. Every number shows when it was measured and where it came
            from.
          </p>
        </Container>
      </section>

      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CITY_STATS.map(stat => {
              const Icon =
                stat.label === 'Population'
                  ? Users
                  : stat.label === 'Barangays'
                    ? MapPin
                    : stat.label === 'Land area'
                      ? Map
                      : stat.label === 'Population density'
                        ? Activity
                        : stat.label === 'Households'
                          ? Home
                          : stat.label === 'Income class'
                            ? Award
                            : stat.label === 'City revenue'
                              ? Banknote
                              : stat.label === 'City assets'
                                ? Building2
                                : stat.label === 'Poverty incidence'
                                  ? HeartHandshake
                                  : Vote;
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
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-ed-on-band/60">
                    {stat.when} · {stat.source}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl border border-ed-navy-ink bg-ed-navy-ink p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ed-on-band">
              Population change
            </h2>
            <p className="mt-1 text-sm text-ed-on-band/80">
              Bogo's population grew by an average of about 0.37% a year from
              2020 to 2024, according to PSA.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-ed-ink">
                    <th className="py-3 text-left font-medium text-ed-on-band/70">
                      Census year
                    </th>
                    <th className="py-3 text-right font-medium text-ed-on-band/70">
                      Population
                    </th>
                    <th className="py-3 text-right font-medium text-ed-on-band/70">
                      Change since previous census
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CITY_POPULATION.map(row => (
                    <tr key={row.year} className="border-b border-ed-rule">
                      <td className="py-3 text-ed-on-band">{row.year}</td>
                      <td className="py-3 text-right tabular-nums text-ed-on-band">
                        {row.pop}
                      </td>
                      <td className="py-3 text-right tabular-nums text-ed-on-band/80">
                        {row.change}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-ed-on-band/60">
            How we checked the numbers: compared on 1 December 2026 with PSA
            (2024 POPCEN, PSGC) and Wikipedia/PSA figures. Bogo is a component
            city of Cebu in Region VII (Central Visayas), 4th District. Income
            class updated to 4th (PSA PSGC 2025); the city website (2016) still
            lists 6th class.
          </p>
        </Container>
      </section>
    </main>
  );
}
