import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';
import { footerNavigation } from '../../data/navigation';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
// White tree variant: the standard mark's dark green vanishes on the footer's
// green band.
import logo from '../../assets/better-bogo-light.svg';

const linkClass =
  'text-white/80 no-underline transition-colors hover:text-white hover:underline';

const Footer: React.FC = () => {
  const { t } = useTranslation('common');

  const getSocialIcon = (label: string) => {
    switch (label) {
      case 'Facebook':
        return <Facebook className="h-5 w-5" />;
      case 'X':
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      case 'Email':
        return <Mail className="h-5 w-5" />;
      case 'Instagram':
        return <Instagram className="h-5 w-5" />;
      case 'YouTube':
        return <Youtube className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer className="mt-auto border-t-4 border-ed-sage bg-ed-navy-ink pt-14 pb-7 text-sm text-ed-stone/85 max-md:pt-10">
      <Container>
        <div className="grid grid-cols-1 gap-10 border-b border-ed-moss/25 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_repeat(3,1fr)] max-md:gap-8 max-md:pb-8">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt=""
                aria-hidden
                className="h-10 w-auto shrink-0"
              />
              <div>
                <div className="font-display text-lg font-bold text-white">
                  {t('site_name')}
                </div>
                <div className="eyebrow text-[10px] text-white/60">
                  {t('footerNav.portalLabel')}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-[340px] leading-relaxed text-white/60">
              {t('site_description')}
            </p>
            {footerNavigation.socialLinks.length > 0 && (
              <div className="mt-6 flex gap-4">
                {footerNavigation.socialLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    className="text-white/60 transition-colors hover:text-white"
                    {...(link.href.startsWith('mailto:')
                      ? {}
                      : { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    {getSocialIcon(link.label)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {footerNavigation.mainSections.map(section => (
            <div key={section.title}>
              <h3 className="eyebrow mb-[18px] font-mono text-white">
                {section.titleKey ? t(section.titleKey) : section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map(link => {
                  const label = link.labelKey ? t(link.labelKey) : link.label;
                  const isExternal = /^https?:\/\//.test(link.href);
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {label}
                        </a>
                      ) : (
                        <Link to={link.href} className={linkClass}>
                          {label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="text-white/60">{t('footer.copyright')}</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
