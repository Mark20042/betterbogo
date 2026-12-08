import * as LucideIcons from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LinkCard from '../ui/LinkCard';

export interface CategoryGridItem {
  category: string;
  slug: string;
  description: string;
  icon: string;
}

const getIcon = (name: string) => {
  const IconComponent = LucideIcons[
    name as keyof typeof LucideIcons
  ] as React.ComponentType<{ className?: string }>;
  return IconComponent ? <IconComponent className="h-5 w-5" /> : null;
};

export default function CategoryGrid({
  categories,
  basePath,
  useSummary = false,
  trailingCard,
}: {
  categories: CategoryGridItem[];
  basePath: string;
  /** Prefer the shorter home-page summary over the full description. */
  useSummary?: boolean;
  /** Optional card rendered at the end of the grid (e.g. a "View all" tile). */
  trailingCard?: React.ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {categories.map(category => (
        <LinkCard
          key={category.slug}
          to={`${basePath}/${category.slug}`}
          icon={getIcon(category.icon)}
          title={t(`categories.${category.slug}.name`, category.category)}
          description={
            useSummary
              ? t(`categories.${category.slug}.summary`, category.description)
              : t(
                  `categories.${category.slug}.description`,
                  category.description
                )
          }
        />
      ))}
      {trailingCard}
    </div>
  );
}
