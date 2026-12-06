import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { cityLeadership } from '../../data/cityLeadership';
import { useTranslation } from '../../hooks/useTranslation';

/**
 * Elected officials band: one dark panel split into three hairline-divided
 * columns, linking out to the full council roster.
 */
export default function CityLeadershipSection() {
  const { t } = useTranslation();

  return (
    <Section id="leadership">
      <SectionHeader
        label={t('leadership.label')}
        title={t('leadership.title')}
        action={
          <Link
            to="/government/departments/legislative"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ed-navy no-underline transition-colors hover:text-ed-ink"
          >
            <span className="underline decoration-ed-navy/30 underline-offset-4 group-hover:decoration-ed-navy">
              {t('leadership.meetCouncil')}
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        }
      />

      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-ed-navy-2 via-ed-navy-2 to-ed-navy-ink text-ed-on-band shadow-[0_2px_4px_rgba(27,42,34,0.14),0_18px_44px_-24px_rgba(27,42,34,0.45)] ring-1 ring-inset ring-ed-on-band/10">
        <div
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-ed-on-band/[0.07] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-80 w-80 rounded-full bg-ed-gold/[0.08] blur-3xl"
          aria-hidden
        />
        <div
          className="h-[3px] w-full bg-gradient-to-r from-ed-gold via-ed-gold/70 to-ed-gold/20"
          aria-hidden
        />

        <div className="grid divide-y divide-ed-on-band/15 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {cityLeadership.map(leader => (
            <div
              key={leader.id}
              className="group relative isolate overflow-hidden px-6 pb-9 pt-9 transition-colors duration-300 hover:bg-ed-on-band/[0.05] lg:px-8 lg:pb-12 lg:pt-11"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ed-seal">
                {t(`leadership.roles.${leader.roleKey}`)}
              </p>

              <h3 className="mt-4 whitespace-nowrap font-display text-[clamp(14px,4vw,22px)] font-bold leading-none tracking-[-0.025em] text-ed-on-band lg:text-[clamp(13px,1.45vw,22px)]">
                {leader.name}
              </h3>

              <div className="mt-9 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-ed-gold transition-all duration-300 group-hover:w-14" />
                <span className="h-px flex-1 bg-ed-on-band/15" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
