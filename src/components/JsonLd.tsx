import { site, faqs, features, moreFeatures } from "@/lib/site";

/**
 * Structured data (schema.org JSON-LD) for search engines and AI assistants.
 * Rendered on every page by the root layout; the nodes reference each other by
 * @id. The homepage FAQ is separate (FaqJsonLd below), because FAQPage markup
 * belongs only on the page that shows those questions.
 */
export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#app`,
        name: "Shuffle",
        alternateName: "Shuffle File Manager",
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "File Manager",
        operatingSystem: "macOS 12+",
        processorRequirements: "Apple Silicon or Intel (universal binary)",
        description: site.description,
        url: site.url,
        downloadUrl: site.dmgUrl,
        installUrl: site.url,
        softwareVersion: site.version,
        license: "https://opensource.org/licenses/MIT",
        isAccessibleForFree: true,
        image: `${site.url}/logo.png`,
        screenshot: `${site.url}/videos/hero-poster.jpg`,
        sameAs: [site.githubUrl, site.alternativeToUrl],
        featureList: [...features, ...moreFeatures].map((f) => f.title),
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        author: {
          "@type": "Person",
          name: site.author,
        },
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        // Language and repository are properties of SoftwareSourceCode, not of
        // SoftwareApplication.
        "@type": "SoftwareSourceCode",
        "@id": `${site.url}/#source`,
        name: "Shuffle source code",
        codeRepository: site.githubUrl,
        programmingLanguage: site.language,
        license: "https://opensource.org/licenses/MIT",
        targetProduct: { "@id": `${site.url}/#app` },
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: "Shuffle",
        url: site.url,
        logo: `${site.url}/logo.png`,
        sameAs: [site.githubUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: "Shuffle",
        description: site.description,
        publisher: { "@id": `${site.url}/#org` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD is trusted, static, server-rendered content.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

/** The homepage FAQ. Render it only where the Faq component is shown. */
export function FaqJsonLd() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
    />
  );
}
