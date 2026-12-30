/**
 * The projects on /portfolio.
 *
 * To add one, copy an entry. `image` is a path under /public: until that file is
 * there, the card shows `fallback` if it has one, or else a drawn cover
 * (src/components/portfolio/Cover.js); once it is, the next build picks it up.
 * `liveUrl` opens what was built; `website` is the developer's own site for the
 * project, which is also where its picture comes from; `more` leads to a page of this site about it
 * or about what was built. The page shows no categories, as asked.
 */

export const portfolioData = [
  {
    id: 1,
    title: "Jewel of Coorg",
    client: "Aarde Projects",
    location: "Coorg, Karnataka",
    size: "16 acres, 108 villas",
    industry: "Real Estate",
    category: "Immersive Property Experience",
    description:
      "An immersive property exploration platform combining interactive plot mapping, panoramic virtual tours and centralized inventory management.",
    services: [
      "Interactive Mapping",
      "360° Virtual Tours",
      "Aerial Visualization",
      "Admin Dashboard",
      "Location Intelligence"
    ],
    image: "/images/portfolio/jewel-of-coorg.webp",
    fallback: "/immersive-3d-aerial.webp",
    more: { href: "/blogs/immersive-3d-real-estate-web-app", label: "Read the story", short: "Read the story" },
    liveUrl: "https://explore.thejewelofcoorg.com",
    featured: true
  },
  {
    id: 2,
    title: "The Sunday Reserve",
    client: "Aarde Projects",
    location: "Dharwad, Karnataka",
    industry: "Managed Farmland",
    category: "Immersive Experiences",
    description:
      "An interactive farmland exploration experience connecting digital masterplans, ground-level virtual tours and surrounding location visuals.",
    services: [
      "Interactive Plot Mapping",
      "360° Virtual Tours",
      "Drone Videography",
      "Inventory Management"
    ],
    image: "/images/portfolio/sunday-reserve.webp",
    more: { href: "/solutions/360-virtual-tour-bangalore", label: "See how our 360° tours work", short: "Our 360° tours" },
    liveUrl: null,
    website: "https://thesundayreserve.in",
    featured: true
  },
  {
    id: 3,
    title: "Akshara Ananda",
    client: "Akshara Projects",
    location: "Near Hyderabad",
    size: "150 acres, 105 farm estates",
    industry: "Real Estate",
    category: "Interactive Mapping",
    description:
      "A customized digital property exploration platform designed to enhance project presentation and simplify property discovery.",
    services: [
      "Interactive Mapping",
      "Custom Web Application",
      "Website Integration"
    ],
    image: "/images/portfolio/akshara-ananda.webp",
    more: { href: "/solutions/interactive-plot-mapping", label: "See how plot mapping works", short: "Our plot mapping" },
    liveUrl: "https://interactive.aksharaananda.com",
    featured: true
  },
  {
    id: 4,
    title: "The Aurora Hills",
    client: "House of Auroras",
    location: "Dharwad, Karnataka",
    industry: "Real Estate",
    category: "Aerial Visualization",
    description:
      "An immersive aerial property experience connecting panoramic drone visuals, interactive layouts and surrounding road connectivity.",
    services: [
      "Aerial 360° Virtual Tours",
      "Interactive Mapping",
      "Location Intelligence"
    ],
    image: "/images/portfolio/aurora-hills.webp",
    more: { href: "/solutions/360-virtual-tour-bangalore", label: "See how our 360° tours work", short: "Our 360° tours" },
    liveUrl: null,
    website: "https://www.theaurorahills.com",
    featured: true
  },
  {
    id: 5,
    title: "Shades of Spring",
    client: "Ashraya Holdings",
    location: "Bengaluru, Karnataka",
    industry: "Real Estate",
    category: "Interactive Mapping",
    description:
      "A digital masterplan experience providing interactive plot exploration and centralized property information management.",
    services: [
      "Interactive Plot Mapping",
      "Masterplan Design",
      "Admin Dashboard",
      "Digital Brochure"
    ],
    image: "/images/portfolio/shades-of-spring.webp",
    more: { href: "/solutions/interactive-plot-mapping", label: "See how plot mapping works", short: "Our plot mapping" },
    // "https://shadesofspringmap.ashrayaholdings.com" did not open on 2026-12-30 (no such address)
    liveUrl: null,
    featured: false
  },
  {
    id: 6,
    title: "Silver Kites Luxus",
    client: "Essenn Infra",
    industry: "Real Estate",
    category: "Interactive Mapping",
    description:
      "An interactive property presentation platform designed to simplify plot discovery and digital project exploration.",
    services: [
      "Interactive Plot Mapping",
      "Digital Masterplan",
      "Property Inventory"
    ],
    image: "/images/portfolio/silver-kites-luxus.webp",
    more: { href: "/solutions/interactive-plot-mapping", label: "See how plot mapping works", short: "Our plot mapping" },
    liveUrl: null,
    website: "https://silverkites.in",
    featured: false
  },
  {
    id: 7,
    title: "Silver Kites Elite",
    client: "Essenn Infra",
    industry: "Real Estate",
    category: "Interactive Mapping",
    description:
      "A digital property inventory and exploration system enabling interactive access to individual plot information.",
    services: [
      "Interactive Mapping",
      "Inventory Management",
      "Custom Web Application"
    ],
    image: "/images/portfolio/silver-kites-elite.webp",
    more: { href: "/solutions/interactive-plot-mapping", label: "See how plot mapping works", short: "Our plot mapping" },
    liveUrl: null,
    website: "https://silverkites.in",
    featured: false
  },
  {
    id: 8,
    title: "Triplovia",
    industry: "Tourism & Hospitality",
    category: "Web Development",
    description:
      "A tourism-focused digital platform combining modern website design with immersive virtual exploration experiences.",
    services: [
      "Website Development",
      "UI/UX Design",
      "360° Virtual Tour Integration"
    ],
    image: "/images/portfolio/triplovia.webp",
    more: { href: "/services/website-app-development", label: "See how we build websites", short: "Our web work" },
    liveUrl: "https://triplovia.com/en",
    featured: false
  }
];

export const portfolioCategories = [
  "All Works",
  "Interactive Mapping",
  "Immersive Property Experience",
  "Immersive Experiences",
  "Aerial Visualization",
  "Web Development"
];

export const portfolioContent = {
  heading: "Selected Works.",
  description:
    "A selection of digital experiences where innovation, design and engineering come together.",
  viewAllText: "Explore All Works",
  projectButtonText: "View Project",
  liveDemoText: "Live Experience"
};

export const featuredProjects = portfolioData.filter(
  (project) => project.featured
);
