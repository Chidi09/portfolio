import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url }) => {
  const siteTitle = title ? `${title} — Nneji Chidi Ben` : 'Nneji Chidi Ben — Full-Stack & Systems Engineer';
  const siteDescription = description || "Portfolio of Nneji Chidi Ben. Full-Stack & Systems Engineer (Backend Developer @ SkyGrid Tech) with 40+ live production websites and 89 published open-source packages across crates.io, pub.dev, npm, and pkg.go.dev.";
  const siteImage = image || "https://benimaru.cv/og.png";
  const siteUrl = url || "https://benimaru.cv/";

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name='description' content={siteDescription} />
      {keywords && <meta name='keywords' content={keywords} />}
      <link rel="canonical" href={siteUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${siteUrl}#person`,
              "name": "Nneji Chidi Ben",
              "alternateName": "Chidi Ben",
              "jobTitle": "Full-Stack & Systems Engineer",
              "email": "mailto:chidiisking7@gmail.com",
              "url": siteUrl,
              "image": siteImage,
              "sameAs": [
                "https://github.com/Chidi09",
                "https://linkedin.com/in/chidi-nneji-b70913377",
                "https://twitter.com/Benimaru177",
                "https://wa.me/2347019008948"
              ],
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Lagos",
                "addressCountry": "NG"
              },
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "Crawford University"
              },
              "knowsAbout": [
                "Go",
                "AWS Lambda",
                "NestJS",
                "TypeScript",
                "Next.js",
                "Astro",
                "Cloudflare Workers",
                "Rust",
                "Python",
                "FastAPI",
                "Dart",
                "Flutter",
                "PostgreSQL",
                "WebAssembly",
                "Docker"
              ]
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl}#website`,
              "url": siteUrl,
              "name": "Nneji Chidi Ben — Portfolio & Engineering Practice",
              "description": siteDescription,
              "publisher": {
                "@id": `${siteUrl}#person`
              }
            }
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
