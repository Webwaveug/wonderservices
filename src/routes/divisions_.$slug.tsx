import { createFileRoute, notFound } from "@tanstack/react-router";
import { OfferingPage } from "@/components/site/OfferingPage";
import { divisions } from "@/lib/site-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/divisions_/$slug")({
  loader: ({ params }) => {
    const offering = divisions.find((division) => division.slug === params.slug);
    if (!offering) throw notFound();
    return offering;
  },
  head: ({ loaderData }) => seo(loaderData?.name ?? "Division", loaderData?.text ?? "Explore the divisions of Wonder Services Limited."),
  component: DivisionDetail,
});

function DivisionDetail() {
  const offering = Route.useLoaderData();
  return <OfferingPage offering={offering} kind="division" />;
}
