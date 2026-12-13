/** True when this SPA is being served as the Veyro product site. */
export function isVeyroHost(hostname = window.location.hostname): boolean {
  const host = hostname.toLowerCase();
  if (host === "veyro.codevio.be") return true;
  if (host.startsWith("veyro.")) return true;
  return false;
}

/** Dev-only preview path so you can open the page without a subdomain. */
export function isVeyroDevPreview(pathname = window.location.pathname): boolean {
  return import.meta.env.DEV && pathname.startsWith("/veyro");
}

export function shouldRenderVeyroSite(): boolean {
  if (typeof window === "undefined") return false;
  return isVeyroHost() || isVeyroDevPreview();
}
