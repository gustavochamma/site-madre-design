import { createFileRoute, Link } from "@tanstack/react-router";
import { Duvidas } from "@/components/site/Duvidas";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { NumberedList } from "@/components/site/NumberedList";
import { SiteImage } from "@/components/site/SiteImage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/restauracao-e-laqueamento")({
  head: () =>
    seo({
      path: "/restauracao-e-laqueamento",
      title: "Restauração e laqueamento de móveis em Belém | MADRE",
      description:
        "Restauração de móveis de madeira e laqueamento de portas e móveis em Belém e Ananindeua. Mande fotos pelo WhatsApp e peça seu orçamento.",
      breadcrumb: "Restauração e laqueamento",
    }),
  component: RestauracaoELaqueamento,
});

const perguntas: [string, string][] = [
  [
    "Vocês atendem peças feitas por outra marcenaria?",
    "Sim. A peça não precisa ter sido feita pela MADRE.",
  ],
  [
    "Como peço um orçamento?",
    "Mande pelo WhatsApp fotos da peça inteira e dos pontos com desgaste, junto com as medidas.",
  ],
  [
    "Qual é o prazo?",
    "Depende do estado e do tamanho da peça. O prazo vai escrito no seu orçamento.",
  ],
];

function RestauracaoELaqueamento() {
  return (
    <>
      <Header />
      <main>
        <section className="pad doors-top">
          <div>
            <div className="eyebrow">RESTAURAÇÃO E LAQUEAMENTO</div>
            <h1 className="serif doors-title">
              Restauração e laqueamento de móveis <i>em Belém</i>
            </h1>
          </div>
          <p className="doors-intro">
            Um bom móvel de madeira merece continuar em uso. Cuidamos também de peças que não
            nasceram aqui.
          </p>
        </section>
        <section className="pad door-product">
          <div className="duo door-photo">
            <SiteImage src="/images/porta-laqueada.jpg" alt="Porta laqueada em hall de entrada" />
          </div>
          <div className="door-info">
            <div className="eyebrow">01 · PINTURA</div>
            <h2 className="serif internal-heading">
              Laqueamento de <i>portas e móveis</i>
            </h2>
            <p>Pintura em laca, com acabamento liso e uniforme, para peças novas ou em uso.</p>
            <Link className="btn" to="/contato">
              PEDIR ORÇAMENTO
            </Link>
          </div>
        </section>
        <section className="pad door-value">
          <div className="door-value-copy">
            <div className="eyebrow">02 · RESTAURAÇÃO</div>
            <h2 className="serif internal-heading">
              Restauração de <i>móveis de madeira</i>
            </h2>
          </div>
          <NumberedList
            items={["Mesas", "Cadeiras", "Portas", "Armários e aparadores"].map((label) => ({
              label,
            }))}
          />
        </section>
        <Duvidas
          titulo={
            <>
              Antes de <i>enviar sua peça</i>
            </>
          }
          perguntas={perguntas}
        />
      </main>
      <Footer />
    </>
  );
}
