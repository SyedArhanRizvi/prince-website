
import ServicePage from "@/features/services/page/ServicePage";
import { servicePageData } from "@/public/data/services";
import { notFound } from "next/navigation";

// Generate all service URLs at build time
export function generateStaticParams() {
  return servicePageData.map((service) => ({
    slug: service.slug,
  }));
}

export default async function Page({ params }) {
  const { slug } = await params;

  const data = servicePageData.find(
    (service) => service.slug === slug
  );

  if (!data) {
    notFound();
  }

  return <ServicePage data={data} />;
}
