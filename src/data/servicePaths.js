/**
 * Where a service's page is. Most are at /services/<slug> (and
 * /services/<slug>/<subSlug>); the ones here moved to an address that says what
 * people search for. Their old addresses redirect in next.config.mjs, which has
 * its own copy of these paths: change both together.
 *
 * Light on purpose, like serviceNames.js: the menus load it.
 */
const MOVED = {
  "360-virtual-tour": "/solutions/360-virtual-tour-bangalore",
  "mapping/image-mapping": "/solutions/interactive-plot-mapping",
};

export const servicePath = (slug, subSlug) => {
  const key = subSlug ? `${slug}/${subSlug}` : slug;
  return MOVED[key] || `/services/${key}`;
};

/* its page is under /solutions, so /services no longer builds one */
export const hasMoved = (slug, subSlug) => (subSlug ? `${slug}/${subSlug}` : slug) in MOVED;
