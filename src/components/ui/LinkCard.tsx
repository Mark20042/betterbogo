import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface LinkCardProps {
  /** Destination. Omit to render a static card with the same look. */
  to?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export default function LinkCard({
  to,
  title,
  description,
  eyebrow,
  icon,
  className,
}: LinkCardProps) {
  const body = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ed-navy/75 via-ed-moss/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-start justify-between gap-3">
        {icon && (
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ed-rule bg-ed-navy-tint text-ed-navy transition-[transform,background-color,border-color,color] duration-300 ease-out group-hover:-rotate-6 group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-ed-on-band">
            {icon}
          </span>
        )}
        {to && (
          <span
            aria-hidden="true"
            className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ed-rule-strong/70 text-ed-ink-3 transition-colors duration-300 group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-ed-on-band"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>

      <div className={cn('relative flex flex-1 flex-col', icon && 'mt-5')}>
        {eyebrow && <span className="eyebrow text-ed-navy">{eyebrow}</span>}
        <h3
          className={cn(
            'font-display text-[19px] font-bold leading-[1.24] tracking-[-0.015em] text-ed-ink transition-colors group-hover:text-ed-navy',
            eyebrow && 'mt-2'
          )}
        >
          {title}
        </h3>
        {description && (
          <p className="mt-2 max-w-[620px] text-sm leading-relaxed text-ed-ink-2">
            {description}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2.5 pt-5" aria-hidden>
          <span className="h-[2px] w-6 bg-ed-rule-strong transition-all duration-300 group-hover:w-11 group-hover:bg-ed-navy" />
          <span className="h-px flex-1 bg-ed-rule" />
        </div>
      </div>
    </>
  );

  const shell = cn(
    'group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline shadow-[0_1px_2px_rgba(27,42,34,0.05),0_14px_32px_-26px_rgba(27,42,34,0.35)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ed-rule-strong hover:shadow-[0_24px_44px_-28px_rgba(27,42,34,0.48)]',
    className
  );

  return to ? (
    <Link to={to} className={shell}>
      {body}
    </Link>
  ) : (
    <div className={shell}>{body}</div>
  );
}
