import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Bot,
  Building2,
  ChartNoAxesColumn,
  FileText,
  Landmark,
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

/** Continuous notice timing: quick first-load welcome, then rotating tips. */
const FIRST_NOTICE_MS = 300;
const NOTICE_VISIBLE_MS = 5_500;
const NOTICE_GAP_MS = 1_400;
const DISMISS_PAUSE_MS = 12_000;

type NoticePhase = 'initial' | 'visible' | 'gap' | 'dismissed';

type NoticeItem = {
  key: string;
  defaultTitle: string;
  defaultBody: string;
  href?: string;
  Icon?: typeof LayoutGrid;
  tone?: 'default' | 'urgent';
};

const NOTICES: NoticeItem[] = [
  {
    key: 'welcome',
    defaultTitle: 'Hi there!',
    defaultBody: 'Need help finding something in Bogo?',
  },
  {
    key: 'services',
    defaultTitle: 'Permits & certificates',
    defaultBody: 'Browse step-by-step city service guides.',
    href: '/services',
    Icon: LayoutGrid,
  },
  {
    key: 'charter',
    defaultTitle: 'Fees & requirements',
    defaultBody: "Check the official Citizen's Charter.",
    href: '/services/charter',
    Icon: FileText,
  },
  {
    key: 'hotlines',
    defaultTitle: '24/7 Emergency hotlines',
    defaultBody: 'View Bogo Police, Fire & CBDRRMO numbers.',
    href: '/contact',
    Icon: Siren,
    tone: 'urgent',
  },
  {
    key: 'offices',
    defaultTitle: 'City Hall directory',
    defaultBody: 'Find department heads & local numbers.',
    href: '/government/departments',
    Icon: Building2,
  },
  {
    key: 'transparency',
    defaultTitle: 'Budgets & transparency',
    defaultBody: 'Explore city disclosures & FY 2027 projects.',
    href: '/government/transparency-documents',
    Icon: Landmark,
  },
];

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
  {
    key: 'transparency',
    href: '/government/transparency-documents',
    Icon: Landmark,
  },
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
 * shortcuts, while a continuous notice bubble greets visitors on first load
 * ("Hi there!") and cycles through helpful Bogo City tips. Hovering or focusing
 * pauses rotation, and opening the panel hides notices until closed. Every
 * string comes from i18next, so switching language updates everything in place.
 */
export default function ChatbotLauncher() {
  const { t } = useTranslation('common');
  const [isOpen, setIsOpen] = useState(false);
  const [noticeIndex, setNoticeIndex] = useState(0);
  const [phase, setPhase] = useState<NoticePhase>('initial');
  const [isPaused, setIsPaused] = useState(false);

  const activeNotice = NOTICES[noticeIndex];
  const showNotice = !isOpen && phase === 'visible';

  // Continuous notice cycle: welcome on first load, then rotate through tips.
  useEffect(() => {
    if (isOpen) return;
    if (isPaused && phase === 'visible') return;

    let timer: number;
    if (phase === 'initial') {
      timer = window.setTimeout(() => setPhase('visible'), FIRST_NOTICE_MS);
    } else if (phase === 'visible') {
      timer = window.setTimeout(() => setPhase('gap'), NOTICE_VISIBLE_MS);
    } else {
      const waitMs = phase === 'dismissed' ? DISMISS_PAUSE_MS : NOTICE_GAP_MS;
      timer = window.setTimeout(() => {
        setNoticeIndex(index => (index + 1) % NOTICES.length);
        setPhase('visible');
      }, waitMs);
    }

    return () => window.clearTimeout(timer);
  }, [phase, isOpen, isPaused]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const dismissNotice = () => {
    setIsPaused(false);
    setPhase('dismissed');
  };

  const openFromNotice = () => {
    setIsPaused(false);
    setPhase('gap');
    setIsOpen(true);
  };

  const handleNoticeLinkClick = () => {
    setIsPaused(false);
    setPhase('gap');
  };

  const toggle = () => {
    setIsPaused(false);
    setPhase('gap');
    setIsOpen(open => !open);
  };

  const noticeTitle = t(
    `chatbot.notices.${activeNotice.key}.title`,
    activeNotice.defaultTitle
  );
  const noticeBody = t(
    `chatbot.notices.${activeNotice.key}.body`,
    activeNotice.defaultBody
  );
  const NoticeIcon = activeNotice.Icon;
  const noticeContent = (
    <span className="flex items-start gap-2.5">
      {NoticeIcon ? (
        <span
          className={[
            'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full',
            activeNotice.tone === 'urgent'
              ? 'bg-ed-red/10 text-ed-red'
              : 'bg-ed-navy-tint text-ed-navy',
          ].join(' ')}
          aria-hidden="true"
        >
          <NoticeIcon className="h-3.5 w-3.5" />
        </span>
      ) : (
        <span
          className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0"
          aria-hidden="true"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ed-navy/60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ed-navy" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-display text-sm font-bold leading-snug text-ed-ink">
          {noticeTitle}
        </span>
        <span className="mt-0.5 block text-xs leading-snug font-medium text-ed-ink-2">
          {noticeBody}
        </span>
      </span>
      {activeNotice.href ? (
        <ArrowRight
          className="mt-1 h-3.5 w-3.5 shrink-0 text-ed-ink-4 transition-transform group-hover:translate-x-0.5 group-hover:text-ed-navy"
          aria-hidden="true"
        />
      ) : null}
    </span>
  );

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6">
      <div className="relative flex flex-col items-end">
        <div
          role="status"
          aria-live="polite"
          aria-hidden={!showNotice}
          inert={!showNotice}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className={[
            'absolute right-0 bottom-full mb-3 w-max max-w-[min(18.5rem,calc(100vw-2rem))] rounded-2xl rounded-br-md border border-ed-rule bg-ed-paper py-2.5 pr-7 pl-3.5 shadow-[0_16px_36px_-24px_rgba(27,42,34,0.5)]',
            'transition-all duration-500 ease-out',
            showNotice
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-3 opacity-0',
          ].join(' ')}
        >
          {activeNotice.href ? (
            <Link
              to={activeNotice.href}
              onClick={handleNoticeLinkClick}
              className="group block no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ed-navy"
            >
              {noticeContent}
            </Link>
          ) : (
            <button
              type="button"
              onClick={openFromNotice}
              className="group block cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ed-navy"
            >
              {noticeContent}
            </button>
          )}
          <button
            type="button"
            onClick={dismissNotice}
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
