// Endereços do site antigo que ainda aparecem no Google. Só entram aqui com evidência.
const OLD_PATHS: Record<string, string> = { "/sobre": "/a-madre" };

export function permanentRedirect(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const target = OLD_PATHS[url.pathname.replace(/\/+$/, "").toLowerCase()];
  const isWww = url.hostname === "www.madredesign.com.br";
  if (!target && !isWww) return null;
  return `https://madredesign.com.br${target ?? url.pathname}${url.search}`;
}
