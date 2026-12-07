import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { cityHistory } from '../../data/cityHistory';
import { useTranslation } from '../../hooks/useTranslation';

/**
 * Civic history band: a short timeline of how Bogo became a city, one card per
 * moment with the year on a gold rule and the account beside it.
 */
export default function CityHistorySection() {
  const { t } = useTranslation();

  return (
    <Section id="history" tone="tint">
      <SectionHeader
        label={t('history.label')}
        title={t('history.title')}
        className="md:mb-9"
        action={
          <p className="max-w-[21rem] text-[15px] leading-relaxed text-ed-ink-2">
            {t('history.description')}
          </p>
        }
      />

      <ol className="space-y-4">
        {cityHistory.map(entry => (
          <li
            key={entry.id}
            className="grid gap-x-8 gap-y-3 rounded-2xl border border-ed-rule bg-ed-paper p-6 shadow-[0_1px_2px_rgba(27,42,34,0.04),0_16px_36px_-28px_rgba(27,42,34,0.4)] sm:grid-cols-[11rem_minmax(0,1fr)] sm:p-7 lg:grid-cols-[13rem_minmax(0,1fr)] lg:p-8"
          >
            <div className="self-start border-l-2 border-ed-gold pl-4">
              <p className="font-display text-[22px] font-bold leading-none tracking-[-0.02em] text-ed-navy">
                {entry.year}
              </p>
              <p className="eyebrow mt-2.5 text-ed-ink-4">
                {t(`history.entries.${entry.id}.kicker`)}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-ed-ink">
                {t(`history.entries.${entry.id}.title`)}
              </h3>
              <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ed-ink-2">
                {t(`history.entries.${entry.id}.body`)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
