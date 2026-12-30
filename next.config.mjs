/** @type {import('next').NextConfig} */
const nextConfig = {
  // The intro loader animation is a one-shot CSS reveal. React StrictMode's
  // dev-only mount→unmount→remount recreates its DOM and visibly replays the
  // reveal ("looping"). Disabling it makes the dev preview match production,
  // where StrictMode double-mounting never happens.
  reactStrictMode: false,
  serverExternalPackages: ["@google-cloud/dialogflow"],

  // Removed sub-pages: send old links (and anything already indexed) to the
  // parent page instead of a 404.
  //  - the 360 tour's three sub-pages
  //  - 3D Immersive (formerly 3D Visualization): digital-twin was merged into the
  //    parent page and 3d-walkthroughs was dropped
  //
  // Service pages that moved to an address people search for (src/data/servicePaths.js
  // has the same paths): the old address goes straight to the new one.
  async redirects() {
    const moved = {
      "/services/360-virtual-tour": "/solutions/360-virtual-tour-bangalore",
      "/services/mapping/image-mapping": "/solutions/interactive-plot-mapping",
    };
    const removed = {
      "360-virtual-tour": ["360-tour", "drone-tour", "3d-rendered-tour"],
      "3d-visualization": ["digital-twin", "3d-walkthroughs"],
    };
    return [
      ...Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true })),
      ...Object.entries(removed).flatMap(([service, subs]) =>
        subs.map((sub) => ({
          source: `/services/${service}/${sub}`,
          destination: moved[`/services/${service}`] || `/services/${service}`,
          permanent: true,
        }))
      ),
    ];
  },
};

export default nextConfig;