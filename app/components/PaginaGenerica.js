import Header from "@/app/components/Header";
import PagesJumbotron from "@/app/components/PagesJumbotron";
import FooterDudas from "@/app/components/Dudas/FooterDudas";
import Footer from "@/app/components/Footer";
import ReactMarkdown from "react-markdown";

export default function PaginaGenerica({
  pagina,
  menuItems = [],
  socialesItems = [],
}) {
  const contenidoTexto =
    pagina?.contenido ||
    pagina?.descripcion_del_titulo ||
    pagina?.["Descripción del título"] ||
    pagina?.descripcion ||
    "";

  return (
    <>
      <Header menuI_tems={menuItems} socialesI_tems={socialesItems} />

      <PagesJumbotron
        titulo={pagina?.titulo || pagina?.Titulo}
        subtitulo={pagina?.subtitulo || pagina?.Subtitulo}
        background={pagina?.imagen_principal}
        background_movil={pagina?.imagen_movil}
        titulo_descripcion={pagina?.titulo_descripcion}
      />

      {contenidoTexto && (
        <div className="custom_article-etapas">
          <section className="max-w-5xl mx-auto px-4 py-14">
            <div className="cuerpo-oscuro text-[#164190] space-y-4">
              <ReactMarkdown
                components={{
                  a: ({ node, href, children, ...props }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold hover:opacity-80"
                      {...props}
                    >
                      {children}
                    </a>
                  ),
                }}
              >
                {String(contenidoTexto)}
              </ReactMarkdown>
            </div>
          </section>
        </div>
      )}

      {pagina?.imagen_footer && (
        <FooterDudas imagen_footer={pagina.imagen_footer} />
      )}

      <Footer menuI_tems={menuItems} socialesI_tems={socialesItems} />
    </>
  );
}