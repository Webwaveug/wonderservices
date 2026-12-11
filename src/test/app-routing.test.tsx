import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { divisions, services } from "@/lib/site-data";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const router = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(router().matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the booking page", () => {
    expect(router().matchRoutes("/booking").at(-1)?.routeId).toBe("/booking");
  });

  it.each(divisions.map((division) => division.slug))("matches the %s division page", (slug) => {
    expect(router().matchRoutes(`/divisions/${slug}`).at(-1)?.routeId).toBe("/divisions_/$slug");
  });

  it.each(services.map((service) => service.slug))("matches the %s service page", (slug) => {
    expect(router().matchRoutes(`/services/${slug}`).at(-1)?.routeId).toBe("/services_/$slug");
  });
});
