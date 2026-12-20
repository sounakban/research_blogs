// | Builds a site-relative URL. The site is served under a sub-path (`base` in astro.config.mjs),
// |  so a path such as "ccdip/" becomes "/research_blogs/ccdip/".
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL.slice(0, -1)
    : import.meta.env.BASE_URL;
  const tail = path.startsWith('/') ? path.slice(1) : path;
  return `${base}/${tail}`;
}
