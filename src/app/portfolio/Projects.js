/* The projects of src/data/portfolioData.js, as shown on /portfolio. Which of them have
   their picture in /public is looked up here, at build time. */

import fs from "node:fs";
import path from "node:path";
import { portfolioData } from "@/data/portfolioData";
import PortfolioPage from "./PortfolioPage";

const inPublic = (file) => Boolean(file) && fs.existsSync(path.join(process.cwd(), "public", file));

export default function Projects() {
  const projects = portfolioData.map(({ image, fallback, ...project }) => ({
    ...project,
    image: [image, fallback].find(inPublic) || null,
  }));
  return <PortfolioPage projects={projects} />;
}
