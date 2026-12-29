// Medição do site. Nada é carregado antes da escolha do visitante.
// O contêiner do Google Tag Manager entra aqui (formato GTM-XXXXXXX). Vazio = medição desligada e sem aviso de cookies.
export const GTM_ID: string = import.meta.env["VITE_GTM_ID"] ?? "";

export type Escolha = { estatisticas: boolean; anuncios: boolean };
type Registro = Escolha & { versao: number; em: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const CHAVE = "madre-cookies";
const VERSAO = 1;
const VALIDADE_MS = 180 * 24 * 60 * 60 * 1000;
export const ABRIR_PREFERENCIAS = "madre:preferencias-cookies";

export function lerEscolha(agora = Date.now()): Escolha | null {
  try {
    const r = JSON.parse(localStorage.getItem(CHAVE) ?? "null") as Registro | null;
    if (!r || r.versao !== VERSAO || !(agora - Date.parse(r.em) < VALIDADE_MS)) return null;
    return { estatisticas: r.estatisticas === true, anuncios: r.anuncios === true };
  } catch {
    return null;
  }
}

export function guardarEscolha(e: Escolha) {
  try {
    localStorage.setItem(
      CHAVE,
      JSON.stringify({ ...e, versao: VERSAO, em: new Date().toISOString() }),
    );
  } catch {
    // Navegador sem armazenamento: a escolha vale só para esta página.
  }
}

// O Google lê o objeto `arguments`, e não uma lista comum.
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

const estado = (e: Escolha) => ({
  analytics_storage: e.estatisticas ? "granted" : "denied",
  ad_storage: e.anuncios ? "granted" : "denied",
  ad_user_data: e.anuncios ? "granted" : "denied",
  ad_personalization: e.anuncios ? "granted" : "denied",
});

let carregado = false;
let permitido = false;

export function aplicarEscolha(e: Escolha, id = GTM_ID) {
  permitido = e.estatisticas || e.anuncios;
  if (carregado) {
    gtag("consent", "update", estado(e));
    return;
  }
  if (!id || !permitido) return;
  carregado = true;
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", estado(e));
  window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

// Só nome do evento e dados da página. Nunca nome, telefone, e-mail ou texto do pedido.
export function registrar(
  evento: "whatsapp_click" | "pedido_enviado" | "cadastro_arquiteto" | "troca_de_pagina",
  dados: Record<string, string> = {},
) {
  if (!permitido) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: evento, pagina: window.location.pathname, ...dados });
}

// O site troca de página sem recarregar, e as ferramentas só contam a primeira sozinhas.
export function criarContadorDePaginas(inicial: string) {
  let atual = inicial;
  return (caminho: string) => {
    if (caminho === atual) return;
    atual = caminho;
    registrar("troca_de_pagina");
  };
}

// Observa os links do WhatsApp sem mudar o endereço nem o comportamento deles.
export function ouvirWhatsApp() {
  const aoClicar = (ev: MouseEvent) => {
    const link = (ev.target as Element | null)?.closest?.('a[href^="https://wa.me/"]');
    if (link)
      registrar("whatsapp_click", { cta_position: link.getAttribute("data-cta") ?? "geral" });
  };
  document.addEventListener("click", aoClicar);
  return () => document.removeEventListener("click", aoClicar);
}

export function reiniciarParaTeste() {
  carregado = false;
  permitido = false;
}
