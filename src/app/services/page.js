import ServicesOverview from "@/components/services/ServicesOverview";
import { localKeywords } from "@/data/seoIndia";

/* A server component so the listing can export metadata; ServicesOverview is the client UI. */
export const metadata = {
  title: "Services in Bangalore: AI, 3D, Mapping, CRM & Apps | Luminexa",
  description:
    "Luminexa's services in Bangalore and across India: 3D immersive, 360° tours, WebAR, plot mapping, CRM and ERP, AI agents, and web and app development.",
  keywords: localKeywords(
    [
      "software development company",
      "IT services company",
      "3D immersive experiences",
      "360 virtual tour services",
      "WebAR solutions",
      "plot mapping services",
      "drone mapping services",
      "custom CRM and ERP development",
      "AI agents and chatbots",
      "website and app development",
      "custom web application development",
    ],
    "software development company"
  ),
  alternates: { canonical: "https://luminexa.in/services" },
};

/* The full listing. The homepage renders the same component with variant="preview". */
const ServicesPage = () => <ServicesOverview variant="full" />;

export default ServicesPage;
