import type { Faq } from "@/lib/faqs";
import { absoluteUrl, breadcrumbNode, ids, webPageNode, type PageRecord } from "@/lib/seo";

/** The structured data of a service's own page: the page, its trail, the one Service it is about and its questions. */
export function serviceGraph(trail: PageRecord[], serviceType: string, description: string, faqs: Faq[]) {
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
    {
      "@type": "FAQPage",
      "@id": `${absoluteUrl(page.path)}#faq`,
      isPartOf: { "@id": `${absoluteUrl(page.path)}#webpage` },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}
