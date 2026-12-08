import { Link } from 'react-router';
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Building2,
  Compass,
  FileCheck,
  FolderOpen,
  Heart,
  HeartHandshake,
  Landmark,
  Receipt,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import {
  popularStartingPoints,
  type StartingPoint,
  type StartingPointIcon,
} from '../../data/startingPoints';

const ICONS: Record<StartingPointIcon, LucideIcon> = {
  peso: Banknote,
  certificate: FileCheck,
  office: Building2,
  building: Landmark,
  blueprint: Compass,
  records: FolderOpen,
  tax: Receipt,
  heart: Heart,
  welfare: HeartHandshake,
};

function StartingPointCard({
  entry,
  index,
}: {
  entry: StartingPoint;
  index: number;
}) {
  const { t } = useTranslation();
  const featured = index === 0;
  const Icon = ICONS[entry.icon];
  const numberLabel = String(index + 1).padStart(2, '0');

  const className = [
    'group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border p-6 no-underline transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 md:p-7',
    featured
      ? 'border-ed-navy-ink bg-gradient-to-br from-ed-navy-2 via-ed-navy-ink to-ed-navy-ink text-ed-on-band shadow-[0_2px_4px_rgba(27,42,34,0.12),0_18px_40px_-24px_rgba(27,42,34,0.5)] ring-1 ring-inset ring-ed-on-band/10 hover:border-ed-moss/55 hover:shadow-[0_24px_48px_-24px_rgba(27,42,34,0.62)]'
      : 'border-ed-rule bg-ed-paper text-ed-ink shadow-[0_1px_2px_rgba(27,42,34,0.05),0_14px_32px_-26px_rgba(27,42,34,0.35)] hover:border-ed-rule-strong hover:shadow-[0_24px_44px_-28px_rgba(27,42,34,0.48)]',
  ].join(' ');

  const body = (
    <>
      <span
        aria-hidden
        className={[
          'pointer-events-none absolute inset-x-0 top-0 h-[3px] transition-opacity duration-300',
          featured
            ? 'bg-gradient-to-r from-ed-moss/90 via-ed-seal/60 to-transparent opacity-80 group-hover:opacity-100'
            : 'bg-gradient-to-r from-ed-navy/75 via-ed-moss/60 to-transparent opacity-0 group-hover:opacity-100',
        ].join(' ')}
      />

      {featured && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 -z-10 h-40 w-40 rounded-full bg-ed-moss/15 opacity-55 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <span
          className={[
            'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-[transform,background-color,border-color,color] duration-300 ease-out group-hover:-rotate-6',
            featured
              ? 'border-ed-on-band/15 bg-ed-on-band/10 text-ed-seal group-hover:border-ed-moss/45 group-hover:bg-ed-moss/20'
              : 'border-ed-rule bg-ed-navy-tint text-ed-navy group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-ed-on-band',
          ].join(' ')}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>

        <div className="flex items-center gap-2.5">
          {entry.online && (
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] font-mono text-[10px] font-medium uppercase tracking-[0.14em]',
                featured
                  ? 'bg-ed-seal text-ed-ink'
                  : 'bg-ed-navy-tint text-ed-navy',
              ].join(' ')}
            >
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-ed-navy"
              />
              {t('startingPoints.online', 'Online')}
            </span>
          )}
          <span
            className={[
              'font-mono text-[11px] tracking-[0.16em]',
              featured ? 'text-ed-seal/80' : 'text-ed-ink-4',
            ].join(' ')}
          >
            {numberLabel}
          </span>
        </div>
      </div>

      <h3
        className={[
          'mt-6 max-w-[19ch] font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] transition-colors',
          featured ? 'text-ed-on-band' : 'text-ed-ink group-hover:text-ed-navy',
        ].join(' ')}
      >
        {t(`startingPoints.items.${entry.id}.title`, entry.title)}
      </h3>

      <p
        className={[
          'mt-2.5 text-[15px] leading-relaxed',
          featured ? 'text-ed-on-band/80' : 'text-ed-ink-2',
        ].join(' ')}
      >
        {t(`startingPoints.items.${entry.id}.description`, entry.description)}
      </p>

      <div className="mt-auto pt-6">
        <div className="flex items-center gap-2.5" aria-hidden>
          <span
            className={[
              'h-[2px] w-7 transition-all duration-300 group-hover:w-12',
              featured
                ? 'bg-ed-moss'
                : 'bg-ed-rule-strong group-hover:bg-ed-navy',
            ].join(' ')}
          />
          <span
            className={[
              'h-px flex-1',
              featured ? 'bg-ed-on-band/15' : 'bg-ed-rule',
            ].join(' ')}
          />
        </div>

        <span
          className={[
            'mt-4 inline-flex w-full items-center justify-between gap-3 text-sm font-semibold whitespace-nowrap',
            featured ? 'text-ed-on-band' : 'text-ed-navy',
          ].join(' ')}
        >
          <span>
            {t(`startingPoints.items.${entry.id}.action`, entry.action)}
          </span>
          <span
            className={[
              'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300',
              featured
                ? 'border-ed-on-band/25 text-ed-on-band group-hover:border-ed-moss/55 group-hover:bg-ed-moss/20'
                : 'border-ed-navy/25 text-ed-navy group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-ed-on-band',
            ].join(' ')}
          >
            {entry.external ? (
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            ) : (
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </span>
        </span>
      </div>
    </>
  );

  if (entry.external) {
    return (
      <a
        href={entry.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return (
    <Link to={entry.href} className={className}>
      {body}
    </Link>
  );
}

/**
 * "Start here" band on the landing page: the city's most-used service entry
 * points, laid out as a three-up card grid with the online permit service
 * carried on a dark featured tile.
 */
export default function PopularStartingPoints() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="starting-points-heading"
      className="border-y border-ed-rule bg-ed-paper-2"
    >
      <Container className="py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="eyebrow text-ed-navy">{t('startingPoints.label')}</p>
            <h2
              id="starting-points-heading"
              className="mt-3 font-display text-[clamp(30px,4.5vw,48px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink"
            >
              {t('startingPoints.title')}
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ed-ink-2">
            {t('startingPoints.description')}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {popularStartingPoints.map((entry, index) => (
            <StartingPointCard key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
