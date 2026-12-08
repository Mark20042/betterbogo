import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import Notice from '../components/ui/Notice';
import PageList from '../components/sections/PageList';
import { useParams } from 'react-router';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  loadMarkdownContent,
  type MarkdownContent,
} from '../lib/markdownLoader';
import { createMarkdownComponents } from '../lib/markdownComponents';
import { getTypographyTheme } from '../lib/typographyThemes';
import {
  serviceCategories,
  governmentCategories,
  getCategorySubcategories,
  isNestedCategory,
  type CategoryIndex,
} from '../data/yamlLoader';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import OnThisPage from '../components/ui/OnThisPage';
import { extractHeadings } from '../lib/headings';

// A sidebar only earns its place once there is somewhere to jump to
const MIN_SIDEBAR_HEADINGS = 2;

const humanize = (slug: string) =>
  slug.replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase());

const plainText = (markdown: string) =>
  markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

interface DocumentProps {
  theme?: string;
  categoryType?: 'service' | 'government';
}

export default function Document({
  theme: initialTheme = 'default',
  categoryType,
}: DocumentProps) {
  const { t } = useTranslation();
  const { documentSlug, category } = useParams();
  const [markdownContent, setMarkdownContent] =
    useState<MarkdownContent | null>(null);
  const [nestedIndex, setNestedIndex] = useState<CategoryIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const markdownComponents = createMarkdownComponents(
    getTypographyTheme(initialTheme)
  );

  const [breadcrumbs, setBreadcrumbs] = useState([
    { label: t('common.home'), href: '/' },
  ]);

  useEffect(() => {
    if (!documentSlug || !category || !categoryType) {
      setError(t('document.noDocument'));
      setLoading(false);
      return;
    }

    const loadContent = async () => {
      try {
        setLoading(true);
        setError(null);

        const isGovernment = categoryType === 'government';
        const categories = isGovernment
          ? governmentCategories.categories
          : serviceCategories.categories;
        const sectionLabel = isGovernment
          ? t('navbar.government')
          : t('navbar.services');
        const sectionHref = isGovernment ? '/government' : '/services';
        const categoryData = categories.find(c => c.slug === category);

        // An actual markdown page always wins: slugs such as "education" are
        // both a services category and a facilities page.
        try {
          const content = await loadMarkdownContent(
            documentSlug,
            category,
            categoryType
          );
          setMarkdownContent(content);
          setNestedIndex(null);

          setBreadcrumbs([
            { label: t('common.home'), href: '/' },
            { label: sectionLabel, href: sectionHref },
            {
              label: t(
                `categories.${category}.name`,
                categoryData?.category ?? category
              ),
              href: `${sectionHref}/${category}`,
            },
            {
              label: content.title ?? documentSlug,
              href: `${sectionHref}/${category}/${documentSlug}`,
            },
          ]);
          return;
        } catch (loadError) {
          // Only fall through to a nested listing when no such page exists
          if (!isNestedCategory(documentSlug)) throw loadError;
        }

        const index = await getCategorySubcategories(documentSlug);
        setNestedIndex(index);
        setMarkdownContent(null);
        setBreadcrumbs([
          { label: t('common.home'), href: '/' },
          { label: sectionLabel, href: sectionHref },
          {
            label: t(
              `categories.${category}.name`,
              categoryData?.category ?? category
            ),
            href: `${sectionHref}/${category}`,
          },
          {
            label: index.title ?? humanize(documentSlug),
            href: `${sectionHref}/${category}/${documentSlug}`,
          },
        ]);
      } catch (err) {
        setError(err instanceof Error ? err.message : t('document.loadFailed'));
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [documentSlug, category, categoryType, t]);

  const headings = useMemo(
    () => (markdownContent ? extractHeadings(markdownContent.body) : []),
    [markdownContent]
  );

  // Content loads asynchronously, so the browser can't honour a #section in
  // the URL on its own; jump to it once the article is rendered.
  useEffect(() => {
    if (!markdownContent || !window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    document.getElementById(id)?.scrollIntoView();
  }, [markdownContent]);

  if (loading) {
    return (
      <Section>
        <Notice description={t('document.loading')} />
      </Section>
    );
  }

  if (error) {
    return (
      <Section>
        <Breadcrumbs className="mb-8" items={breadcrumbs} />
        <Notice title={t('document.notFoundTitle')} description={error} />
      </Section>
    );
  }

  if (nestedIndex) {
    return (
      <>
        <SEO
          title={documentSlug}
          keywords={`${documentSlug}, government services, local government`}
        />
        <Section>
          <Breadcrumbs className="mb-8" items={breadcrumbs} />
          {(nestedIndex.title || nestedIndex.description) && (
            <div className="mb-8">
              {nestedIndex.title && <Heading>{nestedIndex.title}</Heading>}
              {nestedIndex.description && (
                <Text size="lg">{nestedIndex.description}</Text>
              )}
            </div>
          )}
          <PageList pages={nestedIndex.pages} layout={nestedIndex.layout} />
        </Section>
      </>
    );
  }

  if (!markdownContent) {
    return null;
  }

  const title = markdownContent.title ?? humanize(documentSlug ?? '');
  const showSidebar = headings.length >= MIN_SIDEBAR_HEADINGS;

  return (
    <>
      <SEO
        title={title}
        description={
          markdownContent.description
            ? plainText(markdownContent.description)
            : `Government service information for ${documentSlug}`
        }
        keywords={`${documentSlug}, government services, public services, local government`}
      />

      <section className="border-b-4 border-ed-moss bg-ed-navy-2 py-14 text-ed-on-band max-md:py-8">
        <Container>
          <Breadcrumbs className="mb-8" items={breadcrumbs} onBand />
          <div className="max-w-[850px]">
            <h1 className="font-display text-[clamp(32px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.02em] text-ed-on-band">
              {title}
            </h1>
            {markdownContent.description && (
              <div className="mt-5 max-w-[720px] text-lg leading-relaxed text-ed-on-band/85 max-md:text-base [&_a]:text-ed-on-band [&_a]:underline [&_p]:text-ed-on-band/85 [&_strong]:text-ed-on-band">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    ...markdownComponents,
                    p: ({ children }) => <p>{children}</p>,
                  }}
                >
                  {markdownContent.description}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </Container>
      </section>

      <Container className="py-12 max-md:py-6">
        <div
          className={
            showSidebar
              ? 'lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-14'
              : undefined
          }
        >
          {showSidebar && <OnThisPage headings={headings} />}
          <article className="markdown-content min-w-0 max-w-[820px] [&>h2:first-child]:mt-0">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {markdownContent.body}
            </ReactMarkdown>
          </article>
        </div>
      </Container>
    </>
  );
}
