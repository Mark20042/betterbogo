import LinkCard from '../ui/LinkCard';
import type { Subcategory } from '../../data/yamlLoader';

interface PageListProps {
  pages: Subcategory[];
  layout?: 'list' | 'grid';
  /** Base path for links; pages render as static cards when omitted. */
  basePath?: string;
  /** Mono label shown above each title, e.g. the parent category. */
  eyebrow?: string;
}

export default function PageList({
  pages,
  layout = 'list',
  basePath,
  eyebrow,
}: PageListProps) {
  return (
    <div
      className={
        layout === 'grid'
          ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid grid-cols-1 gap-5 sm:grid-cols-2'
      }
    >
      {pages.map((page, i) => (
        <LinkCard
          key={page.slug ?? i}
          to={basePath && page.slug ? `${basePath}/${page.slug}` : undefined}
          eyebrow={eyebrow}
          title={page.name}
          description={page.description}
        />
      ))}
    </div>
  );
}
