import ServicePage from "@/features/services/page/ServicePage";
import { servicePageData } from "@/public/data/services";
import { buildMetadata, SERVICE_SEO, serviceSchema } from "@/lib/seo";
import { notFound } from "next/navigation";

// Generate all service URLs at build time
export function generateStaticParams() {
  return servicePageData.map((service) => ({
    slug: service.slug,
  }));
}

// Per-service title, description, keywords, canonical and social tags
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seo = SERVICE_SEO[slug];
  if (!seo) return {};
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/${slug}`,
    keywords: seo.keywords,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;

  const data = servicePageData.find(
    (service) => service.slug === slug
  );

  if (!data) {
    notFound();
  }

  return (
    <>
      {/* Source-only structured data; nothing renders in the UI */}
      {serviceSchema(slug).map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <ServicePage data={data} />
    </>
  );
}
