import { categories, getCategory } from '../data/categories';
import { company } from '../data/company';
import { productImages } from '../data/images';
import { getProduct, productsInCategory } from '../data/products';
import { paths } from '../routes/paths';
import { siteUrl } from './site';

export interface PageMeta {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  image: string;
  jsonLd: object[];
}

const brandSuffix = 'Elixir Engineering & Electrical Industries';
const absolute = (path: string) => `${siteUrl}${path === '/' ? '/' : path}`;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: company.name,
  alternateName: company.shortName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/apple-touch-icon.png`,
  foundingDate: company.established,
  email: company.email,
  telephone: company.phones.map((p) => p.display),
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    postalCode: company.address.postalCode,
    addressCountry: 'IN',
  },
  sameAs: company.social.map((s) => s.href),
};

const breadcrumbs = (trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

type StaticMeta = Pick<PageMeta, 'title' | 'description' | 'noindex'> & { crumb?: string };

const staticMeta: Record<string, StaticMeta> = {
  [paths.home]: {
    title: `MCB, Isolator, Changeover and RCCB Manufacturer in Delhi | ${company.shortName}`,
    description:
      'Elixir Engineering & Electrical Industries manufactures V-Safe MCBs, isolators, changeovers, RCCBs and DP enclosures at Mundka, New Delhi. Established in 2001.',
  },
  [paths.about]: {
    title: `About Us | ${brandSuffix}`,
    description:
      'Company profile, quality policy, manufacturing facility and core competence of Elixir Engineering & Electrical Industries, Mundka, New Delhi.',
    crumb: 'About us',
  },
  [paths.categories]: {
    title: `Product Categories | ${brandSuffix}`,
    description: `Browse V-Safe low voltage switchgear by category: ${categories.map((c) => c.name).join(', ')}.`,
    crumb: 'Categories',
  },
  [paths.products]: {
    title: `Products: MCB, RCCB, Changeover and Isolator | ${brandSuffix}`,
    description:
      'The V-Safe product range: MCB changeovers, four pole RCCBs, miniature circuit breakers, modular MCBs, double pole enclosures and isolators.',
    crumb: 'Products',
  },
  [paths.priceList]: {
    title: `Price List | ${brandSuffix}`,
    description: 'Request current prices for V-Safe MCBs, RCCBs, changeovers, isolators and enclosures.',
    crumb: 'Price list',
  },
  [paths.distributorship]: {
    title: `Distributorship | ${brandSuffix}`,
    description: 'Apply to join Elixir Engineering & Electrical Industries as a distributor of V-Safe switchgear.',
    crumb: 'Distributorship',
  },
  [paths.contact]: {
    title: `Contact Us | ${brandSuffix}`,
    description: `Call ${company.phones[0].display}, email ${company.email} or visit ${company.address.line1}, ${company.address.line2}.`,
    crumb: 'Contact us',
  },
  [paths.privacy]: {
    title: `Privacy Policy | ${brandSuffix}`,
    description: 'Privacy policy of Elixir Engineering & Electrical Industries.',
    noindex: true,
    crumb: 'Privacy policy',
  },
  [paths.terms]: {
    title: `Terms and Conditions | ${brandSuffix}`,
    description: 'Terms and conditions of Elixir Engineering & Electrical Industries.',
    noindex: true,
    crumb: 'Terms and conditions',
  },
};

const defaultImage = `${siteUrl}/og-image.jpg`;

export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';
  const [, section, slug] = path.split('/');

  const page = staticMeta[path];
  if (page) {
    return {
      title: page.title,
      description: page.description,
      noindex: page.noindex,
      canonical: absolute(path),
      image: defaultImage,
      jsonLd: [organization, ...(page.crumb ? [breadcrumbs([[page.crumb, path]])] : [])],
    };
  }

  const product = section === 'products' ? getProduct(slug) : undefined;
  if (product) {
    const image = `${siteUrl}${productImages[product.images[0].key].src}`;
    return {
      title: `${product.name} | ${brandSuffix}`,
      description:
        product.description === product.name
          ? `${product.name} by V-Safe, manufactured by ${company.name}, New Delhi. Send an enquiry.`
          : product.description,
      canonical: absolute(path),
      image,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          image,
          url: absolute(path),
          category: getCategory(product.categories[0])?.name,
          brand: { '@type': 'Brand', name: company.brand },
          manufacturer: { '@type': 'Organization', name: company.name, '@id': `${siteUrl}/#organization` },
        },
        breadcrumbs([['Products', paths.products], [product.name, path]]),
      ],
    };
  }

  const category = section === 'categories' ? getCategory(slug) : undefined;
  if (category) {
    return {
      title: `${category.name}: V-Safe Products | ${brandSuffix}`,
      description: `${category.name} from ${company.name}: ${productsInCategory(category.slug).map((p) => p.name).join(', ')}.`,
      canonical: absolute(path),
      image: defaultImage,
      jsonLd: [breadcrumbs([['Categories', paths.categories], [category.name, path]])],
    };
  }

  return {
    title: `Page not found | ${brandSuffix}`,
    description: 'This page does not exist.',
    noindex: true,
    image: defaultImage,
    jsonLd: [],
  };
}

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head markup for a page. Used by the prerenderer and on client navigation, so the two cannot drift. */
export function renderHead(pathname: string): string {
  const m = getPageMeta(pathname);
  const tags = [
    `<title data-seo>${escape(m.title)}</title>`,
    `<meta data-seo name="description" content="${escape(m.description)}">`,
    m.canonical && `<link data-seo rel="canonical" href="${escape(m.canonical)}">`,
    m.noindex && `<meta data-seo name="robots" content="noindex">`,
    `<meta data-seo property="og:type" content="website">`,
    `<meta data-seo property="og:site_name" content="${escape(company.name)}">`,
    `<meta data-seo property="og:title" content="${escape(m.title)}">`,
    `<meta data-seo property="og:description" content="${escape(m.description)}">`,
    m.canonical && `<meta data-seo property="og:url" content="${escape(m.canonical)}">`,
    `<meta data-seo property="og:image" content="${escape(m.image)}">`,
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    ...m.jsonLd.map(
      (d) => `<script data-seo type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
    ),
  ];
  return tags.filter(Boolean).join('\n    ');
}
