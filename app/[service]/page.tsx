import AboutCta from "@/component/about/AboutCta";
import ServiceHero from "@/component/services/ServiceHero";
import {
  ServiceFaq,
  ServiceIncluded,
  ServiceOfferings,
  ServiceProcess,
  ServiceRelated,
  ServiceStack,
} from "@/component/services/ServiceSections";
import { getServicePage, serviceUrl, servicePages } from "@/lib/services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Each service has a top-level page, e.g. /web-design-development. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};

  return {
    title: service.meta.title,
    description: service.meta.description,
    alternates: { canonical: serviceUrl(service.slug) },
    openGraph: { title: service.meta.title, description: service.meta.description },
    twitter: {
      card: "summary_large_image",
      title: service.meta.title,
      description: service.meta.description,
    },
  };
}

const page = async ({ params }: { params: Promise<{ service: string }> }) => {
  const { service: slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();

  return (
    <div className="bg-home-paper">
      <ServiceHero service={service} />
      <ServiceOfferings service={service} />
      <ServiceIncluded service={service} />
      <ServiceProcess service={service} />
      <ServiceStack service={service} />
      <ServiceFaq service={service} />
      <ServiceRelated service={service} />
      <AboutCta />
    </div>
  );
};

export default page;
