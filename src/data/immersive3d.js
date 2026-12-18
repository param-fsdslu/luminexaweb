/**
 * 3D Immersive — the page at /services/3d-visualization.
 *
 * This one page replaces the old "3D Visualization" overview and its two
 * sub-pages. The "3D Immersive" (digital twin) sub-page was merged in here; the
 * "3D Walkthrough" sub-page was dropped. Both old URLs redirect to this page (see
 * next.config.mjs). The slug keeps its original "3d-visualization" so existing
 * links and rankings carry over; only the visible name changed to "3D Immersive".
 *
 * Plain data, no JSX and no "use client": the server route reads `SEO` and `faqs`
 * from here for metadata and JSON-LD, and ThreeDVisualizationPage renders the rest.
 */

import { indiaSeo } from "./seoIndia";

/* ── SEO ─────────────────────────────────────────────────────────────────── */

/* Cities, keyword patterns and areaServed are shared with every service: ./seoIndia.js */
export const SEO = indiaSeo({
  title: "3D Immersive Experiences in Bangalore & India | Luminexa",
  description:
    "Interactive 3D immersive experiences and digital twins for developers in Bangalore, Mumbai, Pune, Hyderabad, Chennai, Delhi NCR and across India.",
  serviceName: "3D Immersive Experiences",
  serviceTypes: ["3D immersive experience", "Real estate digital twin", "Interactive 3D master plan"],
  core: [
    "3D immersive",
    "3D immersive experience",
    "3D immersive real estate",
    "immersive 3D property experience",
    "interactive 3D real estate",
    "real estate digital twin",
    "digital twin for real estate",
    "interactive 3D master plan",
    "3D virtual property tour",
    "interactive 3D apartment tour",
    "3D villa project experience",
    "real estate 3D visualization",
    "3D architectural visualization",
    "3D interior customization",
    "3D unit inventory",
    "3D real estate sales platform",
    "Unreal Engine real estate",
  ],
  primary: "3D immersive",
  secondary: "3D immersive experience",
  bangalore: ["real estate digital twin Bangalore", "3D architectural visualization Bangalore"],
});

/* ── PAGE CONTENT ────────────────────────────────────────────────────────── */

const CONTENT = {
  headline: ["3D Immersive"],
  subcopy:
    "Bring your property vision to life. Let buyers explore apartments and villa communities in 3D, personalize interiors, check availability, and navigate the development before they visit the site.",
  tags: [
    "3D Immersive Experiences",
    "3D Digital Twins",
    "Interactive Master Plans",
    "Interior Customization",
    "Project Routing",
    "Real-time Unit Inventory",
  ],
  stats: [
    { value: "3D", label: "Explore the complete development" },
    { value: "Live", label: "Unit availability from your inventory" },
    { value: "Online", label: "Present your project to remote buyers" },
  ],

  overview: {
    note: "Your project, clearly presented.",
    title: "Help buyers picture their future property.",
    html: `
      <p>Give buyers a clear sense of your development, from the arrival experience and landscaped surroundings to the layout and character of each home. Our 3D Immersive service brings architectural plans to life for residential communities, villas, apartments, and commercial properties.</p>
      <p>Interactive 3D immersive experiences — real estate digital twins — let visitors explore the master plan, move through towers and floors, check unit availability, book site visits, and start a booking in one connected experience. From realistic visualization to real-time inventory and sales automation, it bridges the gap between presenting a property and selling it.</p>
      <p>Each experience is built from your project drawings, design references, and approved specifications, and runs in the browser for launches, sales presentations, and online property discovery. Based in Bengaluru, we work with real estate developers across India.</p>
    `,
  },

  /* Informational cards only: no sub-pages to link to any more. */
  modules: {
    columns: 2,
    label: "Capabilities",
    itemLabel: "Project type",
    note: "Apartments and villas, in context.",
    title: "Built for high-rise and villa projects.",
    items: [
      {
        title: "High-rise apartment projects in 3D",
        description:
          "Tower selection, floor navigation, unit inventory, and apartment exploration. Help buyers move from the skyline to an available apartment and understand how their home connects to the wider community.",
        image: "/highrise-apartment-3d.webp",
        points: [
          "Select towers and navigate floor-wise views",
          "Check unit area, facing, configuration, and availability",
          "Integrate 2D floor plans with the 3D view",
        ],
      },
      {
        title: "Villa projects in 3D",
        description:
          "Interactive villa selection, floor plans, interiors, and availability. Present every villa within the community master plan, along with its roads, entrances, green spaces, and shared amenities.",
        image: "/immersive-3d-aerial.webp",
        points: [
          "Select villas from an interactive master plan",
          "Explore villa floor plans, exteriors, and interiors",
          "See road connectivity, entrances, and amenities",
        ],
      },
    ],
  },

  platform: {
    label: "Platform",
    note: "From first look to booking.",
    title: "One immersive platform. The complete buying journey.",
    description:
      "Give customers more than a virtual tour. Buyers explore the development, discover available properties, review specifications, schedule visits, and start a booking, all within one connected digital experience.",
    items: [
      {
        title: "Interactive 3D exploration",
        description:
          "360° project exploration with building, tower, floor, villa, and unit selection, an interactive master plan, hotspots, and exterior, interior, and amenity views.",
      },
      {
        title: "Inventory & property management",
        description:
          "Tower-wise, floor-wise, and unit-wise inventory with Available, Reserved, Booked, and Sold statuses, search and filters, and dynamic pricing updates.",
      },
      {
        title: "Lead generation, visits & payments",
        description:
          "Enquiry and lead capture, site visit slot booking, booking requests for preferred units, and payment gateway integration for booking advances.",
      },
      {
        title: "Backend administration & integrations",
        description:
          "A secure admin dashboard for units, pricing, visits, leads, and payments, with reporting and CRM integration. Modules are scoped to each project.",
      },
    ],
  },

  customization: {
    label: "Interiors",
    note: "Approved options, shown in the room.",
    title: "Present your interior options interactively.",
    description:
      "Equip your sales team to demonstrate approved finishes, material palettes, and interior packages within the 3D property. Let buyers compare available combinations while your team explains the options offered for the project.",
    image: "/interior-customization-bedroom.jpeg",
    imageAlt: "Bedroom interior with wood finishes, a furnished bed, and balcony views",
    options: [
      { title: "Wall colors & finishes", description: "Explore curated paint palettes and feature-wall finishes." },
      { title: "Flooring & materials", description: "Compare selected tile, wood, and surface combinations." },
      { title: "Furniture & layouts", description: "Preview agreed furniture styles and arrangements in the room." },
      { title: "Kitchen & cabinetry", description: "Explore cabinet finishes and countertop options from the project palette." },
    ],
    footnote:
      "Available choices are configured around your approved specifications and interior packages. Visual previews help buyers compare options; final inclusions are confirmed by your sales team.",
  },

  routing: {
    label: "Routing",
    note: "Connect the project to its surroundings.",
    title: "Show your project. Connect its surroundings.",
    description:
      "Give buyers a complete location view with project boundaries, surrounding areas, and nearby landmarks. Our interactive routing system lets them select a destination in a single click to display the road route, distance in kilometres, and estimated travel duration.",
    image: "/assets/immersive/project-surroundings-pin.jpg",
    imageWidth: 1500,
    imageHeight: 1026,
    imageAlt: "Black-and-white aerial view of a dense city with a location pin marking the project among its surrounding roads and buildings",
    steps: [
      {
        title: "Explore the project & boundaries",
        description: "Locate the complete development, understand its boundaries, and discover surrounding areas and nearby landmarks.",
      },
      {
        title: "Select a destination",
        description: "Choose a nearby landmark or destination in one click to request a road route from the project.",
      },
      {
        title: "See the route, kilometres & time",
        description: "View the road connection on the map with distance and estimated travel duration, updated when a new destination is selected.",
      },
    ],
    footnote: "Routes are fetched on destination selection. Travel times are estimates from the routing service.",
  },

  compatibility: {
    label: "Devices",
    note: "No app. No special hardware.",
    title: "One project. Every screen. Simple to explore.",
    description:
      "Present your complete project in 3D on laptops, tablets, and mobile phones. Give your sales team and buyers a seamless browser experience on everyday devices, without high-end hardware or complex setup.",
    devices: [
      { key: "laptop", title: "Laptop", description: "Lead detailed project presentations in the sales office or during remote meetings." },
      { key: "tablet", title: "Tablet", description: "Bring interactive project exploration into client meetings and on-site conversations." },
      { key: "mobile", title: "Mobile", description: "Share a project link so prospects can explore the development wherever they are." },
    ],
    highlights: ["No high-end configuration needed", "Open in a browser", "No app installation", "Simple, seamless exploration"],
  },

  benefits: {
    note: "Designed for property decisions.",
    title: "Make every presentation more meaningful.",
    items: [
      "Help buyers understand room layouts, scale, and the flow between spaces.",
      "Showcase the architecture, finishes, and amenities that define your project.",
      "Give remote buyers a convenient way to explore the development.",
      "Support sales conversations with clear visual context for each property.",
      "Keep property availability aligned with your connected inventory system.",
      "Move buyers from exploration to enquiry, site visit, and booking in one place.",
      "Give your sales team one tool for towers, villas, amenities, interiors, and routes.",
      "Create consistent visuals for launches, listings, and sales presentations.",
    ],
  },

  useCases: {
    note: "From first launch to site visits.",
    title: "Built around your real estate project.",
    items: [
      { title: "Residential launches", description: "Introduce apartments, villas, and gated communities before construction is complete." },
      { title: "Master plan exploration", description: "Show how buildings, roads, green spaces, and amenities fit together." },
      { title: "Interior presentations", description: "Present room layouts, material palettes, and furnishing concepts." },
      { title: "Unit discovery", description: "Help buyers explore towers, floors, and property options in context." },
      { title: "Plotted developments", description: "Present plots, roads, and open spaces with availability on the master plan." },
      { title: "Commercial properties", description: "Present offices, retail spaces, access points, and shared facilities." },
      { title: "Sales galleries & websites", description: "Bring an engaging property experience to sales meetings and online enquiries." },
      { title: "Project locality & routes", description: "Show nearby landmarks, road connections, and travel times from the project." },
      { title: "Remote & NRI buyers", description: "Let buyers in other cities or abroad explore the project before they plan a visit." },
    ],
  },

  locations: {
    label: "Locations",
    note: "Bengaluru-based, India-wide.",
    title: "3D immersive experiences for developers across India.",
    description:
      "We are based in Bengaluru and build 3D immersive experiences and real estate digital twins for developers in every major Indian market. Reviews and handover run online, so your project's location never slows the work down.",
  },

  process: {
    note: "From drawings to a property experience.",
    title: "Your vision, developed in three steps.",
    steps: [
      {
        step: "01",
        title: "Understand your project",
        description:
          "Review your plans, elevations, master plan, and design references. Agree on the spaces, buyer journey, and modules to include.",
      },
      {
        step: "02",
        title: "Build & refine the experience",
        description:
          "Develop the 3D environment, materials, landscaping, and lighting. Review key views together, then add navigation, inventory, and booking modules.",
      },
      {
        step: "03",
        title: "Prepare for launch",
        description:
          "Deliver the interactive experience for your website, sales gallery, and presentations, with guidance for your team.",
      },
    ],
    technologies: ["Unreal Engine", "Blender", "3ds Max", "V-Ray", "Three.js", "React Three Fiber", "IFC / BIM"],
    deliverables: [
      "3D project environment based on approved designs",
      "Interior, exterior, landscape, and amenity views",
      "Interactive 3D immersive experience with project navigation",
      "Floor and unit inventory with agreed CRM integration",
      "Site visit, enquiry, and booking modules as scoped",
      "Launch assets and handover guidance for your team",
    ],
  },

  faqs: {
    note: "Planning your property experience.",
    title: "Common questions.",
    items: [
      {
        question: "Can buyers book a site visit or a property from the 3D experience?",
        answer:
          "Yes. A site visit module lets buyers choose dates and available time slots, and unit selection, booking requests, and a secure payment gateway can be integrated to start online bookings.",
      },
      {
        question: "Can we manage inventory and connect our existing CRM?",
        answer:
          "Yes. Authorized users manage unit details, pricing, availability, and booking status from an admin dashboard. Your CRM or inventory system can be connected where its API allows; the fields, refresh frequency, and access requirements are agreed during scoping.",
      },
      {
        question: "How does the routing system work?",
        answer:
          "The map presents the project, its boundaries, and surrounding landmarks. Selecting a destination requests a road route from the project and displays the distance in kilometres and estimated travel duration. Selecting another destination updates the route and journey details.",
      },
      {
        question: "Can you visualize a project before construction starts?",
        answer:
          "Yes. We can build the experience from architectural drawings, 3D models, and design references. Proposed finishes, landscaping, and amenities are reviewed with your team so the presentation reflects the approved design intent.",
      },
      {
        question: "What do you need to get started?",
        answer:
          "Share your master plan, architectural drawings or 3D models, interior references, material options, and the routes you want visitors to explore. We use these to define the experience and the delivery plan.",
      },
      {
        question: "Where can we use the experience?",
        answer:
          "Interactive 3D immersive experiences run in the browser on laptops, tablets, and phones, and on sales gallery displays, with the target devices agreed at the start. They also support project websites, launch campaigns, and sales presentations.",
      },
      {
        question: "Do you work with developers outside Bengaluru?",
        answer:
          "Yes. We are based in Bengaluru and work with real estate developers across India, including Mumbai, Pune, Hyderabad, Chennai, Delhi NCR, Kolkata, Ahmedabad, and Kochi. Reviews and handover run online, so location is rarely a constraint.",
      },
      {
        question: "How long will the project take?",
        answer:
          "The schedule depends on the size of the development, available design files, level of detail, and integrations. After reviewing your brief, we provide a delivery plan with review stages and launch milestones. New modules can be added after launch.",
      },
    ],
  },

  cta: {
    title: "Bring your project to life in 3D Immersive.",
    description:
      "Share your project and sales goals. We will scope the immersive experience, inventory, site visit, and booking modules your development needs, and send a custom quotation.",
    primaryText: "Discuss your project",
    primaryLink: "/contact-us",
    secondaryText: "View portfolio",
    secondaryLink: "/portfolio",
  },
};

export default CONTENT;
