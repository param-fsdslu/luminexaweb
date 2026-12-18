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
  async redirects() {
    const removed = {
      "360-virtual-tour": ["360-tour", "drone-tour", "3d-rendered-tour"],
      "3d-visualization": ["digital-twin", "3d-walkthroughs"],
    };
    return Object.entries(removed).flatMap(([service, subs]) =>
      subs.map((sub) => ({
        source: `/services/${service}/${sub}`,
        destination: `/services/${service}`,
        permanent: true,
      }))
    );
  },
};

export default nextConfig;