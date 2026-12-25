/* Server component: exports the page's metadata and FAQPage schema built from the
   same entries FAQSection renders. */

import FAQSection from "@/components/FAQSection";
import { FAQS } from "@/data/faqData";
import { pageMetadata, jsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ: Timelines, Pricing & Support | Luminexa",
  description:
    "Answers to common questions about Luminexa's project timelines, pricing, data security, support and multi-service packages.",
  path: "/faq",
});

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script {...jsonLd(FAQ_SCHEMA)} />
      <FAQSection headingAs="h1" />
    </>
  );
}
