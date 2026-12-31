// index.html decides: the home page was just loaded, motion allowed
export const hasSplash = document.documentElement.dataset.splash === "wait";

let end;
/** For what can wait until the splash screen is over. */
export const splashEnd = new Promise((resolve) => (end = resolve));
export const endSplash = () => end();

if (!hasSplash) end();
