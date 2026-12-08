import { useState } from 'react';
import {
  Ambulance,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Flame,
  HeartPulse,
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
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import SEO from '../components/SEO';

type EmergencyLine = {
  id: string;
  title: string;
  badge: string;
  numbers: { label: string; tel: string }[];
  description: string;
  Icon: typeof Siren;
};

const EMERGENCY_LINES: EmergencyLine[] = [
  {
    id: 'national',
    title: 'National emergency hotline',
    badge: '24/7 Urgent',
    numbers: [{ label: '911', tel: '911' }],
    description:
      'Police, fire, medical, and other urgent emergencies anywhere in the city.',
    Icon: Siren,
  },
  {
    id: 'commandCenter',
    title: 'Bogo City Command Center',
    badge: 'City 24/7 Desk',
    numbers: [{ label: '0995-614-6128', tel: '+639956146128' }],
    description:
      'City command center for fire, medical, disaster, and urgent incidents in Bogo.',
    Icon: PhoneCall,
  },
  {
    id: 'cbdrrmo',
    title: 'CBDRRMO operations',
    badge: 'Rescue & Disaster',
    numbers: [{ label: '0945-685-2435', tel: '+639456852435' }],
    description:
      'Disaster response, rescue, and evacuation coordination, staffed 24 hours a day.',
    Icon: ShieldAlert,
  },
  {
    id: 'police',
    title: 'Bogo City Police Station',
    badge: 'Police',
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
    badge: 'Fire & Rescue',
    numbers: [{ label: '0917-127-9158', tel: '+639171279158' }],
    description:
      'Fire response, rescue assistance, and fire safety inspections.',
    Icon: Flame,
  },
  {
    id: 'medical',
    title: 'Emergency medical services',
    badge: 'Hospital',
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

const CITY_HALL_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=New+Bogo+City+Hall,+Cayang,+Bogo+City,+Cebu';

const sourceLinkClass =
  'font-medium text-ed-navy underline decoration-ed-navy/35 underline-offset-4 hover:decoration-ed-navy';

function CopyNumberButton({
  value,
  dark = false,
}: {
  value: string;
  dark?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
      title={`Copy ${value}`}
      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
        dark
          ? 'border-white/25 text-white/75 hover:border-white hover:text-white'
          : 'border-ed-rule bg-ed-paper-2 text-ed-ink-3 hover:border-ed-navy hover:text-ed-navy'
      }`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const [nationalLine, commandLine, ...otherLines] = EMERGENCY_LINES;

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      <SEO
        title="Contact the City of Bogo"
        description="Emergency hotlines and City Hall contacts for the City of Bogo, Cebu — 911, the City Command Center, CBDRRMO, police, fire, and hospital numbers, plus the office directory."
        keywords="Bogo City contact, Bogo City emergency hotlines, Bogo City Hall contact, CBDRRMO Bogo, Bogo City police hotline"
      />

      {/* Masthead Band with Instant Tap-to-Call Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs
            className="mb-8"
            items={[
              { label: t('common.home'), href: '/' },
              { label: t('navbar.contact'), href: '/contact' },
            ]}
            onBand
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                {t('contact.eyebrow')}
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {t('contact.title')}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                {t('contact.intro')}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <a
                href="tel:911"
                className="bg-ed-red-ink/90 px-4 py-3.5 no-underline transition-colors hover:bg-ed-red"
              >
                <dt className="eyebrow text-[10px] text-white/85">
                  Urgent Emergency
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-white">
                  Call 911
                </dd>
              </a>
              <a
                href="tel:+639956146128"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Command Center
                </dt>
                <dd className="mt-1 font-display text-base font-bold tabular-nums text-ed-moss">
                  0995-614-6128
                </dd>
              </a>
              <a
                href="tel:+63322605310"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Hall Trunkline
                </dt>
                <dd className="mt-1 font-display text-base font-bold tabular-nums text-ed-on-band">
                  (032) 260-5310
                </dd>
              </a>
              <a
                href="tel:+63324347204"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  District Hospital
                </dt>
                <dd className="mt-1 font-display text-base font-bold tabular-nums text-ed-on-band">
                  (032) 434-7204
                </dd>
              </a>
            </dl>
          </div>
        </Container>
      </section>

      {/* Section 01: 24/7 Emergency Hotlines Bento */}
      <Section>
        <SectionHeader
          index="01"
          label={t('contact.helpEyebrow')}
          title={t('contact.helpTitle')}
          description={t('contact.helpNote')}
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1: 911 Urgent Spotlight (6 cols) + Bogo Command Center (6 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-white sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-ed-red px-3 py-1 text-white">
                  <Siren className="h-3.5 w-3.5" aria-hidden="true" />
                  {nationalLine.badge}
                </span>
                <span className="font-mono text-[11px] text-white/65">
                  Police · Fire · Medical
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.01em] text-white">
                {t(
                  `contact.lines.${nationalLine.id}.title`,
                  nationalLine.title
                )}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                {t(
                  `contact.lines.${nationalLine.id}.description`,
                  nationalLine.description
                )}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
              <p className="font-display text-4xl font-bold leading-none tabular-nums text-white">
                911
              </p>
              <a
                href="tel:911"
                className="inline-flex items-center gap-2 rounded-xl bg-ed-red px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-ed-red-ink"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Call 911 now
              </a>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6 text-ed-ink sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-ed-paper px-3 py-1 text-ed-navy">
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  {commandLine.badge}
                </span>
                <CopyNumberButton value={commandLine.numbers[0].label} />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.01em] text-ed-ink">
                {t(`contact.lines.${commandLine.id}.title`, commandLine.title)}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                {t(
                  `contact.lines.${commandLine.id}.description`,
                  commandLine.description
                )}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ed-rule-strong pt-5">
              <p className="font-display text-2xl font-bold leading-none tabular-nums text-ed-ink sm:text-3xl">
                {commandLine.numbers[0].label}
              </p>
              <a
                href={`tel:${commandLine.numbers[0].tel}`}
                className="inline-flex items-center gap-2 rounded-xl bg-ed-navy px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Tap to call
              </a>
            </div>
          </article>

          {/* Row 2: 4 Specialist Response Cards (3 + 3 + 3 + 3 cols = 12 cols) */}
          {otherLines.map(line => {
            const Icon = line.Icon;
            return (
              <article
                key={line.id}
                className="flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-5 sm:p-6 md:col-span-6 lg:col-span-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-ed-paper-2 text-ed-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="eyebrow text-[10px] text-ed-ink-3">
                      {line.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ed-ink">
                    {t(`contact.lines.${line.id}.title`, line.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ed-ink-2">
                    {t(
                      `contact.lines.${line.id}.description`,
                      line.description
                    )}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-ed-rule pt-4">
                  {line.numbers.map(number => (
                    <div
                      key={number.tel}
                      className="flex items-center justify-between gap-2"
                    >
                      <a
                        href={`tel:${number.tel}`}
                        className="font-display text-base font-bold tabular-nums text-ed-navy no-underline hover:underline"
                      >
                        {number.label}
                      </a>
                      <CopyNumberButton value={number.label} />
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Section 02: City Hall & Everyday Offices */}
      <Section tone="tint">
        <SectionHeader
          index="02"
          label="Everyday city concerns"
          title="Visit, call, or message City Hall"
          description="For permits, certificates, health questions, or reaching a specific City Hall department."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main City Hall Bento Card (7 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-ed-rule border-t-4 border-t-ed-navy bg-ed-paper p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-ed-navy">
                  New Bogo City Hall Compound
                </span>
                <a
                  href={CITY_HALL_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ed-navy no-underline hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.01em] text-ed-ink">
                {t('contact.offices.mayor.title')} &amp; City Hall
              </h3>
              <p className="mt-2 flex items-start gap-2 text-[15px] leading-relaxed text-ed-ink-2">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-ed-navy"
                  aria-hidden="true"
                />
                <span>{t('contact.offices.cdrrmo.address')}</span>
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-ed-rule bg-ed-paper-2 p-4">
                  <dt className="eyebrow text-[10px] text-ed-ink-3">
                    City Hall Trunklines
                  </dt>
                  <dd className="mt-2 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="tel:+63322605310"
                        className="font-display text-base font-bold tabular-nums text-ed-navy no-underline hover:underline"
                      >
                        (032) 260-5310
                      </a>
                      <CopyNumberButton value="(032) 260-5310" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="tel:+63322605311"
                        className="font-display text-base font-bold tabular-nums text-ed-navy no-underline hover:underline"
                      >
                        (032) 260-5311
                      </a>
                      <CopyNumberButton value="(032) 260-5311" />
                    </div>
                  </dd>
                </div>

                <div className="rounded-xl border border-ed-rule bg-ed-paper-2 p-4">
                  <dt className="eyebrow text-[10px] text-ed-ink-3">
                    Email &amp; Online Channels
                  </dt>
                  <dd className="mt-2 space-y-2 text-sm">
                    <a
                      href="mailto:cityofbogo.cebu@gmail.com"
                      className="inline-flex items-center gap-1.5 font-semibold text-ed-navy no-underline hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      cityofbogo.cebu@gmail.com
                    </a>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold">
                      <a
                        href="https://cityofbogocebu.gov.ph"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
                      >
                        Official website
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href="https://www.facebook.com/lgubogo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ed-ink-2 no-underline hover:text-ed-navy hover:underline"
                      >
                        Facebook (@lgubogo)
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 rounded-xl border border-ed-rule bg-ed-navy-tint px-4 py-3 text-sm text-ed-ink-2">
              <strong className="font-semibold text-ed-ink">
                {t('contact.offices.cdrrmo.title')}:
              </strong>{' '}
              {t('contact.offices.cdrrmo.note')}
            </div>
          </div>

          {/* Right Column: Two Quick Directory Shortcuts (5 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link
              to="/government/departments/department-heads"
              className="group flex flex-1 flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy text-white">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ed-ink-3 transition-colors group-hover:text-ed-navy" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy">
                  {t('contact.offices.findOffice.title')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                  {t('contact.offices.findOffice.body')}
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-ed-navy">
                {t('contact.offices.findOffice.link')} →
              </span>
            </Link>

            <Link
              to="/government/facilities/health"
              className="group flex flex-1 flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                    <HeartPulse className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ed-ink-3 transition-colors group-hover:text-ed-navy" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy">
                  {t('contact.offices.health.title')}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                  {t('contact.offices.health.body')}
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-ed-navy">
                {t('contact.offices.health.link')} →
              </span>
            </Link>
          </div>
        </div>

        {/* Verified Sources Note */}
        <div className="mt-10 rounded-2xl border border-ed-rule border-l-4 border-l-ed-gold bg-ed-paper p-6">
          <p className="text-sm leading-relaxed text-ed-ink-2">
            <strong className="font-semibold text-ed-ink">
              {t('contact.checkedTitle')}
            </strong>{' '}
            {t('contact.checkedBody')}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-ed-ink-2 sm:grid-cols-2">
            {SOURCES.map(source => (
              <li key={source.href} className="flex gap-2">
                <span aria-hidden="true" className="text-ed-ink-4">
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
      </Section>
    </main>
  );
}
