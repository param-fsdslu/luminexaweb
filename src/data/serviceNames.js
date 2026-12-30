/**
 * What the services are called, by slug and in the order they are listed: on the
 * site's menus, in the footer, on /services and in the enquiry form. It is apart
 * from serviceData.js so that the menus do not load every service's content.
 *
 * "Software & Application Engineering" also stands for /services/custom-web-application,
 * which has its own page but no line of its own (`partOf` in serviceData.js).
 */
import { servicePath } from "./servicePaths";

export const SERVICE_NAMES = {
  mapping: "Interactive Mapping & GIS",
  "augmented-reality": "Extended Reality Solutions",
  "360-virtual-tour": "Virtual Tours & VR Experiences",
  "artificial-intelligence": "Artificial Intelligence & Automation",
  "website-app-development": "Software & Application Engineering",
  "crm-erp": "Enterprise Solutions — CRM & ERP",
  "3d-visualization": "3D Immersive & Digital Twins",
};

export const SERVICE_LINKS = Object.entries(SERVICE_NAMES).map(([slug, label]) => ({
  href: servicePath(slug),
  label,
}));
