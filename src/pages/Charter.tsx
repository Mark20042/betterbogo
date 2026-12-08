import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check } from 'lucide-react';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import SEO from '../components/SEO';
import {
  charterOffices,
  charterStandards,
  type CharterService,
} from '../data/charterStandards';

const REVIEWED_DATE = '2026-12-07';

export default function Charter() {
  const { t } = useTranslation();
  const { hash } = useLocation();

  // The router scrolls to the top on navigation, so honour #service anchors
  // once the standards have rendered.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <>
      <SEO
        title="Citizens' Charter Service Standards"
        description="Requirements, steps, processing time, and fees for City of Bogo frontline services, transcribed from the published Citizens' Charter: treasurer, assessor, civil registrar, health, social welfare, Sangguniang Panlungsod, HRMO, engineering, agriculture, market, terminal, and tourism."
        keywords="City of Bogo Citizens Charter, service standards, requirements, fees, processing time, Bogo City Hall"
      />

      <main className="min-h-screen flex-grow bg-ed-paper text-ed-ink">
        <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
          <Container>
            <Breadcrumbs
              className="mb-8"
              items={[
                { label: t('common.home'), href: '/' },
                { label: t('navbar.services'), href: '/services' },
                { label: t('breadcrumbs.charter', "Citizens' Charter") },
              ]}
              onBand
            />
            <p className="eyebrow text-ed-stone">{t('charter.eyebrow')}</p>
            <h1 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('charter.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:mt-2.5 max-md:text-[15px] max-md:leading-snug">
              {t('charter.intro')}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-ed-on-band/70">
              {t('charter.stats', {
                services: charterStandards.length,
                offices: charterOffices.length,
                date: REVIEWED_DATE,
              })}
            </p>
          </Container>
        </section>

        <section className="py-10 max-md:py-6">
          <Container>
            <div className="grid grid-cols-[240px_minmax(0,1fr)] gap-12 max-lg:gap-8 max-md:grid-cols-1">
              <aside
                aria-label={t('charter.offices')}
                className="border-t border-ed-ink pt-5 md:sticky md:top-[calc(var(--header-height,0px)+1.5rem)] md:self-start"
              >
                <span className="eyebrow text-ed-ink-3">
                  {t('charter.offices')}
                </span>
                <ul className="mt-3 flex flex-col">
                  {charterOffices.map(office => (
                    <li key={office.slug}>
                      <a
                        href={`#office-${office.slug}`}
                        className="flex items-baseline justify-between gap-2 border-b border-ed-rule py-2 text-sm text-ed-ink-2 no-underline transition-colors hover:text-ed-navy"
                      >
                        <span>{office.name}</span>
                        <span className="font-mono text-[11px] text-ed-ink-4">
                          {office.services.length}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ed-navy no-underline transition-colors hover:text-ed-red"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('charter.allServices')}
                </Link>
              </aside>

              <div>
                <div className="border-l-4 border-ed-navy bg-ed-paper-2 p-5">
                  <p className="text-sm leading-relaxed text-ed-ink-2">
                    {t('charter.note')}
                  </p>
                </div>

                {charterOffices.map(office => (
                  <section
                    key={office.slug}
                    id={`office-${office.slug}`}
                    className="scroll-mt-24 pt-10"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ed-ink pb-3">
                      <h2 className="font-display text-[26px] font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                        {office.name}
                      </h2>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ed-ink-3">
                        {office.services.length}{' '}
                        {office.services.length === 1
                          ? t('charter.service')
                          : t('charter.services')}
                      </span>
                    </div>

                    <div className="divide-y divide-ed-rule">
                      {office.services.map(service => (
                        <ServiceCard key={service.id} service={service} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}

function ServiceCard({ service }: { service: CharterService }) {
  const { t } = useTranslation();

  return (
    <article id={service.id} className="scroll-mt-24 py-8">
      <div className="flex flex-wrap items-center gap-2.5">
        <Badge variant="navy">{service.office}</Badge>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-ink-4">
          {t('charter.charterEdition', { year: service.year })}
        </span>
      </div>

      <h3 className="mt-2.5 font-display text-[22px] font-semibold leading-tight tracking-[-0.005em] text-ed-ink max-md:text-[19px]">
        {service.service}
      </h3>
      <p className="mt-1.5 max-w-[680px] text-sm leading-relaxed text-ed-ink-2">
        {service.description}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-px border border-ed-rule bg-ed-rule max-sm:grid-cols-1">
        <div className="bg-ed-paper p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-ink-3">
            {t('charter.processingTime')}
          </dt>
          <dd className="mt-1 text-sm font-medium text-ed-ink">
            {service.duration}
          </dd>
        </div>
        <div className="bg-ed-paper p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-ink-3">
            {t('charter.fees')}
          </dt>
          <dd className="mt-1 text-sm font-medium text-ed-ink">
            {service.fee ?? t('charter.notStated')}
          </dd>
        </div>
      </dl>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-ink-3">
            {t('charter.requirements')}
          </h4>
          {service.requirements.length > 0 ? (
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ed-ink-2">
              {service.requirements.map(requirement => (
                <li key={requirement} className="flex gap-2">
                  <Check
                    aria-hidden="true"
                    className="mt-[3px] h-3.5 w-3.5 shrink-0 text-ed-navy"
                  />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ed-ink-3">
              {t('charter.noRequirements')}
            </p>
          )}
        </div>

        <div>
          <h4 className="font-mono text-[10px] uppercase tracking-[0.12em] text-ed-ink-3">
            {t('charter.steps')}
          </h4>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ed-ink-2 marker:text-ed-ink-4">
            {service.steps.map((step, index) => (
              <li key={`${step.action}-${index}`}>
                {step.action}
                {step.desk && (
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.08em] text-ed-ink-4">
                    {step.desk}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-ed-ink-4">
        {t('charter.clients', { clients: service.clients })}
      </p>
    </article>
  );
}
