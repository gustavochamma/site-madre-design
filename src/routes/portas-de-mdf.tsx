import { createFileRoute, Link } from "@tanstack/react-router";
import { Duvidas } from "@/components/site/Duvidas";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { NumberedList } from "@/components/site/NumberedList";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/portas-de-mdf")({
  head: () =>
    seo({
      path: "/portas-de-mdf",
      title: "Portas de MDF sob medida em Belém | MADRE",
      description:
        "Portas de MDF sob medida para quartos e ambientes internos, em Belém e Ananindeua. Direto da fábrica. Peça seu orçamento pelo WhatsApp.",
      breadcrumb: "Portas de MDF",
    }),
  component: PortasDeMdf,
});

const perguntas: [string, string][] = [
  [
    "Porta de MDF ou de madeira maciça?",
    "O MDF tem superfície uniforme, sem veios, e combina com pintura lisa em ambientes internos. A madeira maciça mostra o desenho natural e também atende portas de entrada.",
  ],
  [
    "Porta de MDF pode molhar?",
    "Evite. O MDF comum incha com a água. Para áreas externas ou molhadas, conte onde a porta vai ficar e a gente indica o material.",
  ],
  [
    "Como peço um orçamento?",
    "Mande pelo WhatsApp a medida do vão, a quantidade de portas e uma foto de referência.",
  ],
  ["Qual é o prazo de entrega?", "O prazo padrão é de 90 dias."],
];

function PortasDeMdf() {
  return (
    <>
      <Header />
      <main>
        <section className="pad doors-top">
          <div>
            <div className="eyebrow">PORTAS DE MDF</div>
            <h1 className="serif doors-title">
              Portas de MDF sob medida <i>em Belém</i>
            </h1>
          </div>
          <p className="doors-intro">
            Para quartos, closets e ambientes internos, feitas na medida do seu vão.
          </p>
          <Link className="btn" to="/contato">
            PEDIR ORÇAMENTO
          </Link>
        </section>
        <section className="pad door-value">
          <div className="door-value-copy">
            <div className="eyebrow">QUANDO ESCOLHER</div>
            <h2 className="serif internal-heading">
              O MDF funciona bem <i>em ambientes internos</i>
            </h2>
          </div>
          <NumberedList
            items={[
              { label: "Superfície lisa", detail: "Sem veios" },
              { label: "Pintura uniforme", detail: "Boa base para laca" },
              { label: "Sob medida", detail: "Na largura e na altura do vão" },
            ]}
          />
        </section>
        <Duvidas
          titulo={
            <>
              Antes de pedir <i>sua porta</i>
            </>
          }
          perguntas={perguntas}
        />
      </main>
      <Footer />
    </>
  );
}
