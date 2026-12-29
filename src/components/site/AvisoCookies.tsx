import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ABRIR_PREFERENCIAS,
  GTM_ID,
  aplicarEscolha,
  guardarEscolha,
  lerEscolha,
  ouvirWhatsApp,
  type Escolha,
} from "@/lib/medicao";

export function AvisoCookies({ id = GTM_ID }: { id?: string }) {
  const [aberto, setAberto] = useState(false);
  const [detalhe, setDetalhe] = useState(false);
  const [escolha, setEscolha] = useState<Escolha>({ estatisticas: false, anuncios: false });

  useEffect(() => {
    if (!id) return;
    const salva = lerEscolha();
    if (salva) {
      setEscolha(salva);
      aplicarEscolha(salva, id);
    } else setAberto(true);
    const abrir = () => {
      setDetalhe(true);
      setAberto(true);
    };
    window.addEventListener(ABRIR_PREFERENCIAS, abrir);
    const parar = ouvirWhatsApp();
    return () => {
      window.removeEventListener(ABRIR_PREFERENCIAS, abrir);
      parar();
    };
  }, [id]);

  if (!id || !aberto) return null;

  const decidir = (e: Escolha) => {
    const antes = lerEscolha();
    guardarEscolha(e);
    setEscolha(e);
    aplicarEscolha(e, id);
    setAberto(false);
    setDetalhe(false);
    // Quem retira a permissão precisa de uma página limpa: script já carregado não sai sozinho.
    if (antes && ((antes.estatisticas && !e.estatisticas) || (antes.anuncios && !e.anuncios)))
      window.location.reload();
  };

  return (
    <section className="cookies" role="region" aria-label="Escolha de cookies">
      <p>
        Usamos cookies para entender o uso do site e medir nossos anúncios. Eles só entram se você
        permitir. <Link to="/privacidade">Privacidade</Link>
      </p>
      {detalhe && (
        <fieldset>
          <legend className="sr-only">Tipos de cookies</legend>
          <label>
            <input
              type="checkbox"
              checked={escolha.estatisticas}
              onChange={(ev) => setEscolha({ ...escolha, estatisticas: ev.target.checked })}
            />{" "}
            Estatísticas de uso
          </label>
          <label>
            <input
              type="checkbox"
              checked={escolha.anuncios}
              onChange={(ev) => setEscolha({ ...escolha, anuncios: ev.target.checked })}
            />{" "}
            Medição de anúncios
          </label>
        </fieldset>
      )}
      <div className="cookies-acoes">
        <button type="button" onClick={() => decidir({ estatisticas: false, anuncios: false })}>
          RECUSAR
        </button>
        {detalhe ? (
          <button type="button" onClick={() => decidir(escolha)}>
            SALVAR ESCOLHA
          </button>
        ) : (
          <button type="button" onClick={() => setDetalhe(true)}>
            ESCOLHER
          </button>
        )}
        <button type="button" onClick={() => decidir({ estatisticas: true, anuncios: true })}>
          PERMITIR
        </button>
      </div>
    </section>
  );
}
