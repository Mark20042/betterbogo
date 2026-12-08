import React from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
  /** Light-on-dark treatment for page header bands. */
  onBand?: boolean;
}

const capitalize = (label: string) =>
  label ? label.charAt(0).toUpperCase() + label.slice(1) : '';

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  className = '',
  onBand = false,
}) => {
  const location = useLocation();
  const { t } = useTranslation();

  // Generate breadcrumbs from current path if no items provided
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [
      { label: t('common.home'), href: '/' },
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === pathSegments.length - 1;

      // Convert segment to readable label, preferring a translation key
      const fallback = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      const label = t(`breadcrumbs.${segment}`, fallback);

      breadcrumbs.push({
        label,
        href: isLast ? undefined : currentPath,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbItems = items || generateBreadcrumbs();
  const lastIndex = breadcrumbItems.length - 1;

  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', className)}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-x-2 gap-y-1',
          onBand ? 'text-ed-on-band/80' : 'text-ed-ink-2'
        )}
      >
        {breadcrumbItems.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && (
              <span
                aria-hidden
                className={
                  onBand ? 'text-ed-on-band/45' : 'text-ed-rule-strong'
                }
              >
                /
              </span>
            )}
            {item.href && index !== lastIndex ? (
              <Link
                to={item.href}
                className={cn(
                  'underline underline-offset-4 transition-colors',
                  onBand
                    ? 'text-ed-on-band/75 decoration-ed-on-band/35 hover:text-ed-on-band hover:decoration-ed-on-band'
                    : 'text-ed-navy decoration-ed-navy/35 hover:text-ed-navy-ink hover:decoration-ed-navy'
                )}
              >
                {capitalize(item.label)}
              </Link>
            ) : (
              <span
                className={cn(
                  'font-semibold',
                  onBand ? 'text-ed-on-band' : 'text-ed-ink'
                )}
                aria-current="page"
              >
                {capitalize(item.label)}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
