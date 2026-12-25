/* Server shell: exports this route's metadata; PrivacyPolicy is the client UI. */

import { pageMetadata } from "@/lib/seo";
import PrivacyPolicy from "./PrivacyPolicy";

export const metadata = pageMetadata({
  title: "Privacy Policy | Luminexa Technologies",
  description:
    "How Luminexa Technologies collects, uses, retains and protects personal data submitted through luminexa.in, including enquiry forms, cookies and analytics.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicy />;
}
