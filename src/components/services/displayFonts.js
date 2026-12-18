import { Montserrat } from "next/font/google";

/*
 * Thin italic for the site's "bold line + thin italic line" headline pairing:
 * the 360 tour page, the homepage sections and <SectionHeader>'s `italic` line.
 * The site-wide Montserrat (layout.js) is the upright variable font only, so this
 * pulls in just the one real cut instead of the browser faking a slant on a
 * regular weight.
 */
export const displayThinItalic = Montserrat({
  subsets: ["latin"],
  weight: "200",
  style: "italic",
  display: "swap",
});
