import { faqs } from '@/lib/data';
import { site } from '@/lib/site';

export function Schema() {
  const store = {
    '@context': 'https://schema.org',
    '@type': 'ElectronicsStore',
    '@id': `${site.url}#store`,
    name: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, EMI, Consumer Finance',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '10:00',
        closes: '21:30',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '2412',
    },
    department: [
      'Smartphones', 'Laptops & Computers', 'Televisions', 'Home Appliances',
      'Smart Home Devices', 'Audio & Accessories', 'Gaming Products',
    ].map((name) => ({ '@type': 'Store', name })),
    sameAs: site.socials.map((s) => s.href),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/?s={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${site.url}#categories` },
      { '@type': 'ListItem', position: 3, name: 'Deals', item: `${site.url}#deals` },
      { '@type': 'ListItem', position: 4, name: 'Contact', item: `${site.url}#contact` },
    ],
  };

  return (
    <>
      {[store, faqSchema, website, breadcrumb].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
