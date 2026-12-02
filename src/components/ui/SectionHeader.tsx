import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  label?: React.ReactNode;
  index?: string;
  className?: string;
  action?: React.ReactNode;
}

/**
 * Broadsheet-style section opener: an optional figure and mono label sitting
 * on an ink rule, followed by the section title and lede.
 */
export default function SectionHeader({
  title,
  description,
  label,
  index,
  className,
  action,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-10 max-md:mb-8', className)}>
      {(index || label) && (
        <div className="flex items-baseline gap-4 border-b border-ed-ink pb-4">
          {index && (
            <span className="font-display text-[clamp(32px,4vw,48px)] font-bold leading-none text-ed-navy">
              {index}
            </span>
          )}
          {label && (
            <span className="eyebrow tracking-[0.2em] text-ed-navy">
              {label}
            </span>
          )}
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="max-w-[850px] font-display text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ed-ink">
          {title}
        </h2>
        {action && <div className="ml-auto shrink-0 pb-1">{action}</div>}
      </div>
      {description && (
        <p className="mt-3 max-w-[720px] text-lg leading-relaxed text-ed-ink-2 max-md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
