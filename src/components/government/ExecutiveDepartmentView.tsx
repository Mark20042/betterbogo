import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import { Heading } from '../ui/Heading';
import LinkCard from '../ui/LinkCard';
import Section from '../ui/Section';
import { Text } from '../ui/Text';
import SEO from '../SEO';
import {
  CITIZENS_CHARTER_SOURCE,
  DEPARTMENT_HEADS,
  EXECUTIVE_OFFICIALS,
} from '../../data/bogoOfficials';

const BREADCRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Government', href: '/government' },
  { label: 'Departments', href: '/government/departments' },
  { label: 'Executive Department', href: '/government/departments/executive' },
];

export default function ExecutiveDepartmentView() {
  return (
    <>
      <SEO
        title="Executive Department — City of Bogo, Cebu"
        description="City Mayor Hon. Maria Cielo A. Martinez and City Vice Mayor Hon. Atty. Carlo Jose A. Martinez of the City of Bogo, Cebu (2025–2028 term), mandates, and official City Hall contacts."
        keywords="City Mayor Bogo, Vice Mayor Bogo, Maria Cielo Martinez, Carlo Jose Martinez, Bogo City Hall, Executive Department"
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs className="mb-8" items={BREADCRUMBS} />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-navy">2025–2028 Term</span>
            <Heading className="mt-3">Executive Department</Heading>
            <Text size="lg" className="mb-0">
              Leadership of the Local Government Unit of the City of Bogo, Cebu
              (Component City, 4th Legislative District of Cebu, Region VII) —
              serving 90,187 residents across 29 barangays.
            </Text>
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
                    Term: {official.term} · {official.branch}
                  </p>
                </div>
              </div>

              {official.mandates && official.mandates.length > 0 && (
                <div className="flex-1 border-t border-ed-rule bg-ed-paper-2/50 px-6 py-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                    Key Mandates
                  </h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ed-ink-2">
                    {official.mandates.map(item => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ed-navy"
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
          <span className="eyebrow text-ed-navy">City Hall Directory</span>
          <Heading level={2} className="mt-2">
            Contact Information
          </Heading>
          <p className="mt-2 max-w-[740px] text-[15px] leading-relaxed text-ed-ink-2">
            BetterBogo publishes official City of Bogo contact details verified
            from{' '}
            <a
              href={CITIZENS_CHARTER_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ed-navy underline underline-offset-4"
            >
              cityofbogocebu.gov.ph
            </a>{' '}
            and primary public agencies.
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-ed-rule bg-ed-paper-2/50 p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                <MapPin className="h-4 w-4 text-ed-navy" />
                City Hall Address
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ed-ink">
                New Bogo City Hall Compound, Buac, Brgy. Cayang, Bogo City, Cebu
                6010
              </dd>
            </div>

            <div className="rounded-xl border border-ed-rule bg-ed-paper-2/50 p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-ed-ink-3">
                <Phone className="h-4 w-4 text-ed-navy" />
                City Hall Trunklines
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
                Official Channels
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
                    Website <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.facebook.com/lgubogo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ed-navy hover:underline"
                  >
                    Facebook <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <LinkCard
            to="/government/departments/legislative"
            eyebrow="Legislative Branch"
            title="8th Sangguniang Panlungsod"
            description="View all 10 elected City Councilors, ABC & SKF ex-officio presidents, and their committee chairmanships."
          />
          <LinkCard
            to="/government/departments/department-heads"
            eyebrow="City Hall Offices"
            title={`Department & Office Heads (${DEPARTMENT_HEADS.length})`}
            description="Search all City of Bogo department heads, office chiefs, and unit administrators with direct local numbers."
          />
        </div>
      </Section>
    </>
  );
}
