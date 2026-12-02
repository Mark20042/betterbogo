import Container from '../ui/Container';
import { DATA_SOURCES } from '../../data/sources';

export default function Sources() {
  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="border-t border-ed-rule bg-ed-paper-2 py-14 md:py-20"
    >
      <Container>
        <p className="eyebrow text-ed-ink-4">Check our work</p>
        <h2
          id="sources-heading"
          className="mt-4 max-w-[900px] font-display text-[clamp(32px,4.5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-ink"
        >
          Where these facts come from
        </h2>
        <ul className="mt-8 max-w-[820px] list-disc space-y-3.5 pl-5 text-[15px] leading-relaxed marker:text-ed-ink-4 md:text-base">
          {DATA_SOURCES.map(source => (
            <li key={source.href} className="text-ed-ink-2">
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
