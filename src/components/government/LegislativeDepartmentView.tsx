import { ExternalLink } from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import { Heading } from '../ui/Heading';
import Section from '../ui/Section';
import { Text } from '../ui/Text';
import SEO from '../SEO';
import {
  CITIZENS_CHARTER_SOURCE,
  ELECTED_COUNCILORS,
  EX_OFFICIO_COUNCILORS,
  PRESIDING_OFFICER,
  type OfficialRecord,
} from '../../data/bogoOfficials';

const BREADCRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Government', href: '/government' },
  { label: 'Departments', href: '/government/departments' },
  {
    label: '8th Sangguniang Panlungsod',
    href: '/government/departments/legislative',
  },
];

function OfficialCard({ official }: { official: OfficialRecord }) {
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
            Committee Chair On
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ed-ink-2">
            {official.committees.map(committee => (
              <li key={committee} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ed-navy"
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
  return (
    <>
      <SEO
        title="8th Sangguniang Panlungsod — City of Bogo, Cebu"
        description="Presiding Officer, 10 elected City Councilors, and ex-officio ABC and SKF Presidents of the 8th Sangguniang Panlungsod of the City of Bogo, Cebu (2025–2028) with committee chairmanships."
        keywords="8th Sangguniang Panlungsod, Bogo City Councilors, Carlo Jose Martinez, Bogo City Legislative Department"
      />

      <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
        <Container>
          <Breadcrumbs className="mb-8" items={BREADCRUMBS} />
          <div className="max-w-[850px]">
            <span className="eyebrow text-ed-navy">
              Legislative Department · 2025–2028 Term
            </span>
            <Heading className="mt-3">8th Sangguniang Panlungsod</Heading>
            <Text size="lg" className="mb-0">
              The City Council of the City of Bogo, Cebu — presided over by the
              City Vice Mayor alongside 10 elected City Councilors and 2
              ex-officio presidents representing the barangays and youth sector.
            </Text>
          </div>
        </Container>
      </section>

      <Section>
        <div className="mb-12">
          <span className="eyebrow text-ed-navy">Presiding Officer</span>
          <div className="mt-4 flex flex-col gap-6 rounded-2xl border border-ed-rule bg-ed-paper p-6 sm:flex-row sm:items-center">
            <img
              src={PRESIDING_OFFICER.image}
              alt={`${PRESIDING_OFFICER.name}, ${PRESIDING_OFFICER.role}`}
              className="h-28 w-28 shrink-0 rounded-2xl border border-ed-rule bg-ed-paper-2 object-cover object-top"
            />
            <div>
              <span className="eyebrow text-ed-navy">
                City Vice Mayor &amp; Presiding Officer
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ed-ink">
                {PRESIDING_OFFICER.name}
              </h2>
              <p className="mt-2 max-w-[680px] text-[15px] leading-relaxed text-ed-ink-2">
                Presides over sessions of the 8th Sangguniang Panlungsod and
                signs all warrants drawn on the city treasury for expenditures
                appropriated for the legislative body.
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="eyebrow text-ed-navy">Elected Members</span>
              <Heading level={2} className="mt-2 mb-0">
                City Councilors ({ELECTED_COUNCILORS.length})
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
          <span className="eyebrow text-ed-navy">Sectoral Representation</span>
          <Heading level={2} className="mt-2 mb-6">
            Ex-Officio Members ({EX_OFFICIO_COUNCILORS.length})
          </Heading>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EX_OFFICIO_COUNCILORS.map(official => (
              <OfficialCard key={official.slug} official={official} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ed-rule bg-ed-paper-2/60 px-6 py-4 text-sm text-ed-ink-2">
          <span>
            Portraits and committee assignments sourced from the official City
            of Bogo Citizen&apos;s Charter.
          </span>
          <div className="flex flex-wrap gap-4">
            <a
              href={CITIZENS_CHARTER_SOURCE.posters.officials}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              View original poster <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={CITIZENS_CHARTER_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ed-navy hover:underline"
            >
              Citizen&apos;s Charter <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
