import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';

const env = import.meta.env;
const siteName = env.VITE_SITE_NAME || 'BetterBogo';
const eyebrow =
  [env.VITE_PROVINCE, env.VITE_REGION].filter(Boolean).join(' · ') ||
  'Cebu · Region VII (Central Visayas)';

// Band Navy masthead: flat colour, never a gradient.
export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-16 text-ed-on-band md:py-24">
      <Container>
        <div className="max-w-[850px] animate-fade-in">
          <p className="eyebrow flex items-center gap-2 text-ed-seal">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[clamp(36px,6vw,72px)] font-bold leading-[1.02] tracking-[-0.02em] text-ed-on-band">
            {siteName}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-ed-on-band/85 max-md:text-base">
            {t('hero.subtitle')}
          </p>
        </div>
      </Container>
    </section>
  );
}
