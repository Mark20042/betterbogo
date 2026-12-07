import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import {
  popularStartingPoints,
  type StartingPoint,
} from '../../data/startingPoints';

function StartingPointCard({
  entry,
  index,
}: {
  entry: StartingPoint;
  index: number;
}) {
  const { t } = useTranslation();
  const featured = index === 0;

  const className = [
    'group relative flex flex-col p-6 no-underline transition-colors duration-300 md:p-7',
    featured
      ? 'bg-ed-navy-2 text-ed-on-band hover:bg-ed-navy-ink'
      : 'bg-ed-paper text-ed-ink hover:bg-ed-paper-2',
  ].join(' ');

  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span
          className={[
            'font-mono text-[11px] tracking-[0.16em]',
            featured ? 'text-ed-seal' : 'text-ed-ink-4',
          ].join(' ')}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        {entry.online && (
          <span
            className={[
              'rounded-full px-2.5 py-[3px] font-mono text-[10px] uppercase tracking-[0.14em]',
              featured
                ? 'bg-ed-seal text-ed-ink'
                : 'bg-ed-navy-tint text-ed-navy',
            ].join(' ')}
          >
            {t('startingPoints.online', 'Online')}
          </span>
        )}
      </div>

      <h3
        className={[
          'mt-5 max-w-[18ch] font-display text-[21px] font-bold leading-[1.2] tracking-[-0.02em]',
          featured ? 'text-ed-on-band' : 'text-ed-ink',
        ].join(' ')}
      >
        {t(`startingPoints.items.${entry.id}.title`, entry.title)}
      </h3>

      <p
        className={[
          'mt-2.5 text-sm leading-relaxed',
          featured ? 'text-ed-on-band/75' : 'text-ed-ink-2',
        ].join(' ')}
      >
        {t(`startingPoints.items.${entry.id}.description`, entry.description)}
      </p>

      <span
        className={[
          'mt-auto inline-flex items-center gap-2.5 pt-7 text-sm font-semibold whitespace-nowrap',
          featured ? 'text-ed-on-band' : 'text-ed-navy',
        ].join(' ')}
      >
        {t(`startingPoints.items.${entry.id}.action`, entry.action)}
        <span
          className={[
            'grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5',
            featured
              ? 'border-ed-on-band/30'
              : 'border-ed-navy/20 group-hover:border-ed-navy/40',
          ].join(' ')}
        >
          {entry.external ? (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
      </span>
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
 * points, laid out as one hairline-divided three-up panel with the online
 * permit service carried on a dark featured tile.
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

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ed-rule bg-ed-rule shadow-[0_1px_2px_rgba(27,42,34,0.05),0_18px_40px_-32px_rgba(27,42,34,0.45)] md:grid-cols-3">
          {popularStartingPoints.map((entry, index) => (
            <StartingPointCard key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
