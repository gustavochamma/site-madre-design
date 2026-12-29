import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { NumberedList } from "@/components/site/NumberedList";
import { SiteImage } from "@/components/site/SiteImage";
import { Duvidas } from "@/components/site/Duvidas";

export const Route = createFileRoute("/portas")({
  head: () => seo({
    path: "/portas",
    title: "Fábrica de portas de madeira em Belém | MADRE",
    description: "Portas de madeira sob medida para Belém e Ananindeua: de giro, pivotantes e laqueadas, direto da fábrica. Peça seu orçamento pelo WhatsApp.",
    breadcrumb: "Portas",
  }),
  component: Portas,
});

const products = [
  { image: "porta-laqueada.jpg", alt: "Porta laqueada em hall de entrada", label: "01 · LAQUEADO", title: <>Portas <i>laqueadas</i></>, description: "Para entradas e interiores.", specs: [["ACABAMENTO", "Laca"], ["MEDIDAS", "Sob medida"], ["USO", "Entradas e interiores"]] },
  { image: "porta-giro-escura.jpg", alt: "Porta de giro em madeira escura", label: "02 · ELEGANTE", title: <>Portas <i>de passagem</i></>, description: "Portas de giro em taquari vermelho.", specs: [["MADEIRA", "Taquari vermelho"], ["ACABAMENTO", "Tingimento em cerejeira"], ["ALTURA", "2,30 m"], ["ABERTURA", "Giro"]] },
  { image: "porta-projeto-especial.jpg", alt: "Porta sob medida em projeto especial", label: "03 · ESTÚDIO", title: <>Projetos <i>especiais</i></>, description: "Portas de entrada, pivotantes e desenhos feitos para o seu projeto.", specs: [["ABERTURA", "Giro ou pivotante"], ["MEDIDAS", "Sob medida"]] },
  { image: "porta-linha-essencial.jpg", alt: "Porta da Linha Essencial em madeira clara", label: "04 · LINHA ESSENCIAL", title: <>Quatro modelos, <i>produção em volume</i></>, description: "Madeira maciça, tingimento e usinagem.", specs: [["MADEIRA", "Maciça"], ["ACABAMENTO", "Tingimento"], ["ESPESSURA", "30 mm"], ["MODELOS", "Quatro"], ["PRODUÇÃO", "Em volume, com usinagem"]] },
];

const perguntas: [string, string][] = [
  ["Vocês fazem porta pivotante?", "Sim. Fazemos portas de giro, pivotantes e laqueadas, sob medida."],
  ["Como peço um orçamento?", "Mande pelo WhatsApp a medida do vão ou uma foto de referência. A gente indica a madeira e o acabamento e envia o orçamento."],
  ["Qual é o prazo de entrega?", "O prazo padrão é de 90 dias."],
  ["Quais cidades vocês atendem?", "Belém, Ananindeua, Castanhal e Salinópolis. A instalação está incluída apenas em Belém."],
];

function Portas() {
  return <><Header /><main>
    <section className="pad doors-top">
      <div><div className="eyebrow">PORTAS</div><h1 className="serif doors-title">Portas de madeira sob medida <i>em Belém</i></h1></div>
      <p className="doors-intro">A gente se importa com o lado de fora. Fazemos portas de giro, pivotantes e laqueadas na nossa fábrica, em Ananindeua. Para ambientes internos, veja também as <Link to="/portas-de-mdf" style={{ textDecoration: "underline" }}>portas de MDF</Link>.</p>
    </section>
    {products.map(product => <section key={product.label} className="pad door-product">
      <div className="duo door-photo"><SiteImage src={`/images/${product.image}`} alt={product.alt} /></div>
      <div className="door-info">
        <div className="eyebrow">{product.label}</div>
        <h2 className="serif internal-heading">{product.title}</h2><p>{product.description}</p>
        <div className="door-specs"><h3>ESPECIFICAÇÕES TÉCNICAS</h3><dl>
          {product.specs.map(([field, value]) => <div key={field}><dt>{field}</dt><dd>{value}</dd></div>)}
        </dl></div>
        <Link className="btn" to="/contato">PEDIR ORÇAMENTO</Link>
      </div>
    </section>)}
    <section className="pad door-value">
      <div className="door-value-copy"><div className="eyebrow">COMO ESCOLHER</div>
        <h2 className="serif internal-heading">O que observar em <i>uma boa porta</i></h2>
      </div>
      <NumberedList items={["Peso", "Som ao fechar", "Encaixe", "Estética", "Sensação de solidez"].map(label => ({ label }))} />
    </section>
    <Duvidas titulo={<>Antes de pedir <i>sua porta</i></>} perguntas={perguntas} />
  </main><Footer /></>;
}
