import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Menu, ChevronDown, Search } from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import type { LanguageType } from '../../types/index';
import { Link, useLocation } from 'react-router';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';
import { ACTIVE_LANGUAGES } from '../../i18n/languages';
import { isMeilisearchEnabled } from '../../lib/meilisearch';
import Container from '../ui/Container';
import EmergencyHotlines from './EmergencyHotlines';
import StripInfo from './StripInfo';
import logo from '../../assets/bogo_city_logo.webp';

// Navigation sits centred on the masthead line, between wordmark and actions.
const navLinkClass =
  'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 font-display text-[15px] font-semibold text-ed-ink-2 no-underline transition-colors hover:bg-ed-navy-tint hover:text-ed-navy';

const navLinkActiveClass = 'bg-ed-navy-tint text-ed-navy';

const mobileLinkClass =
  'flex w-full items-center justify-between px-4 py-3 font-display text-base font-semibold text-ed-ink-2 hover:bg-ed-navy-tint hover:text-ed-navy';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { t, i18n } = useTranslation('common');
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  // Highlight the single most specific matching item so overlapping links
  // (e.g. a service category that also backs "Projects") don't both light up.
  const activeHref = useMemo(() => {
    const isExternal = (href: string) =>
      href.startsWith('http') || href.startsWith('mailto:');
    const matches = mainNavigation
      .filter(item => !isExternal(item.href))
      .filter(item =>
        item.href === '/'
          ? location.pathname === '/'
          : location.pathname === item.href ||
            location.pathname.startsWith(`${item.href}/`)
      )
      .sort((a, b) => b.href.length - a.href.length);
    return matches[0]?.href ?? null;
  }, [location.pathname]);

  // Publish the sticky header's height so in-page anchors and sticky
  // sidebars can clear it (see --header-height in index.css).
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--header-height', `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-height');
    };
  }, []);

  const navLabel = (label: string) =>
    t(`navbar.${label.replace(' ', '').toLowerCase()}`, label);

  const isExternalHref = (href: string) =>
    href.startsWith('http') || href.startsWith('mailto:');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setActiveMenu(null);
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveMenu(null);
  };

  const toggleSubmenu = (label: string) => {
    setActiveMenu(activeMenu === label ? null : label);
  };

  const changeLanguage = (newLanguage: LanguageType) => {
    i18n.changeLanguage(newLanguage);
  };

  // Two-tone wordmark, like BetterBaguio: the first word stays ink, the place
  // name carries the brand colour. The split sits on the last capital.
  const brandSource = import.meta.env.VITE_SITE_NAME || 'BetterBogo';
  let nameBreak = brandSource.length;
  for (let i = brandSource.length - 1; i > 0; i -= 1) {
    const char = brandSource[i];
    if (char !== char.toLowerCase()) {
      nameBreak = i;
      break;
    }
  }
  const brandLead = brandSource.slice(0, nameBreak);
  const brandName = brandSource.slice(nameBreak);

  const languageSelect = (className: string) => (
    <select
      value={i18n.resolvedLanguage ?? i18n.language}
      onChange={e => changeLanguage(e.target.value as LanguageType)}
      aria-label={t('navbar.language')}
      className={className}
    >
      {ACTIVE_LANGUAGES.map(lang => (
        <option key={lang.code} value={lang.code} className="text-ed-ink">
          {lang.name}
        </option>
      ))}
    </select>
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-ed-rule bg-ed-paper"
    >
      {/* Utility strip — emergency hotlines, with only the language */}
      <div className="bg-ed-navy-ink text-ed-on-band">
        <Container className="grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1 py-1 sm:items-center sm:py-2.5 xl:flex xl:flex-wrap xl:gap-y-0">
          <div className="row-span-2 min-w-0 lg:flex lg:flex-1 lg:items-center xl:row-span-1">
            <EmergencyHotlines />
          </div>
          <div className="col-start-2 row-start-1 flex shrink-0 items-center gap-2 sm:gap-3 xl:order-3 xl:col-auto xl:row-auto">
            <div className="relative shrink-0">
              {languageSelect(
                'w-[5.5rem] appearance-none border border-ed-on-band/25 bg-transparent py-1 pl-1.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-ed-on-band transition-colors hover:border-ed-on-band/55 focus:border-ed-on-band focus:outline-none sm:w-[6.5rem]'
              )}
              <ChevronDown
                className="pointer-events-none absolute right-1 top-1/2 h-3 w-3 -translate-y-1/2 text-ed-on-band/60"
                aria-hidden
              />
            </div>
          </div>
          <StripInfo className="col-start-2 row-start-2 justify-end xl:order-2 xl:basis-auto xl:col-auto xl:row-auto" />
        </Container>
      </div>

      {/* Masthead — wordmark left, navigation centred, actions right */}
      <Container className="relative flex items-center justify-between gap-3 py-3 lg:gap-5">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 no-underline"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt=""
            aria-hidden
            className="h-10 w-auto shrink-0 max-md:h-8"
          />
          <span className="whitespace-nowrap font-display text-xl font-bold leading-tight tracking-[-0.01em] max-md:text-lg">
            {brandLead && (
              <span className="font-extrabold text-ed-ink">{brandLead}</span>
            )}
            <span className="relative inline-block font-bold text-ed-navy-2">
              {brandName}
              <svg
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
                className="pointer-events-none absolute inset-x-0 -bottom-[6px] h-[7px] w-full overflow-visible text-ed-sage"
              >
                <path
                  d="M2 7 C 26 2, 74 2, 98 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 2xl:ml-auto 2xl:flex"
          aria-label="Main"
        >
          {mainNavigation.map(item => (
            <div key={item.label} className="group relative">
              {isExternalHref(item.href) ? (
                <a
                  href={item.href}
                  className={cn(
                    navLinkClass,
                    activeHref === item.href && navLinkActiveClass
                  )}
                >
                  {navLabel(item.label)}
                </a>
              ) : (
                <Link
                  to={item.href}
                  className={cn(
                    navLinkClass,
                    activeHref === item.href && navLinkActiveClass
                  )}
                >
                  {navLabel(item.label)}
                  {item.children && (
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  )}
                </Link>
              )}
              {item.children && (
                <div className="invisible absolute left-0 z-50 min-w-64 border border-ed-rule bg-ed-paper py-2 opacity-0 shadow-sm transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div role="menu" aria-orientation="vertical">
                    {item.children.map(child => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm text-ed-ink-2 no-underline hover:bg-ed-navy-tint hover:text-ed-navy"
                        role="menuitem"
                      >
                        {child.labelKey ? t(child.labelKey) : child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {isMeilisearchEnabled && (
            <Link
              to="/search"
              className="hidden h-10 items-center gap-2 border border-ed-navy bg-ed-navy px-4 text-sm font-medium text-white no-underline transition-colors hover:bg-ed-navy-ink hover:text-white lg:inline-flex"
            >
              <Search className="h-4 w-4" aria-hidden />
              {t('common.search')}
            </Link>
          )}

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            aria-expanded={isOpen}
            className="inline-flex items-center justify-center p-2 text-ed-ink hover:bg-ed-navy-tint hover:text-ed-navy 2xl:hidden"
          >
            <span className="sr-only">
              {isOpen ? t('navbar.closeMenu') : t('navbar.openMenu')}
            </span>
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        className={`border-t border-ed-rule bg-ed-paper 2xl:hidden ${isOpen ? 'block' : 'hidden'}`}
      >
        <Container className="space-y-1 px-0 py-3">
          {mainNavigation.map(item =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  aria-expanded={activeMenu === item.label}
                  className={cn(
                    mobileLinkClass,
                    activeHref === item.href && navLinkActiveClass
                  )}
                >
                  {navLabel(item.label)}
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      activeMenu === item.label ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>
                {activeMenu === item.label && (
                  <div className="space-y-1 border-l-2 border-ed-navy bg-ed-paper-2 py-2 ml-4">
                    <Link
                      to={item.href}
                      onClick={closeMenu}
                      className="block px-4 py-2 text-sm font-semibold text-ed-navy hover:underline"
                    >
                      {navLabel(item.label)} — {t('navbar.viewAll')}
                    </Link>
                    {item.children.map(child => (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={closeMenu}
                        className="block px-4 py-2 text-sm text-ed-ink-2 hover:text-ed-navy"
                      >
                        {child.labelKey ? t(child.labelKey) : child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : isExternalHref(item.href) ? (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {navLabel(item.label)}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeMenu}
                className={cn(
                  mobileLinkClass,
                  activeHref === item.href && navLinkActiveClass
                )}
              >
                {navLabel(item.label)}
              </Link>
            )
          )}
          {isMeilisearchEnabled && (
            <Link to="/search" onClick={closeMenu} className={mobileLinkClass}>
              {t('common.search')}
            </Link>
          )}
        </Container>
      </div>
    </header>
  );
};

export default Navbar;
