import nexar from './nexar';
import mapping from './mapping';
import webdevelopment from './webdevelopment';
import immersive3d, { SEO as immersive3dSeo } from './immersive3d';
import nexai from'./nexai';
import crmerpdevelopment from'./crmerpdevelopment';
import customweb from './customweb.js';
import { indiaSeo } from './seoIndia';
import { SERVICE_NAMES } from './serviceNames';
import { faqs as virtualTourFaqs } from './virtualTourFaqs';


const services = [
  {
    slug: "mapping",
    title: SERVICE_NAMES.mapping,
    seo: indiaSeo({
      title: "Interactive Real Estate Mapping Solutions | Luminexa",
      description:
        "Interactive plot mapping, drone surveys and GIS visualization for real estate developers, land owners and construction teams in Bangalore and across India.",
      serviceName: "Plot Mapping & Drone Mapping Services",
      serviceTypes: ["Plot mapping", "Drone mapping", "GIS mapping"],
      core: [
        "plot mapping",
        "interactive plot mapping",
        "plot layout mapping",
        "clickable master plan",
        "real estate plot mapping software",
        "image mapping for real estate",
        "drone mapping services",
        "drone survey services",
        "land survey drone",
        "GIS mapping services",
        "GIS mapping company",
      ],
      primary: "plot mapping",
      secondary: "drone mapping services",
      bangalore: ["drone survey Bangalore", "GIS mapping Bangalore"],
    }),
    description: "Accurate mapping solutions including land mapping, drone surveys & GIS visualizations.",
    image: "/map.png",
    overview: `
      <p>We provide advanced drone-based mapping, GIS mapping, and topographical analysis.
      Our mapping solutions serve real estate, construction, survey companies, and land developers.</p>
      <p>We deliver high-accuracy maps with 2D, 3D, and elevation-based results.</p>
    `,
    features: [
      { title: "Drone-Based Mapping", description: "High-accuracy aerial mapping using drones." },
      { title: "Topo & Contour Mapping", description: "Elevation and terrain mapping for construction & planning." },
      { title: "GIS Visualization", description: "Interactive maps for layouts, utilities, and land analysis." },
      { title: "Orthomosaic Generation", description: "High-resolution stitched maps from drone imagery." }
    ],
    applications: [
      "Real estate layouts",
      "Construction site planning",
      "Agriculture & land inspection",
      "Surveying & GIS projects"
    ],
    label: "2D/3D Mapping | Drone Mapping",
    icon: "Map",
    color: "#111111",
    subServices: mapping
  },
  // ---------------------- nexAR ----------------------
  {
    slug: "augmented-reality",
    title: SERVICE_NAMES["augmented-reality"],
    seo: indiaSeo({
      title: "AR & WebAR Development Company India | Luminexa",
      description:
        "Browser-based augmented reality for brands, real estate, events and education in Bangalore and across India. WebAR that works on any phone, no app needed.",
      serviceName: "WebAR & Augmented Reality Solutions",
      serviceTypes: ["WebAR", "Augmented reality", "AR marketing"],
      core: [
        "WebAR",
        "web AR solutions",
        "browser-based AR",
        "augmented reality company",
        "augmented reality solutions",
        "AR without app",
        "AR marketing campaigns",
        "AR for real estate",
        "AR for events",
        "AR for education",
        "AR product visualization",
        "nexAR",
      ],
      primary: "augmented reality company",
      secondary: "WebAR",
      bangalore: ["AR development company Bangalore"],
    }),
    description: "Immersive augmented reality solutions for brands, education, events, and marketing.",
    image: "/nexar.jpg",
    overview: `
      <p>nexAR transforms the physical world into interactive digital experiences. 
      Our AR solutions help brands engage audiences with immersive product demos, 
      educational content, gamified interactions, and location-based activations.</p>
      <p>Perfect for marketing, exhibitions, retail, and educational content delivery.</p>
    `,
    features: [
      { title: "Interactive AR Content", description: "Trigger AR using images, QR codes, objects, or GPS." },
      { title: "WebAR Support", description: "No app needed — AR works directly in smartphone browsers." },
      { title: "AR Analytics", description: "Track views, interactions, regions, and user activity." },
      { title: "3D & Video Overlay", description: "Display 3D models, videos, buttons, and animations in AR." },
      { title: "Cross-Device Support", description: "Compatible with Android, iOS, desktops, and tablets." }
    ],
    applications: [
      "Marketing posters & campaigns",
      "Retail product visualization",
      "Education AR books & learning models",
      "Event activations & exhibitions"
    ],
    label: "nexAR | webXR | Image tracking | Tap to place | InstantApp",
    icon: "/camera.svg",
    color: "#111111",
    subServices: nexar
  },
  {
    slug: "360-virtual-tour",
    title: SERVICE_NAMES["360-virtual-tour"],
    seo: indiaSeo({
      title: "360° Virtual Tour Company in Bangalore, India | Luminexa",
      description:
        "360° virtual tours with hotspots, navigation and branding for real estate, hotels and resorts in Bangalore and across India. Explore remotely on any device.",
      serviceName: "360° Virtual Tour Services",
      serviceTypes: ["360 virtual tour", "Real estate virtual tour", "Hospitality virtual tour"],
      core: [
        "360 virtual tour",
        "360 degree virtual tour",
        "virtual tour services",
        "virtual tour company",
        "360 virtual tour for real estate",
        "real estate virtual tour",
        "360 property tour",
        "hotel virtual tour",
        "resort virtual tour",
        "interactive virtual tour with hotspots",
      ],
      primary: "360 virtual tour",
      secondary: "virtual tour company",
      bangalore: ["360 virtual tour services Bangalore"],
    }),
    description: "Immersive 360° virtual experiences for real estate, hotels, resorts, and showrooms.",
    image: "/three.png",
    overview: `
      <p>We build interactive 360° virtual tours that let users explore spaces as if they're physically present.
      Perfect for properties, hotels, educational campuses, and product showcases.</p>
    `,
    features: [
      { title: "High-Quality 360 Capture", description: "Crystal-clear 360° photography & video tours." },
      { title: "Hotspots & Navigation", description: "Interactive points to navigate between rooms/areas." },
      { title: "Embedded Multimedia", description: "Add images, descriptions, videos, and menus inside the tour." },
      { title: "Web & VR Support", description: "Tours work on mobile, web, and VR headsets." }
    ],
    applications: [
      "Real estate property tours",
      "Hotel and resort walkthroughs",
      "Showroom & factory tours",
      "Educational campus tours"
    ],
    label: "360 VT | VR | Interactive 360 VT",
    // Rendered on the page and emitted as FAQPage schema by the route.
    faqs: virtualTourFaqs,
    icon: "Camera",
    color: "#111111",
    // No sub-pages: the 360 tour is one bespoke page. The old sub-pages
    // (360-tour, drone-tour, 3d-rendered-tour) redirect to it from
    // next.config.mjs; their content is still in src/data/virtualtour.js.
    subServices: []
  },

  // ---------------------- Artificial Intelligence ----------------------
  {
    slug: "artificial-intelligence",
    title: SERVICE_NAMES["artificial-intelligence"],
    seo: indiaSeo({
      title: "AI & Intelligent Business Solutions | Luminexa",
      description:
        "Custom AI agents, chatbots and n8n automation that take repetitive work off your sales and support teams. Built in Bangalore for businesses across India.",
      serviceName: "AI Agents, Chatbots & Automation",
      serviceTypes: ["AI agent development", "AI chatbot development", "Workflow automation"],
      core: [
        "AI agents",
        "AI agent development",
        "AI chatbot development",
        "AI chatbot for business",
        "WhatsApp chatbot",
        "AI automation services",
        "AI integration services",
        "business process automation",
        "n8n automation",
        "n8n workflow automation",
      ],
      primary: "AI development company",
      secondary: "AI chatbot development",
      bangalore: ["AI automation Bangalore"],
    }),
    description: "AI agents, automation, data analytics and business intelligence solutions.",
    image: "/ai.png",
    overview: `
      <p>We develop AI-powered systems to automate workflows, enhance customer experience, 
      and improve decision-making. Our solutions integrate ML, NLP, automation tools, and custom AI agents.</p>
    `,
    features: [
      { title: "AI Agents", description: "Custom automated agents for operations, support & workflows." },
      { title: "Predictive Analytics", description: "Accurate forecasting from business data." },
      { title: "AI Chatbots", description: "Intelligent chat & voice bots for support and sales." },
      { title: "Workflow Automation", description: "Integrations across apps using automation platforms." }
    ],
    applications: [
      "Customer support chatbots",
      "Sales & marketing automation",
      "Predictive business analytics",
      "Custom AI agent workflows"
    ],
    label: "Agents | Predictive Analytics | Workflow Automation",
    icon: "Cpu",
    color: "#111111",
    subServices: nexai
  },

  // ---------------------- CRM | ERP ----------------------
  {
    slug: "crm-erp",
    title: SERVICE_NAMES["crm-erp"],
    seo: indiaSeo({
      title: "Custom CRM & ERP Development in Bangalore & India | Luminexa",
      description:
        "Custom CRM and ERP web apps built around your workflow, with role-based access, call and AI integration, for businesses in Bangalore and across India.",
      serviceName: "Custom CRM & ERP Development",
      serviceTypes: ["CRM development", "ERP development", "Business software integration"],
      core: [
        "custom CRM development",
        "custom ERP development",
        "CRM software development",
        "ERP software development",
        "custom CRM web app",
        "custom ERP web app",
        "role-based CRM",
        "CRM with call integration",
        "CRM with AI integration",
        "real estate CRM",
        "manufacturing ERP",
        "education ERP",
        "healthcare ERP",
      ],
      primary: "CRM development company",
      secondary: "ERP software development",
      bangalore: ["custom CRM Bangalore", "ERP software company in Bangalore"],
    }),
    description: "Custom CRM, ERP, dashboards, workflow systems, and enterprise applications.",
    image: "/crm.jpg",
    overview: `
      <p>We build CRM and ERP systems tailored to your business workflow. 
      Our solutions include dashboards, lead management, task automation, inventory systems, 
      and data visualization platforms.</p>
    `,
    features: [
      { title: "End-to-End CRM Systems", description: "Lead management, sales tracking & communication tools." },
      { title: "ERP Solutions", description: "Stock, billing, HR, finance & operations in one platform." },
      { title: "Data Dashboards", description: "Custom visual reports and KPI analytics." },
      { title: "Custom API Integrations", description: "Connect external apps & tools for seamless operations." }
    ],
    applications: [
      "Real estate CRM",
      "Business dashboards",
      "Inventory & billing systems",
      "Custom enterprise portals"
    ],
    label: "CRM | ERP | Custom Managment Software",
    icon: "Globe",
    color: "#111111",
    subServices: crmerpdevelopment
  },

  // ---------------------- 3D Immersive ----------------------
  // Formerly "3D Visualization"; the slug is unchanged so existing links keep working.
  // Page copy, SEO keywords and served cities live in ./immersive3d.js. The old
  // digital-twin and 3d-walkthroughs sub-pages redirect here (next.config.mjs).
  {
    slug: "3d-visualization",
    title: SERVICE_NAMES["3d-visualization"],
    seo: immersive3dSeo,
    description: "3D immersive experiences and digital twins that bring properties, interiors, and amenities to life.",
    image: "/assets/immersive/3d-immersive.webp",
    overview: `
      <p>Help buyers explore your development with interactive 3D immersive experiences.
      Showcase homes, commercial spaces, landscaping, and amenities for project launches and property sales.</p>
    `,
    features: [
      { title: "3D Immersive", description: "Interactive project exploration with building, floor, and unit information." },
      { title: "Inventory & bookings", description: "Live unit availability, site visit slots, and booking payments in one experience." }
    ],
    applications: [
      "Residential project launches",
      "Master plan and unit exploration",
      "Commercial property presentations",
      "Interior, exterior, and amenity showcases"
    ],
    label: "3D Immersive",
    icon: "Cube",
    color: "#111111",
    /* Rendered on the page and emitted as FAQPage JSON-LD by the route. */
    faqs: immersive3d.faqs.items,
  },

  // ---------------------- Website & App Development ----------------------
  {
    slug: "website-app-development",
    title: SERVICE_NAMES["website-app-development"],
    seo: indiaSeo({
      title: "Website & Mobile App Development Company in Bangalore | Luminexa",
      description:
        "Fast, modern websites, Android and iOS apps and e-commerce stores, designed and built in-house in Bangalore for businesses across India, from launch to scale.",
      serviceName: "Website & Mobile App Development",
      serviceTypes: ["Website development", "Mobile app development", "E-commerce development"],
      core: [
        "website development company",
        "web development company",
        "website design and development",
        "mobile app development company",
        "Android app development",
        "iOS app development",
        "e-commerce website development",
        "Next.js development",
        "full-stack development",
      ],
      primary: "website development company",
      secondary: "app development company",
      bangalore: ["web design company Bangalore"],
    }),
    description: "Custom websites, mobile apps, e-commerce stores, full-stack platforms, and web applications tailored to your business workflows.",
    image: "/web.jpg",
    overview: `
      <p>We design and develop modern, high-performance websites and apps with a focus on UI/UX,
      speed, security, and scalability. From landing pages to full enterprise systems.</p>
    `,
    features: [
      { title: "Custom Websites", description: "Company sites, landing pages, portfolios & more." },
      { title: "Mobile App Development", description: "Android, iOS, and cross-platform apps." },
      { title: "E-commerce Solutions", description: "Custom storefronts, payments, carts & dashboards." },
      { title: "Full-Stack Development", description: "APIs, databases, dashboards & integrations." }
    ],
    applications: [
      "Corporate websites",
      "Mobile apps",
      "E-commerce platforms",
      "Admin dashboards"
    ],
    label: "Websites | Mobile Apps | Custom Web Applications",
    icon: "Layout",
    color: "#111111",
    subServices: webdevelopment
  },

  // ---------------------- Custom Web Application ----------------------
  {
    slug: "custom-web-application",
    title: "Custom Web Application",
    /* listed under this service, not on a line of its own */
    partOf: "website-app-development",
    seo: indiaSeo({
      title: "Custom Web App Development Company in Bangalore | Luminexa",
      description:
        "Custom web apps built around how your business works: dashboards, client portals, industry software and internal tools, in Bangalore and across India.",
      serviceName: "Custom Web Application Development",
      serviceTypes: ["Custom web application development", "Client portal development", "Internal tools development"],
      core: [
        "custom web application development",
        "custom web app development",
        "web application development company",
        "custom software development",
        "client portal development",
        "custom dashboard development",
        "internal tools development",
        "business automation software",
        "industry-specific software",
        "SaaS development",
      ],
      primary: "custom web application development",
      secondary: "custom software development",
    }),
    description: "Tailor-made web applications to match unique business workflows.",
    image: "/cus.jpg",
    overview: `
      <p>We develop fully customized web applications built around your business processes,
      including advanced dashboards, multi-user systems, automation tools, 
      and industry-specific platforms.</p>
    `,
    features: [
      { title: "Custom Dashboards", description: "Role-based dashboards with analytics & reports." },
      { title: "Industry-Specific Solutions", description: "Apps tailored for real estate, retail, education & more." },
      { title: "Automation Tools", description: "Automate manual workflows & integrations." },
      { title: "High Scalability", description: "Built for performance and future growth." }
    ],
    applications: [
      "Custom portals",
      "Industry-specific software",
      "Admin panels",
      "Automation systems"
    ],
    label: "Custom Web Application",
    icon: "Wrench",
    color: "#111111",
    subServices: customweb
  }
];

export default services;
