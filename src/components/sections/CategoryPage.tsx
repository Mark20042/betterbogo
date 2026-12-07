import * as LucideIcons from 'lucide-react';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Breadcrumbs from '../ui/Breadcrumbs';
import Notice from '../ui/Notice';
import PageList from './PageList';
import { useTranslation } from 'react-i18next';
import type { Category, CategoryIndex } from '../../data/yamlLoader';

interface CategoryPageProps {
  category: Category | undefined;
  index: CategoryIndex;
  loading: boolean;
  basePath: string;
}

/** Shared body for a single Services or Government category. */
export default function CategoryPage({
  category,
  index,
  loading,
  basePath,
}: CategoryPageProps) {
  const { t } = useTranslation();

  if (!category) {
    return (
      <Section>
        <Breadcrumbs className="mb-8" />
        <Notice
          title={t('categoryPage.notFoundTitle')}
          description={t('categoryPage.notFoundDescription')}
        />
      </Section>
    );
  }

  const Icon = LucideIcons[category.icon as keyof typeof LucideIcons] as
    React.ComponentType<{ className?: string }> | undefined;

  // The index can rename the category heading (e.g. Ordinances & Resolutions).
  const title = index.title
    ? t(`categories.${category.slug}.indexTitle`, index.title)
    : t(`categories.${category.slug}.name`, category.category);
  const description = index.description
    ? t(`categories.${category.slug}.indexDescription`, index.description)
    : t(`categories.${category.slug}.description`, category.description);

  return (
    <>
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" onBand />
          {Icon && <Icon className="mb-4 h-8 w-8 text-ed-stone" />}
          <div className="max-w-[850px]">
            <h1 className="font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {description}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        {loading ? (
          <Notice description={t('common.loadingPages')} />
        ) : (
          <PageList
            pages={index.pages}
            layout={index.layout}
            basePath={`${basePath}/${category.slug}`}
            eyebrow={t(`categories.${category.slug}.name`, category.category)}
          />
        )}
      </Section>
    </>
  );
}
