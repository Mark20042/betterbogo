import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MapPin } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { BOGO_MAP_VIEWBOX, bogoBarangays } from '../../data/bogoBarangays';

/**
 * Bogo-only barangay explorer: real barangay boundaries (PSA / NAMRIA 2011
 * shapefile, flattened to an SVG projection) with a profile panel and a full
 * A–Z list. Other LGUs using this starter can drop the section or swap the
 * data file.
 */
export default function BarangayMapSection() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const activeName = hovered ?? selected;
  const active = activeName
    ? (bogoBarangays.find(barangay => barangay.name === activeName) ?? null)
    : null;

  const mapsUrl = active
    ? `https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lon}`
    : null;

  return (
    <Section id="barangays">
      <SectionHeader
        label={t('barangays.label')}
        title={t('barangays.title')}
        description={t('barangays.description')}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="border border-ed-rule bg-ed-paper p-4 sm:p-6">
          <svg
            viewBox={BOGO_MAP_VIEWBOX}
            role="group"
            aria-label={t('barangays.mapLabel')}
            className="mx-auto block h-auto w-full max-w-[540px]"
          >
            {bogoBarangays.map(barangay => {
              const isActive = barangay.name === activeName;
              return (
                <path
                  key={barangay.name}
                  d={barangay.path}
                  role="button"
                  tabIndex={0}
                  aria-label={barangay.name}
                  aria-pressed={barangay.name === selected}
                  onClick={() =>
                    setSelected(prev =>
                      prev === barangay.name ? null : barangay.name
                    )
                  }
                  onMouseEnter={() => setHovered(barangay.name)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(barangay.name)}
                  onBlur={() => setHovered(null)}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelected(prev =>
                        prev === barangay.name ? null : barangay.name
                      );
                    }
                  }}
                  className={[
                    'cursor-pointer stroke-ed-paper stroke-[1.5] transition-colors focus:outline-none focus-visible:outline-none',
                    isActive
                      ? 'fill-ed-navy-2'
                      : 'fill-ed-rule hover:fill-ed-moss',
                  ].join(' ')}
                />
              );
            })}
            {bogoBarangays
              .filter(barangay => barangay.label)
              .map(barangay => (
                <text
                  key={barangay.name}
                  x={barangay.labelX}
                  y={barangay.labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  pointerEvents="none"
                  paintOrder="stroke"
                  stroke="#ffffff"
                  strokeWidth={3}
                  className="fill-ed-ink-3 text-[13px] font-medium"
                >
                  {barangay.name}
                </text>
              ))}
          </svg>
        </div>

        <div className="flex flex-col self-start rounded-2xl bg-ed-navy-ink p-6 text-ed-on-band">
          {active ? (
            <>
              <p className="eyebrow text-ed-seal">
                {t('barangays.cardEyebrow')}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-ed-on-band">
                {active.name}
              </h3>

              <dl className="mt-5 space-y-4 border-t border-ed-on-band/20 pt-5 text-sm">
                <div>
                  <dt className="text-ed-on-band/60">
                    {t('barangays.classification')}
                  </dt>
                  <dd className="mt-1 font-medium text-ed-on-band">
                    {active.poblacion
                      ? t('barangays.poblacion')
                      : t('barangays.barangay')}
                  </dd>
                </div>
                <div>
                  <dt className="text-ed-on-band/60">{t('barangays.psgc')}</dt>
                  <dd className="mt-1 font-medium text-ed-on-band">
                    {active.code}
                  </dd>
                </div>
                <div>
                  <dt className="text-ed-on-band/60">{t('barangays.hall')}</dt>
                  <dd className="mt-1 font-medium text-ed-on-band">
                    {t('barangays.hallPending')}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3 pt-6">
                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ed-seal px-5 text-sm font-semibold text-ed-ink no-underline transition-colors hover:bg-ed-seal/85"
                  >
                    <MapPin className="h-4 w-4" aria-hidden />
                    {t('barangays.viewOnMaps')}
                  </a>
                )}
                <Link
                  to="/government/departments/barangays"
                  className="inline-flex w-full items-center justify-center gap-1 text-sm font-medium text-ed-seal no-underline hover:underline"
                >
                  {t('barangays.directory')}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow text-ed-seal">{t('barangays.label')}</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-ed-on-band">
                City of Bogo
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ed-on-band/80">
                {t('barangays.description')}
              </p>
              <div className="pt-6">
                <Link
                  to="/government/departments/barangays"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ed-seal px-5 text-sm font-semibold text-ed-ink no-underline transition-colors hover:bg-ed-seal/85"
                >
                  {t('barangays.directory')}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-ed-rule pt-5">
        {bogoBarangays.map(barangay => (
          <button
            key={barangay.name}
            type="button"
            onClick={() =>
              setSelected(prev =>
                prev === barangay.name ? null : barangay.name
              )
            }
            onMouseEnter={() => setHovered(barangay.name)}
            onMouseLeave={() => setHovered(null)}
            aria-pressed={barangay.name === selected}
            className={[
              'border-b-2 pb-1 text-sm no-underline transition-colors',
              barangay.name === selected
                ? 'border-ed-navy font-medium text-ed-ink'
                : 'border-transparent text-ed-ink-2 hover:text-ed-navy',
            ].join(' ')}
          >
            {barangay.name}
          </button>
        ))}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-ed-ink-4">
        {t('barangays.source')}
      </p>
    </Section>
  );
}
