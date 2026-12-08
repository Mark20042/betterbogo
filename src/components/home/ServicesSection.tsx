import { Link } from 'react-router';
import { ArrowRight, LayoutGrid } from 'lucide-react';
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

  const viewAllCard = (
    <Link
      to="/services"
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-ed-navy-ink bg-gradient-to-br from-ed-navy-2 via-ed-navy-ink to-ed-navy-ink p-6 text-ed-on-band no-underline shadow-[0_2px_4px_rgba(27,42,34,0.12),0_16px_36px_-24px_rgba(27,42,34,0.48)] ring-1 ring-inset ring-ed-on-band/10 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-ed-moss/55 hover:shadow-[0_24px_44px_-24px_rgba(27,42,34,0.6)]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ed-moss/90 via-ed-seal/60 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 -z-10 h-36 w-36 rounded-full bg-ed-moss/15 opacity-55 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ed-on-band/15 bg-ed-on-band/10 text-ed-seal transition-[transform,background-color,border-color] duration-300 ease-out group-hover:-rotate-6 group-hover:border-ed-moss/45 group-hover:bg-ed-moss/20">
          <LayoutGrid className="h-5 w-5" aria-hidden />
        </span>
        <span
          aria-hidden
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ed-on-band/20 text-ed-on-band/75 transition-colors duration-300 group-hover:border-ed-moss/55 group-hover:bg-ed-moss/20 group-hover:text-ed-on-band"
        >
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
        </span>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="font-display text-[19px] font-bold leading-[1.24] tracking-[-0.015em] text-ed-on-band">
          {t('services.viewAll')}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ed-on-band/80">
          {t('chatbot.notices.services.body')}
        </p>

        <div className="mt-auto flex items-center gap-2.5 pt-5" aria-hidden>
          <span className="h-[2px] w-7 bg-ed-moss transition-all duration-300 group-hover:w-12" />
          <span className="h-px flex-1 bg-ed-on-band/15" />
        </div>
      </div>
    </Link>
  );

  return (
    <Section>
      <SectionHeader
        label={t('services.label')}
        title={title || t('services.title')}
        description={description || t('services.description')}
        action={
          <Link
            to="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ed-navy no-underline transition-colors hover:text-ed-ink"
          >
            <span className="underline decoration-ed-navy/30 underline-offset-4 group-hover:decoration-ed-navy">
              {t('services.viewAll')}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        }
      />
      <CategoryGrid
        categories={overview}
        basePath="/services"
        useSummary
        trailingCard={viewAllCard}
      />
    </Section>
  );
}
