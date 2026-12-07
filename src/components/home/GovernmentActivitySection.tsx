import Section from '../ui/Section';
import Container from '../ui/Container';
import Breadcrumbs from '../ui/Breadcrumbs';
import CategoryGrid, { type CategoryGridItem } from './CategoryGrid';
import { useTranslation } from '../../hooks/useTranslation';
import { governmentCategories } from '../../data/yamlLoader';

interface GovernmentActivitySectionProps {
  title?: string;
  description?: string;
}

export default function GovernmentActivitySection({
  title,
  description,
}: GovernmentActivitySectionProps = {}) {
  const { t } = useTranslation();

  return (
    <>
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" onBand />
          <span className="eyebrow text-ed-stone">
            {t('governmentActivity.label')}
          </span>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
            {title || t('governmentActivity.title')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
            {description || t('governmentActivity.description')}
          </p>
        </Container>
      </section>

      <Section>
        <CategoryGrid
          categories={governmentCategories.categories as CategoryGridItem[]}
          basePath="/government"
        />
      </Section>
    </>
  );
}
