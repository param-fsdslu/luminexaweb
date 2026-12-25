/* Server shell: exports this route's metadata; ForgotPasswordPage is the client UI. */
/* noindex: an account utility page, not content. */

import { pageMetadata } from "@/lib/seo";
import ForgotPasswordPage from "./ForgotPasswordPage";

export const metadata = pageMetadata({
  title: "Reset your password | Luminexa",
  description: "Reset the password for your Luminexa account.",
  path: "/forgot-password",
  noindex: true,
});

export default function Page() {
  return <ForgotPasswordPage />;
}
