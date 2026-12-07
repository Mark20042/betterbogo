import { BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import { DATA_SOURCES } from '../../data/sources';

export default function Sources() {
  const { t } = useTranslation();

  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="border-t border-ed-rule bg-ed-paper-2 py-14 md:py-20"
    >
      <Container>
        <p className="eyebrow text-ed-ink-4">{t('sources.label')}</p>
        <h2
          id="sources-heading"
          className="mt-4 max-w-[900px] font-display text-[clamp(32px,4.5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink"
        >
          {t('sources.title')}
        </h2>
        <ul className="mt-8 max-w-[820px] list-none space-y-3.5 pl-0 text-[15px] leading-relaxed md:text-base">
          {DATA_SOURCES.map(source => (
            <li
              key={source.href}
              className="flex items-start gap-3 text-ed-ink-2"
            >
              <BookOpen
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-ed-ink-4"
              />
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ed-navy underline decoration-ed-rule-strong underline-offset-4 hover:decoration-ed-navy"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
