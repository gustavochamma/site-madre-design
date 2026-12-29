import type { ReactNode } from "react";

export function Duvidas({
  titulo,
  perguntas,
}: {
  titulo: ReactNode;
  perguntas: [string, string][];
}) {
  return (
    <section className="pad contact-faq duvidas">
      <div className="contact-faq-heading">
        <div className="eyebrow">DÚVIDAS</div>
        <h2 className="serif internal-heading">{titulo}</h2>
      </div>
      <div className="contact-questions">
        {perguntas.map(([pergunta, resposta]) => (
          <div key={pergunta}>
            <h3 className="serif">{pergunta}</h3>
            <p>{resposta}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
