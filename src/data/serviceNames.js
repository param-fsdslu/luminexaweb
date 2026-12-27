/**
 * What the services are called, by slug and in the order they are listed: on the
 * site's menus, in the footer, on /services and in the enquiry form. It is apart
 * from serviceData.js so that the menus do not load every service's content.
 *
 * "Software & Application Development" also stands for /services/custom-web-application,
 * which has its own page but no line of its own (`partOf` in serviceData.js).
 */
export const SERVICE_NAMES = {
  mapping: "Mapping | GIS",
  "augmented-reality": "Augmented Reality | MR | XR",
  "360-virtual-tour": "Virtual Reality | Immersive 360",
  "artificial-intelligence": "AI Automation",
  "website-app-development": "Software & Application Development",
  "crm-erp": "Enterprise Business Solutions",
  "3d-visualization": "Interactive Digital Experiences | 3D Immersive",
};

export const SERVICE_LINKS = Object.entries(SERVICE_NAMES).map(([slug, label]) => ({
  href: `/services/${slug}`,
  label,
}));
