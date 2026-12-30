/* What the site's menus list: the drop-down on large screens (DesktopMenu) and
   the sheet on phones and tablets (MobileMenu). */
import { Box, Camera, Cpu, Database, Layout, Map, ScanLine } from "lucide-react";
import { SERVICE_NAMES } from "@/data/serviceNames";
import { servicePath } from "@/data/servicePaths";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";

export const NAV_ITEMS = [
  { href: "/services", label: "Capabilities", desc: "AI, Mapping, WebAR, 3D & More" },
  { href: "/case-studies", label: "Success Stories", desc: "Real results & launches" },
  { href: "/blogs", label: "Insights", desc: "Guides, articles & updates" },
  { href: "/careers", label: "Careers", desc: "Join our team" },
  { href: "/portfolio", label: "Our Work", desc: "Coming soon" },
  { href: "/about-us", label: "About Nex", desc: "Who we are & why" },
];

const service = (slug, icon) => ({ href: servicePath(slug), label: SERVICE_NAMES[slug], icon });

export const SERVICE_GROUPS = [
  {
    heading: "Immersive & Mapping",
    items: [
      service("mapping", Map),
      service("augmented-reality", ScanLine),
      service("360-virtual-tour", Camera),
      service("3d-visualization", Box),
    ],
  },
  {
    heading: "Software & Data",
    items: [
      service("artificial-intelligence", Cpu),
      service("website-app-development", Layout),
      service("crm-erp", Database),
    ],
  },
];

export const FEATURES = [
  {
    href: "/services/mapping",
    image: "/map3d.jpg",
    title: SERVICE_NAMES.mapping,
    desc: "Drone surveys, GIS & 3D terrain visualization.",
  },
  {
    href: "/services/3d-visualization",
    image: "/assets/immersive/3d-immersive.webp",
    title: "3D Immersive",
    desc: "Interactive 3D projects, inventory & bookings.",
  },
];

export const CONTACT = {
  place: "Bengaluru, IN",
  phone: "tel:+918660449970",
  email: "mailto:info@luminexa.in",
};

/* the same profiles as in the site's footer */
export const SOCIALS = [
  { href: "https://www.linkedin.com/company/luminexa-technologies", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "https://www.facebook.com/arluminexa/", label: "Facebook", icon: FaFacebookF },
  { href: "https://x.com/_luminexa", label: "X", icon: FaXTwitter },
  { href: "https://www.instagram.com/_luminexa", label: "Instagram", icon: FaInstagram },
  { href: "https://www.youtube.com/@luminexaTechnologies", label: "YouTube", icon: FaYoutube },
];

export const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};
