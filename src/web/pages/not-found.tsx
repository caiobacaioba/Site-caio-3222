import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { notFoundMeta } from "../lib/pages";
import { usePageMeta } from "../lib/seo";

export default function NotFound() {
  usePageMeta(notFoundMeta);
  return (
    <>
      <Navbar />
      <main className="sec sec-clara pagina">
        <div className="faixa">
          <h1>Página não encontrada</h1>
          <p className="intro">O endereço pode ter mudado ou ter sido digitado de outro jeito.</p>
          <div className="botoes" style={{ marginTop: "2rem" }}>
            <a href="/" className="btn">Ir para o início</a>
            <a href="/artigos" className="btn btn-linha">Ver os artigos</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
