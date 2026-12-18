import { localKeywords } from "./seoIndia";

const nexarServices = [
  {
    subSlug: "nexar",
    title: "nexAR",
    seo: {
      title: "nexAR: WebAR Experiences Without an App | Luminexa",
      description:
        "Point a phone at a poster, brochure or product and watch it come alive. nexAR runs in the browser, so customers never have to download an app.",
      keywords: localKeywords(["WebAR", "web-based AR", "AR without app", "augmented reality posters", "AR brochure", "AR product packaging"], "WebAR"),
    },
    description: "Browser-based AR experiences without app installation.",
    image: '/nex.jpg',
    overview: "<p>nexAR brings Augmented Reality (AR) experiences directly to the web, eliminating the need for app downloads or installations. With just a browser and an internet connection, users can instantly interact with immersive AR content on any device. By leveraging WebAR, businesses can enhance customer engagement, simplify product visualization, and create interactive campaigns that are easy to access and share. From marketing promotions to retail try-ons, nexAR delivers seamless AR experiences that work across platforms and devices.</p>",
    benefits: [
  "No app downloads required – accessible directly via browser.",
  "Cross-device compatibility across smartphones, tablets, and desktops.",
  "Easy sharing through links or QR codes for wider reach.",
  "Cost-effective solution compared to native app development.",
  "Boosts customer engagement and interaction with immersive content.",
  "Built-in analytics for tracking user behavior and campaign performance."
],

    demos: [],
    caseStudies: [
      { title: "Retail Campaign", description: "AR product try-ons increased conversions by 30%." }
    ],
    technologies: [],
    faqs: [
  { question: "Does WebAR work on all browsers?", answer: "Supports modern browsers like Chrome, Safari, and Firefox." },
  { question: "What devices are compatible?", answer: "Works on smartphones and tablets with a camera." },
  { question: "Do users need to download an app?", answer: "No, all experiences run directly in the web browser." },
  { question: "Can WebAR be shared with others?", answer: "Yes, experiences can be shared via a link or QR code." },
  { question: "Is there support for analytics?", answer: "Yes, you can track user interactions, views, and engagement in real-time." },
  { question: "How fast does it load?", answer: "WebAR experiences are optimized for quick loading on most devices and internet speeds." },
  { question: "Can WebAR display 3D models and videos?", answer: "Yes, it supports interactive 3D models, animations, and embedded videos." }
]

  },
  {
    subSlug: "instant-app",
    title: "nexR",
    seo: {
      title: "nexR: Instant AR Apps (Coming Soon) | Luminexa",
      description:
        "nexR is Luminexa's upcoming platform for deploying instant augmented reality apps quickly. Talk to us about your AR use case.",
      keywords: localKeywords(["instant AR app", "AR app development", "augmented reality app development"], "AR app development"),
    },
    description: "Upcoming instant AR apps for rapid deployment.",
    overview: "<p>nexR is an upcoming platform for instant AR applications, enabling rapid deployment of immersive experiences.</p>",
    benefits: [
      "Instant setup with minimal configuration.",
      "Scalable for large audiences.",
      "Customizable for branding."
    ],
    demos: [], // Not yet available
    caseStudies: [],
    technologies: [],
    faqs: [
      { question: "When will nexR launch?", answer: "Expected Q1 2026." },
      { question: "What platforms will it support?", answer: "iOS and Android initially." }
    ]
  }
];

export default nexarServices;