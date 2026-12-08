import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  Building2,
  FileText,
  Landmark,
  Mail,
  MapPin,
  PhoneCall,
  Scale,
  Users,
} from 'lucide-react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import SEO from '../SEO';
import { bogoBarangays } from '../../data/bogoBarangays';
import {
  DEPARTMENT_HEADS,
  ELECTED_COUNCILORS,
  EX_OFFICIO_COUNCILORS,
  EXECUTIVE_OFFICIALS,
} from '../../data/bogoOfficials';
import { ORDINANCES, RESOLUTIONS } from '../../data/ordinances';

interface GovernmentActivitySectionProps {
  title?: string;
  description?: string;
  /** 'hub' for /government, 'departments' for /government/departments */
  mode?: 'hub' | 'departments';
}

const OFFICE_GROUPS = [
  'Admin & Records',
  'Treasury & Taxes',
  'Engineering & Permits',
  'Health & Welfare',
  'Traffic & Safety',
];

export default function GovernmentActivitySection({
  title,
  description,
  mode = 'hub',
}: GovernmentActivitySectionProps = {}) {
  const { t } = useTranslation();

  const isDepartments = mode === 'departments';
  const totalCouncilors =
    ELECTED_COUNCILORS.length + EX_OFFICIO_COUNCILORS.length;
  const poblacionCount = bogoBarangays.filter(b => b.poblacion).length;
  const outsidePoblacionCount = bogoBarangays.length - poblacionCount;
  const orderedBarangays = [...bogoBarangays].sort(
    (a, b) => Number(b.poblacion) - Number(a.poblacion)
  );
  const previewCouncilors = ELECTED_COUNCILORS.slice(0, 6);

  const breadcrumbs = isDepartments
    ? [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government'), href: '/government' },
        { label: t('breadcrumbs.departments') },
      ]
    : [
        { label: t('common.home'), href: '/' },
        { label: t('navbar.government') },
      ];

  const pageTitle =
    title ?? (isDepartments ? 'City Departments & Offices' : 'City Government');
  const pageDescription =
    description ??
    (isDepartments
      ? 'See who leads Bogo City Hall — from the Mayor and City Council to all 43 department heads and 29 barangays.'
      : 'Meet Bogo City’s elected leaders, find City Hall offices and 29 barangays, and check local laws, public facilities, and how public money is spent.');

  return (
    <main className="flex-grow bg-ed-paper text-ed-ink">
      {isDepartments && (
        <SEO
          title="Departments & Offices — City of Bogo, Cebu"
          description="Explore the Executive Department, 8th Sangguniang Panlungsod, 43 City Hall department heads, and 29 barangays of the City of Bogo, Cebu."
          keywords="Bogo City departments, Bogo City Hall offices, City Mayor Bogo, 8th Sangguniang Panlungsod, Bogo barangays"
        />
      )}

      {/* Masthead Band with At-a-Glance Strip */}
      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-ed-stone">
                City of Bogo, Cebu ·{' '}
                {isDepartments ? 'City Hall Structure' : 'Local Government'}
              </span>
              <h1 className="mt-3 font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band max-md:text-[28px]">
                {pageTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ed-on-band/85 max-md:text-[15px] max-md:leading-snug">
                {pageDescription}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ed-on-band/20 bg-ed-on-band/20 lg:col-span-5">
              <Link
                to="/government/departments/executive"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Leaders
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-ed-moss">
                  Mayor &amp; Vice Mayor
                </dd>
              </Link>
              <Link
                to="/government/departments/legislative"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Council
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {totalCouncilors} councilors{' '}
                  <span className="font-sans text-xs font-normal text-ed-on-band/70">
                    (2025–2028)
                  </span>
                </dd>
              </Link>
              <Link
                to="/government/departments/department-heads"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  City Hall Offices
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {DEPARTMENT_HEADS.length} office heads
                </dd>
              </Link>
              <Link
                to="/government/departments/barangays"
                className="bg-ed-navy-ink/75 px-4 py-3.5 no-underline transition-colors hover:bg-ed-navy-ink"
              >
                <dt className="eyebrow text-[10px] text-ed-stone/80">
                  Local Communities
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ed-on-band">
                  {bogoBarangays.length} barangays
                </dd>
              </Link>
            </dl>
          </div>
        </Container>
      </section>

      {/* Section 01: Who Runs City Hall (4-Card Visual Bento) */}
      <Section>
        <SectionHeader
          index="01"
          label="Who runs City Hall"
          title="Leaders, council, offices & barangays"
          description="2025–2028 term · Serving 90,187 residents across 29 barangays."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Executive Department (Dark Green Featured Card with Mayor & Vice Mayor portraits) */}
          <Link
            to="/government/departments/executive"
            className="group flex flex-col justify-between rounded-2xl border border-ed-navy-ink bg-ed-navy-ink p-6 text-white no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-ed-moss/40 bg-ed-moss/15 px-3 py-1 text-ed-moss">
                  Executive Office · 2025–2028
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors group-hover:border-ed-moss group-hover:bg-ed-moss group-hover:text-ed-navy-ink"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-white">
                Mayor &amp; Vice Mayor
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                Leads daily city operations, oversees City Hall offices, and
                carries out programs and local laws across all 29 barangays.
              </p>

              {/* Mayor & Vice Mayor Mini Portrait Cards */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {EXECUTIVE_OFFICIALS.map(official => (
                  <div
                    key={official.slug}
                    className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3"
                  >
                    <img
                      src={official.image}
                      alt={official.name}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-xl border border-white/20 bg-ed-paper-2 object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="eyebrow text-[10px] text-ed-moss">
                        {official.role}
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {official.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm font-semibold text-ed-stone">
              View Mayor, Vice Mayor &amp; City Hall contacts →
            </div>
          </Link>

          {/* Legislative / 8th Sangguniang Panlungsod (Sage Bento Card with Councilor Avatars) */}
          <Link
            to="/government/departments/legislative"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule-strong bg-ed-navy-tint p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-ed-paper px-3 py-1 text-ed-navy">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  8th Sangguniang Panlungsod
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ed-rule-strong text-ed-ink-3 transition-colors group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                Meet the City Council
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                Writes and passes local laws (ordinances), approves the yearly
                city budget, and leads committees for health, schools, markets,
                and barangays.
              </p>

              {/* Stacked councilor portraits */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="flex -space-x-2.5">
                  {previewCouncilors.map(councilor => (
                    <img
                      key={councilor.slug}
                      src={councilor.image}
                      alt={councilor.name}
                      loading="lazy"
                      className="h-11 w-11 rounded-full border-2 border-ed-paper bg-ed-paper object-cover"
                    />
                  ))}
                  <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ed-paper bg-ed-navy font-mono text-xs font-medium text-white">
                    +{totalCouncilors - previewCouncilors.length}
                  </span>
                </div>
                <p className="text-sm text-ed-ink-2">
                  Vice Mayor +{' '}
                  <strong className="text-ed-ink">
                    {ELECTED_COUNCILORS.length} elected
                  </strong>{' '}
                  &amp;{' '}
                  <strong className="text-ed-ink">
                    {EX_OFFICIO_COUNCILORS.length} barangay/youth
                  </strong>{' '}
                  representatives
                </p>
              </div>
            </div>

            <div className="mt-6 text-sm font-semibold text-ed-navy">
              See all councilors &amp; committees →
            </div>
          </Link>

          {/* 43 Department & Office Heads */}
          <Link
            to="/government/departments/department-heads"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule border-t-4 border-t-ed-navy bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy text-white">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ed-rule-strong text-ed-ink-3 transition-colors group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                {DEPARTMENT_HEADS.length} City Hall Office Heads
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                Looking for the City Treasurer, Assessor, Civil Registrar,
                Health Officer, or Engineer? Search every office head with their
                direct phone number.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {OFFICE_GROUPS.map(group => (
                  <span
                    key={group}
                    className="rounded-full border border-ed-rule bg-ed-paper-2 px-3 py-1 text-xs font-medium text-ed-ink-2"
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm font-semibold text-ed-navy">
              Search all {DEPARTMENT_HEADS.length} offices &amp; phone numbers →
            </div>
          </Link>

          {/* 29 Barangays */}
          <Link
            to="/government/departments/barangays"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper-2 p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ed-rule-strong bg-ed-paper text-ed-ink-3 transition-colors group-hover:border-ed-navy group-hover:bg-ed-navy group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.01em] text-ed-ink">
                {bogoBarangays.length} Barangays of Bogo City
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ed-ink-2">
                See the complete list of every barangay in Bogo City —{' '}
                <strong className="text-ed-ink">
                  {poblacionCount} Poblacion
                </strong>{' '}
                (town center) and{' '}
                <strong className="text-ed-ink">
                  {outsidePoblacionCount} surrounding barangays
                </strong>
                .
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
                {orderedBarangays.map(b => (
                  <span
                    key={b.code}
                    className={`h-2.5 w-2.5 rounded-full ${
                      b.poblacion ? 'bg-ed-navy' : 'bg-ed-sage/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm font-semibold text-ed-navy">
              Browse all {bogoBarangays.length} barangays →
            </div>
          </Link>
        </div>
      </Section>

      {/* Section 02: More Public Information (3-Card Row — Facilities, Ordinances, Transparency) */}
      <Section tone="tint">
        <SectionHeader
          index="02"
          label="Public information"
          title="Facilities, local laws & public money"
          description="Check public venues near you, read local ordinances, or follow how city and national funds are spent in Bogo."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            to="/government/facilities"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ed-ink-3 transition-colors group-hover:text-ed-navy" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy">
                City Facilities
              </h3>
              <p className="mt-1 font-mono text-[11px] font-medium text-ed-navy">
                47 schools · 100-bed hospital · 27 day care centers
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Find schools, health centers, day care centers, police posts,
                and sports venues near your barangay.
              </p>
            </div>
            <span className="mt-5 text-sm font-semibold text-ed-navy">
              Explore facilities →
            </span>
          </Link>

          <Link
            to="/government/guides-and-regulations"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ed-ink-3 transition-colors group-hover:text-ed-navy" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy">
                Ordinances &amp; Resolutions
              </h3>
              <p className="mt-1 font-mono text-[11px] font-medium text-ed-navy">
                {ORDINANCES.length} local laws · {RESOLUTIONS.length} council
                approvals
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Search local laws and council decisions by topic or year with
                links to the official city copies.
              </p>
            </div>
            <span className="mt-5 text-sm font-semibold text-ed-navy">
              Search local laws →
            </span>
          </Link>

          <Link
            to="/government/transparency-documents"
            className="group flex flex-col justify-between rounded-2xl border border-ed-rule bg-ed-paper p-6 text-ed-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-ed-navy"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ed-navy-tint text-ed-navy">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ed-ink-3 transition-colors group-hover:text-ed-navy" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-ed-ink group-hover:text-ed-navy">
                Public Money &amp; Records
              </h3>
              <p className="mt-1 font-mono text-[11px] font-medium text-ed-navy">
                Budgets · bidding · 14 required reports
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ed-ink-2">
                Follow national and local city spending, bidding awards, grants,
                and mandatory transparency reports.
              </p>
            </div>
            <span className="mt-5 text-sm font-semibold text-ed-navy">
              Check public spending →
            </span>
          </Link>
        </div>

        {/* Friendly City Hall Visit & Call Bar */}
        <div className="mt-10 rounded-2xl border border-ed-rule bg-ed-paper p-6 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="eyebrow text-ed-navy">
                Visit or Call City Hall
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.01em] text-ed-ink">
                New Bogo City Hall Compound
              </h3>
              <p className="mt-1 text-sm text-ed-ink-2">
                Buac, Brgy. Cayang, Bogo City, Cebu 6010
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <a
                href="tel:+63322605310"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper-2 px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                (032) 260-5310
              </a>
              <a
                href="tel:+63322605311"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper-2 px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                (032) 260-5311
              </a>
              <a
                href="mailto:cityofbogo.cebu@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ed-rule bg-ed-paper-2 px-4 py-2.5 text-ed-navy no-underline hover:border-ed-navy"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                cityofbogo.cebu@gmail.com
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-ed-navy px-4 py-2.5 text-white no-underline hover:bg-ed-navy-ink"
              >
                All emergency &amp; City Hall numbers
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
