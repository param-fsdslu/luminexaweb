/**
 * The general FAQ shown on the homepage and /faq (src/components/FAQSection.js).
 *
 * Plain data, outside the "use client" component, so the /faq server page can
 * read it for its FAQPage JSON-LD.
 */
export const FAQS = [
  {
    question: "How long does it take to build the complete solution?",
    answer:
      "Basic services or solutions typically take around 3 to 4 working days. For complex solutions, expect anywhere from 15 days to a month depending on scope, integrations and how many people need to sign off.",
  },
  {
    question: "Is everything subscription-based, or one-time?",
    answer:
      "Both, depending on the service. Custom builds are usually a one-time project fee with an optional support retainer. Hosted or continuously-running products work better as a subscription. We will tell you which applies before you commit.",
  },
  {
    question: "How secure is my data?",
    answer:
      "Data is encrypted in transit and at rest, held in access-controlled infrastructure, and reachable only by the people who need it. Enquiry details you submit are covered by our Privacy Policy, and you can ask us to delete them at any time.",
  },
  {
    question: "Do prices vary?",
    answer:
      "Pricing depends on scope, integrations and support level, and can shift with market and infrastructure costs. You get a fixed number in writing before work starts — we do not change it mid-project without agreeing it with you first.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "Email support on every engagement, priority response on retainer, and agreed response times for enterprise clients. Support scope is written into the proposal so there are no surprises after launch.",
  },
  {
    question: "Do you offer packages for multiple services?",
    answer:
      "Yes. Bundled pricing is usually cheaper than commissioning each piece separately, particularly where the work shares a data model — mapping plus CRM, for example. Tell us the full picture and we will quote it as one.",
  },
];
