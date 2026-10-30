import ServicesOverview from "@/components/services/ServicesOverview";

/* A server component so the listing can export metadata; ServicesOverview is the client UI. */
export const metadata = {
  title: "Services: AI, 3D, Mapping, CRM & App Development | Luminexa",
  description:
    "Explore Luminexa's services: digital twins and 3D visualization, 360° tours, WebAR, plot mapping, CRM and ERP, AI agents, and web and app development.",
  alternates: { canonical: "https://luminexa.in/services" },
};

/* The full listing. The homepage renders the same component with variant="preview". */
const ServicesPage = () => <ServicesOverview variant="full" />;

export default ServicesPage;
