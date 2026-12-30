/**
 * The pages under /solutions, each written for one search phrase (`keyword`).
 *
 * Two are service pages that moved here (`service`, `subService`): their content
 * stays with the service, see servicePaths.js. The other four have their content
 * here, in the shape EditorialServicePage renders, plus `related` links.
 *
 * Plain data, no JSX: the server route reads `seo` and the FAQs from here. State
 * only what we really offer: no invented clients, figures or results.
 */

import { CITIES } from "./seoIndia";

const apartment = {
  slug: "apartment-interactive-app",
  title: "Apartment Interactive App",
  keyword: "Apartment interactive application",
  description: "Buyers choose a tower, a floor and a flat, and see what is available.",
  image: "/highrise-apartment-3d.webp",
  seo: {
    title: "Apartment Interactive Application for Developers | Luminexa",
    description:
      "An apartment interactive application where buyers pick a tower, floor and flat, compare floor plans and check availability. Runs in the browser, no install.",
    serviceName: "Apartment Interactive Application Development",
    serviceTypes: ["Apartment interactive application", "Apartment unit selection software"],
    areaServed: CITIES,
  },
  content: {
    compact: true,
    headline: ["Apartment", "interactive application."],
    subcopy:
      "Let buyers find their own flat. They pick a tower, move through its floors and open the unit they like, with its plan, area, facing and availability.",
    tags: ["Tower selection", "Floor navigation", "Unit availability", "2D and 3D floor plans", "Site visit booking"],
    overview: {
      note: "What the app does.",
      title: "From the whole project to one front door.",
      html: `
        <p>An apartment project is hard to explain on paper. A brochure shows one floor plan at a time, and a price list says nothing about where a flat is. An interactive application puts the two together: the building on screen, and every unit in it ready to open.</p>
        <p>Your sales team uses it on a tablet or a large screen in the sales office. Buyers open the same project from a link at home. Both see the same availability, because both read it from the same inventory.</p>
      `,
    },
    modules: {
      label: "Features",
      itemLabel: "Feature",
      note: "The parts buyers use most.",
      title: "Everything a buyer asks, in one place.",
      items: [
        {
          title: "Tower and floor selection",
          description: "Choose a tower in the 3D view, then step through its floors.",
          image: "/highrise-apartment-3d.webp",
          points: ["Exterior, floor and unit views", "Amenities shown in context"],
        },
        {
          title: "Unit details",
          description: "Each flat opens with its plan, area, facing and configuration.",
          image: "/assets/proptech/show-flat-living.webp",
          points: ["2D plans beside the 3D view", "Filters by size, floor and status"],
        },
        {
          title: "Live inventory",
          description: "Available, reserved, booked and sold, updated from an admin dashboard.",
          image: "/assets/immersive/3d-immersive.webp",
          points: ["Tower, floor and unit level", "Connects to your CRM where its API allows"],
        },
      ],
    },
    benefits: {
      note: "For your sales team.",
      title: "What it changes in a sales meeting.",
      items: [
        "Buyers compare flats on screen instead of leafing through plans.",
        "Everyone works from the same availability.",
        "Remote and NRI buyers can explore before they travel.",
        "An enquiry arrives with the unit the buyer was looking at.",
      ],
    },
    process: {
      note: "Three steps.",
      title: "How we build it.",
      steps: [
        { step: "01", title: "Collect the drawings", description: "Tower plans, elevations, unit types and your current inventory sheet." },
        { step: "02", title: "Build and review", description: "We model the towers and link each unit to its details. You review the key views with us." },
        { step: "03", title: "Launch and hand over", description: "It goes on your website and sales office screens, and your team learns to update it." },
      ],
      technologies: ["Three.js", "React", "Unreal Engine", "Blender"],
      deliverables: ["Browser-based interactive application", "Admin dashboard for units and status", "Enquiry and site visit forms", "Handover session for your team"],
    },
    faqs: {
      note: "Before you decide.",
      title: "Common questions.",
      items: [
        { question: "Do buyers have to install an app?", answer: "No. The application runs in the browser on phones, tablets and laptops, so you can share it as a link." },
        { question: "Can we update availability ourselves?", answer: "Yes. Authorised users change unit status, price and details from an admin dashboard." },
        { question: "Can it be ready before construction starts?", answer: "Yes. We build it from architectural drawings, 3D models and design references, so it can support a pre-launch." },
        { question: "Will it work with our CRM?", answer: "It can connect to your CRM or inventory system where that system has an API. We agree the fields and how often they refresh during scoping." },
      ],
    },
    cta: {
      title: "Show us your towers.",
      description: "Send the plans you have, and we will suggest how buyers should move through them.",
      primaryText: "Get started",
      primaryLink: "/getstarted",
      secondaryText: "See 3D immersive",
      secondaryLink: "/services/3d-visualization",
    },
  },
};

const experienceCenter = {
  slug: "real-estate-experience-center",
  title: "Real Estate Experience Center",
  keyword: "Real estate experience center",
  description: "Touch screens, large displays and VR that present your project in the sales office.",
  image: "/assets/proptech/vr-visit.png",
  seo: {
    title: "Real Estate Experience Center Setup in India | Luminexa",
    description:
      "Plan a real estate experience center with interactive touch screens, 3D project models, 360° tours and VR, so buyers understand your project in one visit.",
    serviceName: "Real Estate Experience Center Development",
    serviceTypes: ["Real estate experience center", "Interactive sales gallery"],
    areaServed: CITIES,
  },
  content: {
    compact: true,
    headline: ["Real estate", "experience center."],
    subcopy:
      "Turn the sales office into a place where buyers walk through the project before it is built, on touch screens, large displays and in VR.",
    tags: ["Touch screen kiosks", "Large displays", "VR walkthroughs", "Interactive master plan", "Live inventory"],
    overview: {
      note: "What it is.",
      title: "One room that explains the whole project.",
      html: `
        <p>A physical model shows the shape of a development, but not the view from the ninth floor or which villas are still available. A digital experience center does. The buyer explores the master plan on a large screen, opens a unit, walks through it, and sees what is nearby.</p>
        <p>We create the interactive content and the software that runs on the screens, and help you choose the displays, kiosks and headsets to suit your space and budget.</p>
      `,
    },
    modules: {
      label: "Zones",
      itemLabel: "Zone",
      note: "Use one, or combine them.",
      title: "What can go in the room.",
      items: [
        {
          title: "Interactive master plan",
          description: "A touch display for the full layout, with plots, towers and amenities to tap.",
          image: "/assets/proptech/site-plan-tablet.png",
          points: ["Status, area and facing per unit", "Routes to nearby landmarks"],
        },
        {
          title: "VR walkthrough",
          description: "A headset station where buyers stand inside the home at full scale.",
          image: "/assets/proptech/vr-visit.png",
          points: ["Built from your approved design", "Mirrored on a screen for the family"],
        },
        {
          title: "Interior options",
          description: "Compare approved finishes and layouts in the room itself.",
          image: "/interior-customization-bedroom.jpeg",
          points: ["Wall, floor and kitchen options", "Limited to what your project offers"],
        },
      ],
    },
    benefits: {
      note: "Why developers build one.",
      title: "What buyers take away.",
      items: [
        "A clear idea of scale, views and layout before construction.",
        "One guided story, whichever salesperson is presenting.",
        "Answers about availability while the buyer is still in the room.",
        "The same content reused on your website and at events.",
      ],
    },
    process: {
      note: "Three steps.",
      title: "From empty room to opening day.",
      steps: [
        { step: "01", title: "Plan the visit", description: "We look at the room, the project and how your team sells, and agree what each screen is for." },
        { step: "02", title: "Create the content", description: "3D models, tours and the touch interface are built and reviewed with you." },
        { step: "03", title: "Install and train", description: "The software is set up and tested on your displays, and your sales team practises with it." },
      ],
      technologies: ["Unreal Engine", "WebXR", "Three.js", "React"],
      deliverables: ["Visitor journey and screen plan", "Interactive touch application", "VR and 360° content as scoped", "Training for your sales team"],
    },
    faqs: {
      note: "Planning the space.",
      title: "Common questions.",
      items: [
        { question: "How much space do we need?", answer: "It can start with a single touch screen in an existing sales office. Larger displays and a VR area can be added when there is room for them." },
        { question: "Do you supply the screens and headsets?", answer: "We recommend hardware that suits the content and your room. Who buys and installs it is agreed in the quotation." },
        { question: "Can one experience center show several projects?", answer: "Yes. The application can open on a project menu, and new projects can be added later." },
        { question: "What does it cost?", answer: "It depends on the number of screens, the 3D content and the integrations. Share your plans and room size and we will send a quotation." },
      ],
    },
    cta: {
      title: "Plan your experience center.",
      description: "Tell us about the project and the room, and we will suggest where to begin.",
      primaryText: "Get started",
      primaryLink: "/getstarted",
      secondaryText: "See 360° tours",
      secondaryLink: "/solutions/360-virtual-tour-bangalore",
    },
  },
};

const visualization = {
  slug: "3d-real-estate-visualization",
  title: "3D Real Estate Visualization",
  keyword: "3D real estate visualization",
  description: "Exterior, interior and aerial views of a project, made from its drawings.",
  image: "/immersive-3d-aerial.webp",
  seo: {
    title: "3D Real Estate Visualization Services | Luminexa",
    description:
      "3D real estate visualization from your drawings: exterior and interior renders, aerial views and walkthroughs for launches, brochures and property websites.",
    serviceName: "3D Real Estate Visualization",
    serviceTypes: ["3D real estate visualization", "3D architectural rendering", "3D walkthrough"],
    areaServed: CITIES,
  },
  content: {
    compact: true,
    headline: ["3D real estate", "visualization."],
    subcopy:
      "See the finished project while it is still on paper. We turn architectural drawings into exterior, interior and aerial views you can publish.",
    tags: ["Exterior renders", "Interior renders", "Aerial views", "Walkthrough videos", "Villas and apartments"],
    overview: {
      note: "What you get.",
      title: "Pictures that match the design.",
      html: `
        <p>Launch material is needed long before there is a building to photograph. We model the project from your plans and elevations, add the materials, planting and light, and produce the images your brochure, website and hoardings need.</p>
        <p>Because everything comes from one 3D model, a new angle or a changed finish does not mean starting again. The same model can later become an interactive experience.</p>
      `,
    },
    modules: {
      label: "Outputs",
      itemLabel: "Output",
      note: "Order them together or one by one.",
      title: "Views for every use.",
      items: [
        {
          title: "Exterior views",
          description: "Façades, entrances and landscaping, by day or at dusk.",
          image: "/assets/proptech/villa-dusk.png",
          points: ["Eye level and elevated angles", "Materials from your specification"],
        },
        {
          title: "Interior views",
          description: "Furnished rooms that show layout, light and finishes.",
          image: "/interior-customization-bedroom.jpeg",
          points: ["Living, bedroom, kitchen and lobby", "Alternative finishes from one model"],
        },
        {
          title: "Aerial and site views",
          description: "The full development with its roads, plots and surroundings.",
          image: "/immersive-3d-aerial.webp",
          points: ["Master plan in context", "Still images or a flythrough video"],
        },
      ],
    },
    useCases: {
      note: "Where they are used.",
      title: "One model, many uses.",
      items: [
        { title: "Project launches", description: "Images for the announcement, before work starts on site." },
        { title: "Brochures and hoardings", description: "Still images at print resolution." },
        { title: "Websites and listings", description: "Lighter versions sized for the web." },
        { title: "Design reviews", description: "Compare materials and massing before you commit." },
        { title: "Investor presentations", description: "Show the intent clearly to people who do not read plans." },
        { title: "Social media", description: "Short walkthrough clips in the formats you need." },
      ],
    },
    process: {
      note: "Three steps.",
      title: "From drawing to final image.",
      steps: [
        { step: "01", title: "Send the drawings", description: "Plans, elevations, a material list and any references you like." },
        { step: "02", title: "Review the drafts", description: "You approve the model and camera angles first, then the materials and light." },
        { step: "03", title: "Receive the finals", description: "Finished images and videos, sized for print and web." },
      ],
      technologies: ["3ds Max", "V-Ray", "Blender", "Unreal Engine"],
      deliverables: ["High-resolution stills", "Web-ready versions", "Walkthrough video as scoped", "A model that can become interactive"],
    },
    faqs: {
      note: "Before you send drawings.",
      title: "Common questions.",
      items: [
        { question: "What do you need from us?", answer: "Floor plans, elevations and a site plan are enough to begin. A material list and reference images help us get the look right sooner." },
        { question: "Can we ask for changes?", answer: "Yes. Drafts are reviewed with you before final rendering, and the number of review rounds is set out in the quotation." },
        { question: "How is this different from the 3D immersive service?", answer: "Visualization gives you finished images and videos. 3D immersive is interactive: buyers move through the project themselves and check availability." },
        { question: "How long does it take?", answer: "It depends on the size of the project, the number of views and how complete the drawings are. We give you a schedule once we have seen them." },
      ],
    },
    cta: {
      title: "Send us your drawings.",
      description: "Tell us which views you need and where they will be used, and we will quote for them.",
      primaryText: "Get started",
      primaryLink: "/getstarted",
      secondaryText: "See 3D immersive",
      secondaryLink: "/services/3d-visualization",
    },
  },
};

const industrial = {
  slug: "industrial-ai-automation",
  title: "Industrial AI Automation",
  keyword: "Industrial AI automation",
  description: "Paperwork, reporting and checks in plants and warehouses, handled with AI.",
  image: "/aii.jpg",
  seo: {
    title: "Industrial AI Automation Solutions in India | Luminexa",
    description:
      "Industrial AI automation for plants and warehouses: document processing, production reports, visual checks and alerts, connected to the ERP you already run.",
    serviceName: "Industrial AI Automation",
    serviceTypes: ["Industrial AI automation", "Workflow automation", "Computer vision"],
    areaServed: CITIES,
  },
  content: {
    compact: true,
    headline: ["Industrial", "AI automation."],
    subcopy:
      "Take the repeated work out of running a plant. AI reads the documents, prepares the reports and flags what needs a person, inside the systems you already use.",
    tags: ["Document processing", "Production reporting", "Visual checks", "Maintenance alerts", "ERP integration"],
    overview: {
      note: "Where it fits.",
      title: "Start with the work around the machines.",
      html: `
        <p>Much of the delay in a factory is not on the line. It is in delivery notes typed twice, shift reports collected on paper and problems that are noticed a day late. These are good places to begin with AI, because the result is easy to check.</p>
        <p>We connect your forms, spreadsheets, cameras and ERP, automate one process at a time, and keep a person in charge of every decision that matters. Safety systems and machine controls stay as they are.</p>
      `,
    },
    modules: {
      label: "Areas",
      itemLabel: "Area",
      note: "Pick the one that costs you most time.",
      title: "What we can automate.",
      items: [
        {
          title: "Documents and data entry",
          description: "Invoices, delivery notes and inspection sheets read and matched to your records.",
          image: "/ai.png",
          points: ["Mismatches held for a person", "Clean entries sent to the ERP"],
        },
        {
          title: "Reports and alerts",
          description: "Production, stock and downtime data gathered into one daily view.",
          image: "/aii.jpg",
          points: ["Alerts by email or WhatsApp", "Trends that point to maintenance"],
        },
        {
          title: "Visual checks",
          description: "Cameras and object detection for counting, labels and visible defects.",
          image: "/assets/why/custom-engineering.webp",
          points: ["Tried first on your own images", "Unclear cases sent to an inspector"],
        },
      ],
    },
    useCases: {
      note: "Typical settings.",
      title: "Built for operations teams.",
      items: [
        { title: "Manufacturing", description: "Shift reports, quality records and material planning." },
        { title: "Warehousing", description: "Goods receipt, stock checks and dispatch documents." },
        { title: "Maintenance", description: "Logging faults, assigning work and tracking repeat problems." },
        { title: "Procurement", description: "Matching orders, receipts and invoices." },
        { title: "Quality", description: "Collecting inspection results and following up on failures." },
        { title: "Management", description: "One set of figures, without waiting for the month end." },
      ],
    },
    process: {
      note: "Small first, then wider.",
      title: "How a project runs.",
      steps: [
        { step: "01", title: "Choose one process", description: "We follow the work as it is done today and agree how success will be measured." },
        { step: "02", title: "Run a pilot", description: "The automation runs beside your current method, on your own data, until you trust it." },
        { step: "03", title: "Extend it", description: "It goes into daily use, your team learns to manage it, and we move to the next process." },
      ],
      technologies: ["Python", "TensorFlow", "n8n", "Node.js", "REST APIs"],
      deliverables: ["Process review and pilot plan", "Working automation on your data", "Integration with your ERP as scoped", "Dashboard, alerts and team training"],
    },
    faqs: {
      note: "Practical concerns.",
      title: "Common questions.",
      items: [
        { question: "Do we have to replace our ERP?", answer: "No. We connect to the system you have through its API, database or file exports. If it has none of these, we discuss the options before starting." },
        { question: "Does the AI control our machines?", answer: "No. We automate the information around production: documents, reports, checks and alerts. Machine control and safety systems are left alone." },
        { question: "What happens when the AI is not sure?", answer: "It passes the case to a person. The level at which it does so is set with you and can be changed." },
        { question: "What data do you need?", answer: "For a pilot, real examples of the documents, records or images involved. We review them first and tell you whether they are enough." },
      ],
    },
    cta: {
      title: "Which task would you drop first?",
      description: "Describe it to us, and we will say whether it is a good place to start.",
      primaryText: "Get started",
      primaryLink: "/getstarted",
      secondaryText: "See all AI services",
      secondaryLink: "/services/artificial-intelligence",
    },
  },
};

/* in the order they are listed */
const solutions = [
  {
    slug: "interactive-plot-mapping",
    title: "Interactive Plot Mapping",
    keyword: "Interactive plot mapping",
    description: "A master plan where every plot opens with its price, size and status.",
    image: "/map3d.jpg",
    service: "mapping",
    subService: "image-mapping",
  },
  {
    slug: "360-virtual-tour-bangalore",
    title: "360 Virtual Tour Bangalore",
    keyword: "360 virtual tour Bangalore",
    description: "Site visits buyers can make from any screen, on the ground or from the air.",
    image: "/assets/360/aerial-plots.webp",
    service: "360-virtual-tour",
  },
  apartment,
  experienceCenter,
  visualization,
  industrial,
];

export default solutions;
