import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Bot,
  Building2,
  ChartNoAxesColumn,
  FileText,
  LayoutGrid,
  Siren,
  X,
} from 'lucide-react';

// The full lottie-react build is large and only this widget needs it, so the
// player (and the SVG renderer it pulls in) stays out of the main bundle.
const LottieSvg = lazy(() =>
  import('lottie-react').then(module => ({ default: module.LottieSvg }))
);

const ANIMATION_SRC = '/animations/chatbot.json';

/** One greeting shortly after load, then one every five minutes. */
const FIRST_GREETING_MS = 5_000;
const GREETING_EVERY_MS = 5 * 60 * 1_000;
const GREETING_VISIBLE_MS = 15_000;

type Shortcut = {
  key: string;
  href: string;
  Icon: typeof LayoutGrid;
};

// There is no chat assistant yet, so the launcher opens these shortcuts
// instead. Add an entry here (and `chatbot.links.<key>` in every locale) once a
// page exists for it.
const SHORTCUTS: Shortcut[] = [
  { key: 'services', href: '/services', Icon: LayoutGrid },
  { key: 'charter', href: '/services/charter', Icon: FileText },
  { key: 'hotlines', href: '/contact', Icon: Siren },
  { key: 'offices', href: '/government/departments', Icon: Building2 },
  { key: 'data', href: '/city-data', Icon: ChartNoAxesColumn },
];

const Mascot = () => (
  <Suspense
    fallback={<Bot className="h-10 w-10 text-ed-navy" aria-hidden="true" />}
  >
    <span aria-hidden="true" className="block h-24 w-24">
      <LottieSvg src={ANIMATION_SRC} autoplay loop className="h-24 w-24" />
    </span>
  </Suspense>
);

/**
 * Floating help launcher, bottom-right. The mascot animation sits straight on
 * the page with no plate behind it and opens a short list of real portal
 * shortcuts, and a one-line greeting bubble asks for help on load and again
 * every five minutes. The bubble and the panel are pinned above the mascot
 * (`absolute bottom-full`) rather than stacked in flow, so on a phone they
 * never push themselves off the top of the screen. Every string comes from
 * i18next, so switching language updates everything in place.
 */
export default function ChatbotLauncher() {
  const { t } = useTranslation('common');
  const [isOpen, setIsOpen] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const isOpenRef = useRef(isOpen);
  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  // Greeting timer: never interrupts an open panel.
  useEffect(() => {
    let hideTimer: number | undefined;
    const showGreeting = () => {
      if (isOpenRef.current) return;
      setGreetingVisible(true);
      hideTimer = window.setTimeout(
        () => setGreetingVisible(false),
        GREETING_VISIBLE_MS
      );
    };
    const firstTimer = window.setTimeout(showGreeting, FIRST_GREETING_MS);
    const repeatTimer = window.setInterval(showGreeting, GREETING_EVERY_MS);
    return () => {
      window.clearTimeout(firstTimer);
      window.clearInterval(repeatTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const toggle = () => {
    setGreetingVisible(false);
    setIsOpen(open => !open);
  };

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6">
      <div className="relative flex flex-col items-end">
        <div
          aria-hidden={!greetingVisible}
          inert={!greetingVisible}
          className={[
            'absolute right-0 bottom-full mb-3 w-max max-w-[min(17rem,calc(100vw-2rem))] rounded-2xl rounded-br-md border border-ed-rule bg-ed-paper py-2.5 pr-7 pl-3.5 shadow-[0_16px_36px_-24px_rgba(27,42,34,0.5)]',
            'transition-all duration-700 ease-out',
            greetingVisible
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-3 opacity-0',
          ].join(' ')}
        >
          <p className="font-display text-sm font-bold text-ed-ink">
            {t('chatbot.greeting', 'Do you need help?')}
          </p>
          <button
            type="button"
            onClick={() => setGreetingVisible(false)}
            aria-label={t('chatbot.dismiss', 'Dismiss this message')}
            className="absolute -top-2 -right-2 grid h-6 w-6 cursor-pointer place-items-center rounded-full border border-ed-rule bg-ed-paper text-ed-ink-3 shadow-sm transition-colors hover:bg-ed-navy-tint hover:text-ed-navy"
          >
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <div
          id="chatbot-panel"
          aria-hidden={!isOpen}
          inert={!isOpen}
          className={[
            'absolute right-0 bottom-full mb-3 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right rounded-3xl border border-ed-rule bg-ed-paper p-4 shadow-[0_24px_60px_-30px_rgba(27,42,34,0.55)]',
            'transition-all duration-500 ease-out',
            isOpen
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-4 scale-95 opacity-0',
          ].join(' ')}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-ed-navy">
                {t('chatbot.label', 'Bogo Assistant')}
              </p>
              <h2 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-ed-ink">
                {t('chatbot.panelTitle', 'Where do you want to go?')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t('chatbot.close', 'Close help shortcuts')}
              className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-ed-ink-3 transition-colors hover:bg-ed-navy-tint hover:text-ed-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-3.5 space-y-2">
            {SHORTCUTS.map(({ key, href, Icon }) => (
              <li key={key}>
                <Link
                  to={href}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center gap-3 rounded-full border border-ed-rule bg-ed-paper py-1.5 pr-3 pl-1.5 no-underline transition-colors hover:border-ed-navy/35 hover:bg-ed-navy-tint"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ed-navy-2 text-ed-on-band">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-ed-ink">
                    {t(`chatbot.links.${key}`, key)}
                  </span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 shrink-0 text-ed-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ed-navy"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-controls="chatbot-panel"
          aria-label={
            isOpen
              ? t('chatbot.close', 'Close help shortcuts')
              : t('chatbot.open', 'Open help shortcuts')
          }
          className="grid h-24 w-24 cursor-pointer place-items-center bg-transparent transition-transform duration-300 ease-out hover:-translate-y-1"
        >
          {isOpen ? (
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ed-navy-2 text-ed-on-band">
              <X className="h-5 w-5" aria-hidden="true" />
            </span>
          ) : (
            <Mascot />
          )}
        </button>
      </div>
    </div>
  );
}
