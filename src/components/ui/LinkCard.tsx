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
      <div className="relative flex items-start justify-between gap-4">
        {icon && (
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ed-navy text-ed-on-band transition-transform duration-300 ease-out group-hover:-rotate-6">
            {icon}
          </span>
        )}
        {to && (
          <span
            aria-hidden="true"
            className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ed-rule-strong/70 text-ed-ink-3 transition-colors duration-300 group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-ed-on-band"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>

      <div className={cn('relative flex flex-1 flex-col', icon && 'mt-5')}>
        {eyebrow && <span className="eyebrow text-ed-navy">{eyebrow}</span>}
        <h3
          className={cn(
            'font-display text-[21px] font-semibold leading-[1.22] tracking-[-0.01em] text-ed-ink transition-colors group-hover:text-ed-navy',
            eyebrow && 'mt-2.5'
          )}
        >
          {title}
        </h3>
        {description && (
          <p className="mt-2.5 max-w-[620px] text-[15px] leading-relaxed text-ed-ink-2">
            {description}
          </p>
        )}
      </div>
    </>
  );

  const shell = cn(
    'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline shadow-[0_1px_2px_rgba(27,42,34,0.06)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ed-rule-strong hover:shadow-[0_26px_44px_-30px_rgba(27,42,34,0.55)]',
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
