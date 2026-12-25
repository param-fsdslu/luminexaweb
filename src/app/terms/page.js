/* Server shell: exports this route's metadata; TermsAndConditions is the client UI. */

import { pageMetadata } from "@/lib/seo";
import TermsAndConditions from "./TermsAndConditions";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Luminexa Technologies",
  description:
    "The terms for using luminexa.in and Luminexa Technologies' services: scope, client responsibilities, fees and payment, intellectual property and liability.",
  path: "/terms",
});

export default function Page() {
  return <TermsAndConditions />;
}
