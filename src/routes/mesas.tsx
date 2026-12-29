import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Duvidas } from "@/components/site/Duvidas";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SiteImage } from "@/components/site/SiteImage";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/mesas")({
  head: () =>
    seo({
      path: "/mesas",
      title: "Mesas de madeira maciça sob medida em Belém | MADRE",
      description:
        "Mesas de jantar, orgânicas e de centro em madeira maciça, sob medida para Belém e Ananindeua. Direto da fábrica. Peça seu orçamento pelo WhatsApp.",
      breadcrumb: "Mesas",
    }),
  component: Mesas,
});

const WA = `https://wa.me/5591920046503?text=${encodeURIComponent("Olá! Quero um orçamento de mesa de madeira maciça sob medida.")}`;

type Mesa = {
  image: string;
  alt: string;
  label: string;
  title: ReactNode;
  description: string;
  specs: [string, string][];
};

const mesas: Mesa[] = [
  {
    image: "mesa-borda-organica.jpg",
    alt: "Mesa de jantar orgânica em madeira maciça com cadeiras pretas",
    label: "01 · JANTAR",
    title: (
      <>
        Mesas de jantar <i>orgânicas</i>
      </>
    ),
    description: "A borda segue o desenho natural da madeira, e nenhuma mesa sai igual à outra.",
    specs: [
      ["MADEIRA", "Maciça"],
      ["BORDA", "Orgânica"],
      ["MEDIDAS", "Sob medida"],
    ],
  },
  {
    image: "mesa-de-centro.jpg",
    alt: "Mesa de centro escultural em madeira maciça sobre tapete claro",
    label: "02 · SALA",
    title: (
      <>
        Mesas <i>de centro</i>
      </>
    ),
    description: "Peças com a forma da própria madeira, para a sala de estar.",
    specs: [
      ["MADEIRA", "Maciça"],
      ["FORMA", "Livre ou reta"],
      ["MEDIDAS", "Sob medida"],
    ],
  },
  {
    image: "jogo-de-mesas.jpg",
    alt: "Mesa redonda e cadeiras de madeira em área aberta",
    label: "03 · CONJUNTOS",
    title: (
      <>
        Mesas e cadeiras <i>de madeira</i>
      </>
    ),
    description: "Conjuntos para casas, varandas, restaurantes e áreas comuns.",
    specs: [
      ["TAMPO", "Redondo ou reto"],
      ["CONJUNTO", "Mesas, cadeiras e bancos"],
      ["MEDIDAS", "Sob medida"],
    ],
  },
];

const perguntas: [string, string][] = [
  [
    "O que é uma mesa orgânica?",
    "É a mesa em que a borda mantém o contorno natural da árvore. Por isso cada tampo tem um desenho próprio.",
  ],
  [
    "Como peço um orçamento?",
    "Mande pelo WhatsApp o tamanho do ambiente, o número de lugares ou uma foto de referência. A gente indica a madeira e envia o orçamento.",
  ],
  [
    "A mesa passa no elevador?",
    "Confira antes as medidas do elevador e das portas. O custo de içamento não está incluso.",
  ],
  [
    "Qual é o prazo de entrega?",
    "O prazo padrão é de 90 dias.",
  ],
];

function Mesas() {
  return (
    <>
      <Header />
      <main>
        <section className="pad doors-top">
          <div>
            <div className="eyebrow">MESAS</div>
            <h1 className="serif doors-title">
              Mesas de madeira maciça <i>sob medida</i>
            </h1>
          </div>
          <p className="doors-intro">
            Mesas de jantar, orgânicas e de centro, feitas na nossa fábrica para Belém e região.{" "}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="hero"
              style={{ textDecoration: "underline" }}
            >
              Pedir orçamento pelo WhatsApp
            </a>
          </p>
        </section>
        {mesas.map((mesa) => (
          <section key={mesa.label} className="pad door-product">
            <div className="duo door-photo">
              <SiteImage src={`/images/${mesa.image}`} alt={mesa.alt} />
            </div>
            <div className="door-info">
              <div className="eyebrow">{mesa.label}</div>
              <h2 className="serif internal-heading">{mesa.title}</h2>
              <p>{mesa.description}</p>
              <div className="door-specs">
                <h3>ESPECIFICAÇÕES</h3>
                <dl>
                  {mesa.specs.map(([campo, valor]) => (
                    <div key={campo}>
                      <dt>{campo}</dt>
                      <dd>{valor}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a
                className="btn"
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="mesas"
              >
                PEDIR ORÇAMENTO
              </a>
            </div>
          </section>
        ))}
        <Duvidas
          titulo={
            <>
              Antes de pedir <i>sua mesa</i>
            </>
          }
          perguntas={perguntas}
        />
      </main>
      <Footer />
    </>
  );
}
