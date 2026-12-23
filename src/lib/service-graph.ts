import { absoluteUrl, breadcrumbNode, ids, webPageNode, type PageRecord } from "@/lib/seo";

/** The structured data of a service's own page: the page, its trail and the one Service it is about. */
export function serviceGraph(trail: PageRecord[], serviceType: string, description: string) {
  const page = trail[trail.length - 1];
  const serviceId = `${absoluteUrl(page.path)}#service`;
  return [
    webPageNode(page, { breadcrumb: breadcrumbNode(trail), mainEntity: { "@id": serviceId } }),
    {
      "@type": "Service",
      "@id": serviceId,
      name: page.crumb,
      serviceType,
      description,
      provider: { "@id": ids.organization },
      url: absoluteUrl(page.path),
    },
  ];
}
