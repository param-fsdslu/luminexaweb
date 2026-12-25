import ServicesOverview from "@/components/services/ServicesOverview";
import { pageMetadata } from "@/lib/seo";

/* A server component so the listing can export metadata; ServicesOverview is the client UI. */
export const metadata = pageMetadata({
  title: "Immersive Tech & Software Services in Bangalore | Luminexa",
  description:
    "Luminexa's services across India: 360° virtual tours, interactive real estate mapping, 3D immersive, WebAR, AI, CRM/ERP, and web and app development.",
  path: "/services",
});

/* The full listing. The homepage renders the same component with variant="preview". */
const ServicesPage = () => <ServicesOverview variant="full" />;

export default ServicesPage;
