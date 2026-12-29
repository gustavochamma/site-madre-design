import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { InternalPageTop } from "@/components/site/InternalPageTop";
import { ABRIR_PREFERENCIAS, GTM_ID } from "@/lib/medicao";
import { seo } from "@/lib/seo";

// RASCUNHO: precisa de revisão jurídica e do sim do Gustavo antes de publicar.
export const Route = createFileRoute("/privacidade")({
  head: () =>
    seo({
      path: "/privacidade",
      title: "Privacidade | MADRE",
      description: "Quais dados o site da MADRE recebe, para que servem e como pedir a exclusão.",
      breadcrumb: "Privacidade",
    }),
  component: Privacidade,
});

const partes: [string, string[]][] = [
  [
    "Quem cuida dos seus dados",
    [
      "MADRE Indústria e Comércio Ltda., Ananindeua, Pará. Para qualquer pedido sobre seus dados, escreva para contato@grupomadre.com.br.",
    ],
  ],
  [
    "O que recebemos",
    [
      "No pedido de orçamento: nome, WhatsApp ou e-mail, perfil e o que você procura.",
      "No cadastro de arquitetos: nome, escritório, e-mail, WhatsApp, Instagram e cidade.",
      "Se você permitir cookies: páginas visitadas, cliques, tipo de aparelho e origem da visita.",
    ],
  ],
  [
    "Para que usamos",
    [
      "Para responder ao seu pedido, preparar o orçamento e enviar o guia solicitado.",
      "Com a sua permissão, para entender o uso do site e medir nossos anúncios.",
    ],
  ],
  [
    "Com quem compartilhamos",
    [
      "Com os serviços que usamos para receber, guardar e responder aos pedidos.",
      "Se você permitir cookies, com as ferramentas de medição usadas no site: Google, Meta, TikTok e Contentsquare. Elas podem tratar dados fora do Brasil.",
    ],
  ],
  [
    "Seus direitos",
    [
      "Você pode pedir acesso, correção ou exclusão dos seus dados e retirar a permissão quando quiser. A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante esses direitos.",
    ],
  ],
];

function Privacidade() {
  return (
    <>
      <Header />
      <main>
        <InternalPageTop label="PRIVACIDADE">
          Seus dados, <i>com cuidado</i>
        </InternalPageTop>
        <section className="pad privacidade">
          {partes.map(([titulo, textos]) => (
            <div key={titulo}>
              <h2 className="serif">{titulo}</h2>
              {textos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ))}
          {GTM_ID && (
            <button
              type="button"
              className="cookies-rever"
              onClick={() => window.dispatchEvent(new Event(ABRIR_PREFERENCIAS))}
            >
              REVER ESCOLHA DE COOKIES
            </button>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
