import type { ReactNode } from 'react';
import {
  Ambulance,
  ArrowRight,
  Flame,
  Mail,
  MapPin,
  PhoneCall,
  Shield,
  ShieldAlert,
  Siren,
} from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Container from '../components/ui/Container';
import SEO from '../components/SEO';

type EmergencyLine = {
  id: string;
  title: string;
  numbers: { label: string; tel: string }[];
  description: string;
  Icon: typeof Siren;
};

const EMERGENCY_LINES: EmergencyLine[] = [
  {
    id: 'national',
    title: 'National emergency hotline',
    numbers: [{ label: '911', tel: '911' }],
    description:
      'Police, fire, medical, and other urgent emergencies anywhere in the city.',
    Icon: Siren,
  },
  {
    id: 'commandCenter',
    title: 'Bogo City Command Center',
    numbers: [{ label: '0995-614-6128', tel: '+639956146128' }],
    description:
      'City command centre for fire, medical, disaster, and other urgent incidents.',
    Icon: PhoneCall,
  },
  {
    id: 'cbdrrmo',
    title: 'CBDRRMO operations',
    numbers: [{ label: '0945-685-2435', tel: '+639456852435' }],
    description:
      'Disaster response, rescue, and evacuation coordination, staffed 24 hours a day.',
    Icon: ShieldAlert,
  },
  {
    id: 'police',
    title: 'Bogo City Police Station',
    numbers: [
      { label: '0905-600-2028', tel: '+639056002028' },
      { label: '0921-236-5637', tel: '+639212365637' },
    ],
    description:
      'Police response, blotter reports, and public safety assistance.',
    Icon: Shield,
  },
  {
    id: 'fire',
    title: 'Bogo City Fire Station',
    numbers: [{ label: '0917-127-9158', tel: '+639171279158' }],
    description:
      'Fire response, rescue assistance, and fire safety inspections.',
    Icon: Flame,
  },
  {
    id: 'medical',
    title: 'Emergency medical services',
    numbers: [{ label: '(032) 434-7204', tel: '+63324347204' }],
    description:
      'Call Cebu Provincial Hospital – Bogo City for urgent medical help.',
    Icon: Ambulance,
  },
];

const SOURCES = [
  {
    label: 'City of Bogo — official website',
    href: 'https://cityofbogocebu.gov.ph',
    external: true,
  },
  {
    label: 'City Government of Bogo — Citizen’s Charter',
    href: 'https://cityofbogocebu.gov.ph/citizens-charter/',
    external: true,
  },
  {
    label: 'BetterBogo — Department & office heads',
    href: '/government/departments/department-heads',
    external: false,
  },
  {
    label: 'BetterBogo — Emergency hotlines guide',
    href: '/services/disaster-preparedness/emergency-hotlines-and-disaster-response',
    external: false,
  },
];

const sourceLinkClass =
  'underline decoration-ed-rule-strong underline-offset-4 hover:text-ed-navy hover:decoration-ed-navy';

function EmergencyCard({ line }: { line: EmergencyLine }) {
  const { t } = useTranslation();
  const { id, title, numbers, description, Icon } = line;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-ed-rule bg-ed-paper p-6 shadow-[0_1px_2px_rgba(27,42,34,0.06)]">
      <span className="grid h-9 w-9 place-items-center rounded-lg border border-ed-rule bg-ed-paper-2 text-ed-navy">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-ed-ink">
        {t(`contact.lines.${id}.title`, title)}
      </h3>
      <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
        {numbers.map(number => (
          <a
            key={number.tel}
            href={`tel:${number.tel}`}
            className="font-display text-lg font-bold tabular-nums text-ed-ink underline-offset-4 hover:text-ed-navy hover:underline"
          >
            {number.label}
          </a>
        ))}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-ed-ink-2">
        {t(`contact.lines.${id}.description`, description)}
      </p>
    </article>
  );
}

function OfficeCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-ed-rule bg-ed-paper p-6">
      <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-ed-ink">
        {title}
      </h3>
      <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-ed-ink-2">
        {children}
      </div>
    </article>
  );
}

export default function Contact() {
  const { t } = useTranslation();

  return (
    <main className="flex-grow">
      <SEO
        title="Contact the City of Bogo"
        description="Emergency hotlines and City Hall contacts for the City of Bogo, Cebu — 911, the City Command Center, CBDRRMO, police, fire, and hospital numbers, plus the office directory."
        keywords="Bogo City contact, Bogo City emergency hotlines, Bogo City Hall contact, CBDRRMO Bogo, Bogo City police hotline"
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs
            className="mb-8"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact', href: '/contact' },
            ]}
            onBand
          />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-stone">
              {t('contact.eyebrow')}
            </span>
            <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-none tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
              {t('contact.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
              {t('contact.intro')}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ed-paper py-14 md:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <span className="eyebrow text-ed-navy">
                {t('contact.helpEyebrow')}
              </span>
              <h2 className="mt-3 font-display text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ed-ink">
                {t('contact.helpTitle')}
              </h2>
            </div>
            <p className="pb-1 text-sm text-ed-ink-2">
              {t('contact.helpNote')}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_LINES.map(line => (
              <EmergencyCard key={line.title} line={line} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ed-paper-2 py-14 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <OfficeCard title={t('contact.offices.mayor.title')}>
              <p>
                <span className="text-ed-ink-4">
                  {t('contact.offices.mayor.email')}{' '}
                </span>
                <a
                  href="mailto:cityofbogo.cebu@gmail.com"
                  className="text-ed-navy underline decoration-ed-rule-strong underline-offset-4 hover:decoration-ed-navy"
                >
                  cityofbogo.cebu@gmail.com
                </a>
              </p>
              <p>
                <span className="text-ed-ink-4">
                  {t('contact.offices.mayor.visit')}{' '}
                </span>
                {t('contact.offices.cdrrmo.address')}
              </p>
            </OfficeCard>

            <OfficeCard title={t('contact.offices.cdrrmo.title')}>
              <p>{t('contact.offices.cdrrmo.address')}</p>
              <p>{t('contact.offices.cdrrmo.note')}</p>
            </OfficeCard>

            <OfficeCard title={t('contact.offices.findOffice.title')}>
              <p>{t('contact.offices.findOffice.body')}</p>
              <p className="pt-2">
                <Link
                  to="/government/departments/department-heads"
                  className="inline-flex items-center gap-1.5 font-semibold text-ed-ink hover:text-ed-navy"
                >
                  {t('contact.offices.findOffice.link')}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            </OfficeCard>

            <OfficeCard title={t('contact.offices.health.title')}>
              <p>{t('contact.offices.health.body')}</p>
              <p className="pt-2">
                <Link
                  to="/government/facilities/health"
                  className="inline-flex items-center gap-1.5 font-semibold text-ed-ink hover:text-ed-navy"
                >
                  {t('contact.offices.health.link')}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            </OfficeCard>
          </div>

          <div className="mt-10 border border-ed-rule border-l-4 border-l-ed-gold bg-ed-paper p-6">
            <p className="text-[15px] leading-relaxed text-ed-ink-2">
              <strong className="font-semibold text-ed-ink">
                {t('contact.checkedTitle')}
              </strong>{' '}
              {t('contact.checkedBody')}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ed-ink-2">
              {SOURCES.map(source => (
                <li key={source.href} className="flex gap-2.5">
                  <span aria-hidden className="text-ed-ink-4">
                    •
                  </span>
                  {source.external ? (
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={sourceLinkClass}
                    >
                      {source.label}
                    </a>
                  ) : (
                    <Link to={source.href} className={sourceLinkClass}>
                      {source.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ed-ink-2">
            <span className="inline-flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-ed-navy" aria-hidden />
              {t('contact.trunklines')}{' '}
              <a
                href="tel:+63322605310"
                className="font-medium text-ed-navy hover:underline"
              >
                (032) 260-5310
              </a>
              <span aria-hidden>/</span>
              <a
                href="tel:+63322605311"
                className="font-medium text-ed-navy hover:underline"
              >
                (032) 260-5311
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-ed-navy" aria-hidden />
              <a
                href="mailto:cityofbogo.cebu@gmail.com"
                className="font-medium text-ed-navy hover:underline"
              >
                cityofbogo.cebu@gmail.com
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ed-navy" aria-hidden />
              New Bogo City Hall, Brgy. Cayang, Bogo City
            </span>
          </p>
        </Container>
      </section>
    </main>
  );
}
