import { SITE, type SiteKey } from "./site-config";

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);
const ENV_URLS: Partial<Record<SiteKey, string>> = {
  game: import.meta.env.VITE_GAME_URL,
  taller: import.meta.env.VITE_TALLER_URL,
};

function isLocalHost(): boolean {
  return LOCAL_HOSTS.has(window.location.hostname);
}

export function siteUrl(key: SiteKey): string {
  const override = ENV_URLS[key];
  if (override) return override;

  if (!isLocalHost()) {
    return key === "game" ? SITE.paths.game : SITE.paths.taller;
  }

  const host = window.location.hostname;
  const scheme = window.location.protocol === "https:" ? "https:" : "http:";
  return `${scheme}//${host}:${SITE.ports[key]}/`;
}

function applySiteLinks(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>("[data-site-link]").forEach((link) => {
    const key = link.dataset.siteLink as SiteKey | undefined;
    if (!key || !(key in SITE.ports)) return;
    link.href = siteUrl(key);
  });
}

applySiteLinks();
