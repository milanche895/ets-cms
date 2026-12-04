/**
 * Јавне странице које још нису спремне.
 * У менију су њихови линкови искључени и приказују ознаку "Ускоро".
 * Кад странице буду готове, уклоните путању из овог списка.
 */
export const comingSoonPaths = ["/parlament", "/aktive"];

export function isComingSoon(href: string): boolean {
  const path = href.split(/[?#]/)[0];
  return comingSoonPaths.some((base) => path === base || path.startsWith(`${base}/`));
}
