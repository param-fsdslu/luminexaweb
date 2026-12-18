/**
 * Content shared between the 360° Virtual Tour page (VirtualTourPage renders the
 * FAQ list) and the server route (serviceData's `faqs`, emitted as FAQPage schema),
 * so the questions Google reads are exactly the ones on the page.
 *
 * Plain data: no JSX and no "use client".
 */

export const faqs = [
  {
    question: "What is a 360° virtual tour?",
    answer:
      "A 360° virtual tour is a set of linked panoramic photos or renders that visitors can look around and move through in the browser, with hotspots for floor plans, prices, video and contact options.",
  },
  {
    question: "Does it work on mobile and VR headsets?",
    answer:
      "Yes. Tours open in modern mobile, tablet and desktop browsers with no app to install, and can also be viewed on VR headsets.",
  },
  {
    question: "Do you handle the 360° photography and drone capture?",
    answer:
      "Yes. We plan and handle 360° photography and drone capture, subject to location availability.",
  },
  {
    question: "Can you build a tour for a project that isn't built yet?",
    answer:
      "Yes. 3D rendered tours are made from your architectural models, drawings or renders. If there's no 3D model yet, we can create one from your drawings.",
  },
  {
    question: "What can hotspots contain?",
    answer:
      "Text, images, video, brochures, external links, contact actions and navigation to another scene.",
  },
  {
    question: "Can we add our branding?",
    answer:
      "Yes. We customize the logo, colours, labels, buttons, navigation and overall interface to match your brand.",
  },
  {
    question: "How do customers access the tour?",
    answer:
      "Embed it on your website or share a direct link, campaign link or QR code.",
  },
  {
    question: "Will it load quickly?",
    answer:
      "Yes. Media is optimized and delivered over a CDN, so tours stay fast even on mobile data.",
  },
  {
    question: "Can content be updated later?",
    answer:
      "Yes. Hotspot content, media, labels and calls to action can be updated as your project changes.",
  },
  {
    question: "Do you create 360° virtual tours outside Bangalore?",
    answer:
      "Yes. We're based in Bengaluru and build 360° virtual tours for clients across India, including Mumbai, Pune, Hyderabad, Chennai and Delhi NCR. On-site photography and drone capture are planned per location; 3D rendered tours can be delivered fully remotely.",
  },
];
