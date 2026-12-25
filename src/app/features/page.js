import WhyNex from "@/components/WhyNex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why nex? | Luminexa Technologies",
  description:
    "Explore the Luminexa approach: immersive experiences, purposeful design and connected business tools built around your project.",
  path: "/features",
});

export default function FeaturesPage() {
  return <WhyNex />;
}
