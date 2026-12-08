import { Check, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import SEO from '../SEO';
import {
  CITIZENS_CHARTER_SOURCE,
  ELECTED_COUNCILORS,
  EX_OFFICIO_COUNCILORS,
  PRESIDING_OFFICER,
  type OfficialRecord,
} from '../../data/bogoOfficials';

function OfficialCard({ official }: { official: OfficialRecord }) {
  const { t } = useTranslation();

  return (
    <article className="flex h-full flex-col rounded-2xl border border-ed-rule bg-ed-paper p-6">
      <div className="flex items-center gap-4">
        <img
          src={official.image}
          alt={`${official.name}, ${official.role}`}
          loading="lazy"
          className="h-20 w-20 shrink-0 rounded-full border border-ed-rule bg-ed-paper-2 object-cover"
        />
        <div className="min-w-0">
          <span className="eyebrow text-ed-navy">{official.role}</span>
          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ed-ink">
            {official.name}
          </h3>
        </div>
      </div>

      {official.committees.length > 0 && (
        <div className="mt-5 border-t border-ed-rule pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-4">
            {t('legislative.committee')}
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ed-ink-2">
            {official.committees.map(committee => (
              <li key={committee} className="flex gap-2">
                <Check
                  aria-hidden="true"
                  className="mt-[2px] h-3.5 w-3.5 shrink-0 text-ed-navy"
                />
                <span>{committee}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default function LegislativeDepartmentView() {
  const { t } = useTranslation();
  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('categories.departments.name'),
      href: '/government/departments',
    },
    {
      label: t('legislative.title'),
      href: '/government/departments/legislative',
    },
  ];

  return (
    <>
      <SEO
        title="8th Sangguniang Panlungsod — City of Bogo, Cebu"
        description="Presiding Officer, 10 elected City Councilors, and ex-officio ABC and SKF Presidents of the 8th Sangguniang Panlungsod of the City of Bogo, Cebu (2025–2028) with committee chairmanships."
        keywords="8th Sangguniang Panlungsod, Bogo City Councilors, Carlo Jose Martinez, Bogo City Legislative Department"
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">
              {t('legislative.eyebrow')}
            </span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('legislative.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {t('legislative.intro')}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="mb-12 text-center">
          <span className="eyebrow text-ed-navy">
            {t('legislative.presiding')}
          </span>
          <div className="mx-auto mt-4 flex max-w-2xl flex-col items-center gap-5 rounded-2xl border border-ed-rule bg-ed-paper p-6 text-center sm:p-8">
            <img
              src={PRESIDING_OFFICER.image}
              alt={`${PRESIDING_OFFICER.name}, ${PRESIDING_OFFICER.role}`}
              className="h-28 w-28 shrink-0 rounded-2xl border border-ed-rule bg-ed-paper-2 object-cover object-top"
            />
            <div>
              <span className="eyebrow text-ed-navy">
                {t('legislative.presidingRole')}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ed-ink">
                {PRESIDING_OFFICER.name}
              </h2>
              <p className="mx-auto mt-2 max-w-[600px] text-[15px] leading-relaxed text-ed-ink-2">
                {t('legislative.presidingBody')}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="eyebrow text-ed-navy">
                {t('legislative.elected')}
              </span>
              <Heading level={2} className="mt-2 mb-0">
                {t('legislative.councilors', {
                  count: ELECTED_COUNCILORS.length,
                })}
              </Heading>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ELECTED_COUNCILORS.map(official => (
              <OfficialCard key={official.slug} official={official} />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <span className="eyebrow text-ed-navy">
            {t('legislative.sectoral')}
          </span>
          <Heading level={2} className="mt-2 mb-6">
            {t('legislative.exOfficio', {
              count: EX_OFFICIO_COUNCILORS.length,
            })}
          </Heading>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EX_OFFICIO_COUNCILORS.map(official => (
              <OfficialCard key={official.slug} official={official} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/60 px-6 py-4 text-sm text-ed-ink-2">
          <span>{t('legislative.sourceNote')}</span>
          <div className="flex flex-wrap gap-4">
            <a
              href={CITIZENS_CHARTER_SOURCE.posters.officials}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              {t('legislative.viewPoster')}{' '}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={CITIZENS_CHARTER_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              {t('legislative.charter')}{' '}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
