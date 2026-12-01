import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  /** Absolute URL of this page. Derived from the address bar when omitted. */
  url?: string;
  /** Path to advertise in the canonical URL, when it differs from the address bar. */
  path?: string;
  type?: string;
  siteName?: string;
  /** Keep thin or query-driven pages out of the index (e.g. /search). */
  noIndex?: boolean;
}

const env = import.meta.env;
const stripSlash = (value: string) => value.replace(/\/+$/, '');

/**
 * The public origin of the site. `VITE_WEBSITE_URL` wins; without it we fall
 * back to the address bar so canonical and Open Graph URLs stay absolute even
 * in a preview deployment.
 */
function siteOrigin() {
  if (env.VITE_WEBSITE_URL) return stripSlash(env.VITE_WEBSITE_URL);
  if (typeof window !== 'undefined') return stripSlash(window.location.origin);
  return '';
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  path,
  type = 'website',
  siteName = env.VITE_GOVERNMENT_NAME || 'City of Bogo, Cebu',
  noIndex = false,
}: SEOProps) {
  const origin = siteOrigin();
  const currentPath =
    path ??
    (typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}`
      : '/');

  const defaultTitle = `${siteName} | BetterBogo`;
  const defaultDescription =
    env.VITE_SITE_DESCRIPTION ||
    `Community-powered civic portal for the ${siteName}. Access local government services, officials, and barangay information.`;
  const defaultKeywords =
    env.VITE_SITE_KEYWORDS ||
    'Bogo City, City of Bogo, Cebu, BetterBogo, BetterGov.ph, Region VII, local government, public services';

  const fullTitle = title ? `${title} | ${siteName}` : defaultTitle;
  const fullDescription = description || defaultDescription;
  const fullKeywords = keywords || defaultKeywords;
  const fullUrl = url || `${origin}${currentPath}`;
  const fullImage = image || env.VITE_OG_IMAGE_URL || `${origin}/og-image.jpg`;
  const twitterHandle = env.VITE_TWITTER_HANDLE || '';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GovernmentOrganization',
        '@id': `${origin}/#organization`,
        name: siteName,
        alternateName: 'BetterBogo',
        url: `${origin}/`,
        logo: `${origin}/apple-touch-icon.png`,
        image: fullImage,
        description: defaultDescription,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bogo City',
          addressRegion: 'Cebu',
          addressCountry: 'PH',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Cebu, Philippines',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: `${siteName} | BetterBogo`,
        description: defaultDescription,
        inLanguage: 'en-PH',
        publisher: { '@id': `${origin}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${origin}/search?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: fullTitle,
        description: fullDescription,
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
        inLanguage: 'en-PH',
      },
    ],
  };

  return (
    <Helmet>
      {/* Basic metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords} />
      <meta name="author" content={siteName} />
      <meta
        name="robots"
        content={
          noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
        }
      />
      <meta name="language" content="English" />
      <meta name="geo.region" content="PH-CEB" />
      <meta name="geo.placename" content="Bogo City" />
      <meta name="theme-color" content="#3A5A40" />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content={`Seal and name of the ${siteName}`}
      />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_PH" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />
      {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}

      {/* Canonical */}
      <link rel="canonical" href={fullUrl} />

      {/* Icons */}
      <link rel="icon" href="/favicon.ico" sizes="32x32" />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />

      {/* Feeds the rich result shown under a Google listing */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
