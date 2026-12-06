import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url }) => {
  const siteTitle = title
    ? `${title} — Nneji Chidi Ben`
    : 'Nneji Chidi Ben — Full-Stack & Systems Engineer';
  const siteDescription =
    description ||
    'Portfolio of Nneji Chidi Ben. Full-Stack & Systems Engineer (Backend Developer @ SkyGrid Tech) with 40+ live production websites and 89 published open-source packages.';
  const siteImage = image || 'https://benimaru.cv/og-studio.png';
  const siteUrl = url || 'https://benimaru.cv/';

  return (
    <Helmet>
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={siteUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_NG" />
      <meta property="og:site_name" content="Nneji Chidi Ben" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={siteTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@Benimaru177" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />
      <meta
        name="twitter:image:alt"
        content="Chidi Ben — Software. Systems. A human touch."
      />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              '@id': `${siteUrl}#person`,
              name: 'Nneji Chidi Ben',
              alternateName: 'Chidi Ben',
              jobTitle: 'Full-Stack & Systems Engineer',
              email: 'mailto:chidiisking7@gmail.com',
              url: siteUrl,
              image: siteImage,
              sameAs: [
                'https://github.com/Chidi09',
                'https://linkedin.com/in/chidi-nneji-b70913377',
                'https://twitter.com/Benimaru177',
                'https://wa.me/2347019008948',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Lagos',
                addressCountry: 'NG',
              },
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Crawford University',
              },
              knowsAbout: [
                'Go',
                'AWS Lambda',
                'NestJS',
                'Rust',
                'Next.js',
                'Astro',
                'TypeScript',
                'Python',
                'FastAPI',
                'Dart',
                'Flutter',
                'Cloudflare Workers',
                'PostgreSQL',
                'WebAssembly',
                'Docker',
              ],
            },
            {
              '@type': 'WebSite',
              '@id': `${siteUrl}#website`,
              url: siteUrl,
              name: 'Nneji Chidi Ben — Portfolio & Engineering Practice',
              description: siteDescription,
              publisher: {
                '@id': `${siteUrl}#person`,
              },
            },
          ],
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
