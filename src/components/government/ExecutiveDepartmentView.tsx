import { Check, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import { Heading } from '../ui/Heading';
import LinkCard from '../ui/LinkCard';
import Section from '../ui/Section';
import SEO from '../SEO';
import {
  CITIZENS_CHARTER_SOURCE,
  DEPARTMENT_HEADS,
  EXECUTIVE_OFFICIALS,
} from '../../data/bogoOfficials';

export default function ExecutiveDepartmentView() {
  const { t } = useTranslation();
  const breadcrumbs = [
    { label: t('common.home'), href: '/' },
    { label: t('navbar.government'), href: '/government' },
    {
      label: t('categories.departments.name'),
      href: '/government/departments',
    },
    { label: t('executive.title'), href: '/government/departments/executive' },
  ];

  return (
    <>
      <SEO
        title="Executive Department — City of Bogo, Cebu"
        description="City Mayor Hon. Maria Cielo A. Martinez and City Vice Mayor Hon. Atty. Carlo Jose A. Martinez of the City of Bogo, Cebu (2025–2028 term), mandates, and official City Hall contacts."
        keywords="City Mayor Bogo, Vice Mayor Bogo, Maria Cielo Martinez, Carlo Jose Martinez, Bogo City Hall, Executive Department"
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">{t('executive.term')}</span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('executive.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {t('executive.intro')}
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {EXECUTIVE_OFFICIALS.map(official => (
            <article
              key={official.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-ed-rule bg-ed-paper"
            >
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
                <img
                  src={official.image}
                  alt={`${official.name}, ${official.role} of the City of Bogo`}
                  className="h-36 w-36 shrink-0 rounded-2xl border border-ed-rule object-cover object-top bg-ed-paper-2 sm:h-40 sm:w-40"
                />
                <div className="min-w-0">
                  <span className="eyebrow text-ed-navy">{official.role}</span>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-ed-ink">
                    {official.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-ed-ink-4">
                    {t('executive.termLabel')}: {official.term} ·{' '}
                    {official.branch}
                  </p>
                </div>
              </div>

              {official.mandates && official.mandates.length > 0 && (
                <div className="flex-1 border-t border-ed-rule bg-ed-paper-2/50 px-6 py-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                    {t('executive.mandates')}
                  </h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ed-ink-2">
                    {official.mandates.map(item => (
                      <li key={item} className="flex gap-2.5">
                        <Check
                          aria-hidden="true"
                          className="mt-[3px] h-4 w-4 shrink-0 text-ed-navy"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-ed-rule bg-ed-paper p-6 md:p-8">
          <span className="eyebrow text-ed-navy">
            {t('executive.directoryEyebrow')}
          </span>
          <Heading level={2} className="mt-2">
            {t('executive.contactTitle')}
          </Heading>
          <p className="mt-2 max-w-[740px] text-[15px] leading-relaxed text-ed-ink-2">
            {t('executive.contactIntroBefore')}{' '}
            <a
              href={CITIZENS_CHARTER_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ed-navy underline underline-offset-4"
            >
              cityofbogocebu.gov.ph
            </a>{' '}
            {t('executive.contactIntroAfter')}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-ed-rule bg-ed-paper-2/50 p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                <MapPin className="h-4 w-4 text-ed-navy" />
                {t('executive.address')}
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ed-ink">
                New Bogo City Hall Compound, Buac, Brgy. Cayang, Bogo City, Cebu
                6010
              </dd>
            </div>

            <div className="rounded-xl border border-ed-rule bg-ed-paper-2/50 p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                <Phone className="h-4 w-4 text-ed-navy" />
                {t('executive.trunklines')}
              </dt>
              <dd className="mt-2 space-y-1 text-[15px] text-ed-ink">
                <div>
                  <a
                    href="tel:+63322605310"
                    className="font-medium text-ed-navy hover:underline"
                  >
                    (032) 260-5310
                  </a>{' '}
                  /{' '}
                  <a
                    href="tel:+63322605311"
                    className="font-medium text-ed-navy hover:underline"
                  >
                    (032) 260-5311
                  </a>
                </div>
                <div className="text-sm text-ed-ink-2">
                  CPH – Bogo City:{' '}
                  <a
                    href="tel:+63324347204"
                    className="text-ed-navy hover:underline"
                  >
                    (032) 434-7204
                  </a>
                </div>
              </dd>
            </div>

            <div className="rounded-xl border border-ed-rule bg-ed-paper-2/50 p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                <Mail className="h-4 w-4 text-ed-navy" />
                {t('executive.channels')}
              </dt>
              <dd className="mt-2 space-y-1 text-[15px] text-ed-ink">
                <div>
                  <a
                    href="mailto:cityofbogo.cebu@gmail.com"
                    className="text-ed-navy hover:underline"
                  >
                    cityofbogo.cebu@gmail.com
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <a
                    href="https://cityofbogocebu.gov.ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ed-navy hover:underline"
                  >
                    {t('executive.website')}{' '}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.facebook.com/lgubogo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ed-navy hover:underline"
                  >
                    {t('executive.facebook')}{' '}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <LinkCard
            to="/government/departments/legislative"
            eyebrow={t('executive.legislativeEyebrow')}
            title={t('executive.legislativeTitle')}
            description={t('executive.legislativeDescription')}
          />
          <LinkCard
            to="/government/departments/department-heads"
            eyebrow={t('executive.headsEyebrow')}
            title={t('executive.headsTitle', {
              count: DEPARTMENT_HEADS.length,
            })}
            description={t('executive.headsDescription')}
          />
        </div>
      </Section>
    </>
  );
}
