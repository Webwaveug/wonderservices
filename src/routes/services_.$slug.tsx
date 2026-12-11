import { createFileRoute, notFound } from "@tanstack/react-router";
import { OfferingPage } from "@/components/site/OfferingPage";
import { services } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const offering = services.find((service) => service.slug === params.slug);
    if (!offering) throw notFound();
    return offering;
  },
  head: ({ loaderData }) => seo(loaderData?.name ?? "Service", loaderData?.text ?? "Explore creative and professional services from Wonder Services Limited."),
  component: ServiceDetail,
});

function ServiceDetail() {
  const offering = Route.useLoaderData();
  return <OfferingPage offering={offering} kind="service" />;
}
