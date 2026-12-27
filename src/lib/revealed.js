/**
 * Settled once the loading screen (components/Loader.js) is gone, for work that
 * would make its logo stutter: `await revealed`.
 */
export let reveal;
export const revealed = new Promise((resolve) => {
  reveal = resolve;
});
