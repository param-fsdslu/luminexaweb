/* Server shell: exports this route's metadata; ContactPage is the client UI. */

import { pageMetadata } from "@/lib/seo";
import ContactPage from "./ContactPage";

export const metadata = pageMetadata({
  title: "Contact Luminexa Technologies Bangalore",
  description:
    "Talk to Luminexa Technologies in Bangalore about 360° virtual tours, interactive real estate mapping, 3D immersive solutions, AI or custom software.",
  path: "/contact-us",
});

export default function Page() {
  return <ContactPage />;
}
