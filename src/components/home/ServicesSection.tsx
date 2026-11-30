import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import CategoryGrid, { type CategoryGridItem } from './CategoryGrid';
import { useTranslation } from '../../hooks/useTranslation';
import { serviceCategories } from '../../data/yamlLoader';

type ServiceCategory = CategoryGridItem & { summary?: string };

export default function ServicesSection({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const { t } = useTranslation();

  // The home page gives the overview, not the detail: prefer each category's
  // one-line summary over the fuller description used on /services.
  const overview = (serviceCategories.categories as ServiceCategory[]).map(
    category => ({
      ...category,
      description: category.summary || category.description,
    })
  );

  return (
    <Section>
      <SectionHeader
        label={t('services.label')}
        title={title || t('services.title')}
        description={description || t('services.description')}
      />
      <CategoryGrid categories={overview} basePath="/services" />
      <div className="mt-8 flex justify-end">
        <Link
          to="/services"
          className="inline-flex h-11 items-center gap-2 border border-ed-navy bg-ed-navy px-5 text-sm font-medium text-white no-underline transition-colors hover:bg-ed-navy-ink"
        >
          {t('services.viewAll')}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </Section>
  );
}
