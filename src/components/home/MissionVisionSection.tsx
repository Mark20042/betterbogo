import Container from '../ui/Container';
import { useTranslation } from '../../hooks/useTranslation';

/**
 * Mission and vision band: the section opens on the page itself, and only the
 * two statements adopted in the City Government of Bogo Citizen's Charter are
 * printed on the scroll — a paper sheet curled between two rods, divided by a
 * rule rather than boxed into cards. Depth comes from layered shadow and an
 * inset curl, never a gradient on a page band.
 */
export default function MissionVisionSection() {
  const { t } = useTranslation();

  const statements = ['vision', 'mission'] as const;

  return (
    <section id="mission-vision" className="bg-ed-paper py-16 md:py-24">
      <Container>
        <div className="flex items-baseline gap-4 border-b border-ed-rule pb-4">
          <span className="eyebrow tracking-[0.2em] text-ed-navy">
            {t('missionVision.label')}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="max-w-[720px] font-display text-[clamp(26px,3.5vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-ed-ink">
            {t('missionVision.title')}
          </h2>
          <p className="max-w-[24rem] text-[15px] leading-relaxed text-ed-ink-2">
            {t('missionVision.description')}
          </p>
        </div>

        <div className="mt-10 md:mt-14">
          <div aria-hidden="true" className="scroll-rod scroll-rod-top" />

          <div className="scroll-paper px-6 py-10 sm:px-10 md:px-14 md:py-14">
            <div className="grid md:grid-cols-2">
              {statements.map((key, position) => {
                const isSecond = position === 1;
                return (
                  <article
                    key={key}
                    className={[
                      isSecond
                        ? 'border-t border-ed-rule-strong/50 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10 lg:pl-14'
                        : 'pb-8 md:pb-0 md:pr-10 lg:pr-14',
                    ].join(' ')}
                  >
                    <p className="eyebrow tracking-[0.2em]">
                      <span className="inline-block bg-ed-navy px-2 py-1 text-ed-on-band">
                        {t(`missionVision.${key}.label`)}
                      </span>
                    </p>
                    <p className="mt-5 max-w-[40rem] font-display text-[clamp(18px,1.8vw,24px)] font-medium leading-[1.55] tracking-[-0.01em] text-ed-ink">
                      &ldquo;{t(`missionVision.${key}.statement`)}&rdquo;
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-6 block h-[3px] w-20 bg-ed-navy"
                    />
                  </article>
                );
              })}
            </div>
          </div>

          <div aria-hidden="true" className="scroll-rod scroll-rod-bottom" />
        </div>
      </Container>
    </section>
  );
}
