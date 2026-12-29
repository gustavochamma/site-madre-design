import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

import { AvisoCookies } from "@/components/site/AvisoCookies";
import {
  aplicarEscolha,
  criarContadorDePaginas,
  lerEscolha,
  registrar,
  reiniciarParaTeste,
} from "@/lib/medicao";

const ID = "GTM-TESTE12";
const scripts = () => document.querySelectorAll('script[src*="googletagmanager"]').length;
const fila = () =>
  (window.dataLayer ?? []).map((x) =>
    Array.from(x as ArrayLike<unknown>).length ? Array.from(x as ArrayLike<unknown>) : x,
  );

beforeEach(() => {
  localStorage.clear();
  delete window.dataLayer;
  reiniciarParaTeste();
  document.head.innerHTML = "";
});
afterEach(cleanup);

describe("medição e consentimento", () => {
  it("sem contêiner não mostra aviso nem carrega nada", () => {
    render(<AvisoCookies id="" />);
    expect(screen.queryByRole("region")).toBeNull();
    expect(scripts()).toBe(0);
  });
  it("não carrega nada antes da escolha nem depois de recusar", () => {
    render(<AvisoCookies id={ID} />);
    expect(scripts()).toBe(0);
    fireEvent.click(screen.getByText("RECUSAR"));
    registrar("pedido_enviado");
    expect(scripts()).toBe(0);
    expect(window.dataLayer).toBeUndefined();
    expect(lerEscolha()).toEqual({ estatisticas: false, anuncios: false });
  });
  it("carrega uma única vez depois de permitir, com o padrão negado antes", () => {
    render(<AvisoCookies id={ID} />);
    fireEvent.click(screen.getByText("PERMITIR"));
    aplicarEscolha({ estatisticas: true, anuncios: true }, ID);
    expect(scripts()).toBe(1);
    const f = fila();
    expect(f[0]).toMatchObject([
      "consent",
      "default",
      { ad_storage: "denied", analytics_storage: "denied" },
    ]);
    expect(f[1]).toMatchObject([
      "consent",
      "update",
      { ad_storage: "granted", analytics_storage: "granted" },
    ]);
  });
  it("conta cada troca de página uma vez, e só com permissão", () => {
    const contar = criarContadorDePaginas("/");
    const trocas = () =>
      (window.dataLayer ?? []).filter((x) => (x as { event?: string }).event === "troca_de_pagina")
        .length;
    contar("/portas");
    expect(trocas()).toBe(0);
    aplicarEscolha({ estatisticas: true, anuncios: false }, ID);
    contar("/portas");
    contar("/contato");
    contar("/contato");
    contar("/");
    expect(trocas()).toBe(2);
  });
  it("respeita a escolha só de estatísticas", () => {
    render(<AvisoCookies id={ID} />);
    fireEvent.click(screen.getByText("ESCOLHER"));
    fireEvent.click(screen.getByLabelText(/Estatísticas/));
    fireEvent.click(screen.getByText("SALVAR ESCOLHA"));
    expect(fila()[1]).toMatchObject([
      "consent",
      "update",
      { ad_storage: "denied", ad_user_data: "denied", analytics_storage: "granted" },
    ]);
  });
  it("registra o clique no WhatsApp uma vez, sem mudar o link nem guardar o texto", () => {
    render(
      <>
        <AvisoCookies id={ID} />
        <a href="https://wa.me/5591920046503?text=segredo" data-cta="hero">
          Falar
        </a>
      </>,
    );
    fireEvent.click(screen.getByText("PERMITIR"));
    const link = screen.getByText("Falar") as HTMLAnchorElement;
    fireEvent.click(link);
    const cliques = window.dataLayer!.filter(
      (x) => (x as { event?: string }).event === "whatsapp_click",
    );
    expect(cliques).toEqual([{ event: "whatsapp_click", pagina: "/", cta_position: "hero" }]);
    expect(JSON.stringify(cliques)).not.toContain("segredo");
    expect(link.href).toBe("https://wa.me/5591920046503?text=segredo");
  });
  it("pede de novo depois de 180 dias", () => {
    localStorage.setItem(
      "madre-cookies",
      JSON.stringify({ estatisticas: true, anuncios: true, versao: 1, em: "2026-01-01T00:00:00Z" }),
    );
    expect(lerEscolha(Date.parse("2026-12-29T00:00:00Z"))).toBeNull();
  });
});
