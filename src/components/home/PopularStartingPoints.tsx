import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import {
  popularStartingPoints,
  type StartingPoint,
} from '../../data/startingPoints';

function StartingPointRow({
  entry,
  index,
}: {
  entry: StartingPoint;
  index: number;
}) {
  const className =
    'group grid grid-cols-[2.25rem_1fr_auto] items-start gap-x-5 gap-y-3 border-b border-ed-rule py-6 text-ed-ink no-underline transition-colors hover:bg-ed-paper/70 max-md:grid-cols-[2.25rem_1fr] max-md:py-5';

  const body = (
    <>
      <span className="pt-1 font-mono text-[11px] tracking-[0.12em] text-ed-ink-3">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.01em] text-ed-ink transition-colors group-hover:text-ed-navy max-md:text-[18px]">
            {entry.title}
          </h3>
          {entry.online && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-navy">
              Online
            </span>
          )}
        </div>
        <p className="mt-1.5 max-w-[560px] text-sm leading-relaxed text-ed-ink-2">
          {entry.description}
        </p>
      </div>

      <span className="inline-flex items-center gap-2 whitespace-nowrap pt-1 text-sm font-semibold text-ed-navy transition-colors group-hover:text-ed-ink max-md:col-start-2 max-md:pt-0">
        {entry.action}
        {entry.external ? (
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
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
 * "Start here" band on the landing page: a rule-divided shortlist of the
 * city's most-used service entry points.
 */
export default function PopularStartingPoints() {
  return (
    <section
      aria-labelledby="starting-points-heading"
      className="border-y border-ed-rule bg-ed-paper-2"
    >
      <Container className="py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="eyebrow text-ed-navy">Start here</p>
            <h2
              id="starting-points-heading"
              className="mt-3 font-display text-[clamp(30px,4.5vw,48px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink"
            >
              Popular starting points
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ed-ink-2">
            When a service is available online, we take you straight to the
            official city page. Otherwise, every shortcut opens a step-by-step
            guide.
          </p>
        </div>

        <div className="mt-10 border-t border-ed-ink">
          {popularStartingPoints.map((entry, index) => (
            <StartingPointRow key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
