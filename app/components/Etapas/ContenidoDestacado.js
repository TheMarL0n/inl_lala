import Image from "next/image";
import { encabezado_h3, stroke_text } from "@/app/utils/CSS_clases";
import ReactMarkdown from "react-markdown";
import Markdown from "react-markdown";
import { getStrapiMedia } from "@/app/lib/strapi-media";

// Función auxiliar para extraer el texto del primer H6 (##) en el Markdown
const extraerH6Markdown = (markdownText) => {
  if (!markdownText) return "";
  const match = markdownText.match(/^######\s+(.+)$/m);
  return match ? match[1] : "";
};

// Función auxiliar para extraer el texto excluyendo el primer H6 (##) en el Markdown
const extraerRestoDeMarkdown = (markdownText) => {
  if (!markdownText) return "";
  const textoSinH6 = markdownText.replace(/^######\s+.+$/m, "");
  return textoSinH6.trim();
};

//Checar si hay ams de un h6
function tieneMasDeUnH6(markdown = "") {
  const coincidencias = markdown.match(/^######\s+.+$/gm);
  return (coincidencias?.length ?? 0) > 1;
}

const ContenidoDestacado = ({ contenido }) => {
  const fondosOscuros = {
    azul: "bg-[#15428C]",
    rojo: "bg-[#FF0000]",
    verde: "bg-[#009638]",
    celeste: "bg-[#0B75B9]",
  };

  if (contenido.tipo === "alternativo") {
    const tituloH6 = extraerH6Markdown(contenido.html);
    const restoMarkdown = extraerRestoDeMarkdown(contenido.html);

    return (
      <section>
        <div
          className={`contenido_destacado-alternativo w-full sm:max-w-5xl mx-auto grid grid-cols-1 ${contenido.tipo === "alternativo" ? "sm:grid-cols-3" : "sm:grid-cols-2"} overflow-hidden`}
        >
          {/* Contenedor de la imagen optimizada */}
          <div className="relative overflow-hidden h-72 sm:h-full">
            <h6 className="absolute top-0 left-0 z-2">
              {tituloH6 ? `${tituloH6}.` : ""}
            </h6>

            {contenido.imagen_destacada ? (
              <Image
                src={getStrapiMedia(contenido.imagen_destacada.url)}
                alt="Profesional de la salud revisando información científica y nutricional"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain object-center"
              />
            ) : (
              ""
            )}
          </div>

          <div
            className={`${contenido.tipo === "oscuro" ? "bg-[#15428C]" : ""} ${contenido.tipo === "alternativo" ? "sm:col-span-2" : ""} px-8 py-16 space-y-8 flex flex-col justify-center`}
          >
            {contenido.titulo_linea_1 || contenido.titulo_linea_2 ? (
              <h2>
                <span
                  className={`${encabezado_h3} bg-[#0B75B9] text-[#15428C]! text-[46px]`}
                >
                  {contenido.titulo_linea_1}
                </span>
                <br />
                <span className="text-[#0B75B9] text-[40px] sm:text-[60px]">
                  {contenido.titulo_linea_2}
                </span>
              </h2>
            ) : (
              ""
            )}
            <div
              className={`${contenido.tipo === "alternativo" ? "sm:max-w-full" : "sm:max-w-113"}`}
            >
              <ReactMarkdown
                components={{
                  p: ({ children }) => (
                    <p className="my-2! last:mb-0 leading-relaxed">{children}</p>
                  )
                }}
              >
                {restoMarkdown}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (contenido.tipo === "estrecho") {
    const restoMarkdown = extraerRestoDeMarkdown(contenido.html);

    return (
      <section>
        <div
          className={`contenido_destacado-estrecho w-full sm:max-w-5xl mx-auto grid grid-cols-1 ${contenido.tipo === "estrecho" ? "sm:grid-cols-3" : "sm:grid-cols-2"} overflow-hidden`}
        >
          <div
            className={`
              ${fondosOscuros[contenido.color_fondo] || fondosOscuros.azul}
              ${contenido.tipo === "estrecho" ? "sm:col-span-2" : ""} 
              sm:min-h-[650px] px-8 py-16 space-y-8 flex flex-col justify-center`}
          >
            {contenido.titulo_linea_1 || contenido.titulo_linea_2 ? (
              <h2>
                <span
                  className={`${encabezado_h3} bg-[#0B75B9] text-[#15428C]! text-[46px]`}
                >
                  {contenido.titulo_linea_1}
                </span>
                <br />
                <span className="text-[#0B75B9] text-[40px] sm:text-[60px]">
                  {contenido.titulo_linea_2}
                </span>
              </h2>
            ) : (
              ""
            )}
            <div
              className={`${contenido.tipo === "estrecho" ? "sm:max-w-full space-y-4!" : "sm:max-w-113"} text-white!`}
            >
              <ReactMarkdown>{restoMarkdown}</ReactMarkdown>
            </div>
          </div>

          {/* Contenedor de la imagen optimizada */}
          <div className="relative overflow-hidden h-72 sm:h-full">
            {contenido.imagen_destacada ? (
              <Image
                src={getStrapiMedia(contenido.imagen_destacada.url)}
                alt="Profesional de la salud revisando información científica y nutricional"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover sm:object-contain object-center"
              />
            ) : (
              ""
            )}
          </div>
        </div>
      </section>
    );
  }

  if (contenido.tipo === "doble_foto") {
    const masDeUnH6 = tieneMasDeUnH6(contenido.html);
    const tituloH6 = extraerH6Markdown(contenido.html);
    const restoMarkdown = extraerRestoDeMarkdown(contenido.html);
    return (
      <section
        className={`grid grid-cols-1 sm:grid-cols-4 mx-auto relative z-2 w-full items-start px-4 sm:px-0 py-10`}
      >
        {/* IMAGEN IZQUIERDA: Fija (sticky) al hacer scroll */}
        <div className="sm:sticky sm:top-0 h-fit w-full">
          <div className={`relative w-full ${contenido.imagen_izquierda ? "h-[500px] sm:h-[80vh]" : "h-auto"}`}>
            {contenido.imagen_izquierda ? (
              <Image
                src={getStrapiMedia(contenido.imagen_izquierda.url)}
                alt="Ilustración representativa izquierda"
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover object-top"
              />
            ) : (
              ""
            )}
          </div>
        </div>

        {/* TEXTO CENTRAL: Fluye de manera natural y hace scroll libremente */}
        <div
          className={`w-full sm:col-span-2 flex flex-col items-start p-8 ${contenido.imagen_derecha || contenido.imagen_derecha ? "sm:min-h-[450px]" : "h-auto"}`}
        >
          {masDeUnH6 ?
            <Markdown>{contenido.html}</Markdown>
            :
            <>
              <span
                className={`${stroke_text} [-webkit-text-stroke-color:#15428C] text-center text-[120px]! sm:text-[210px]! leading-31 uppercase absolute z-9 left-20 top-20`}
              >
                {tituloH6}
              </span>
              <ReactMarkdown>{restoMarkdown}</ReactMarkdown>
            </>
          }

        </div>

        {/* IMAGEN DERECHA: Fija (sticky) al hacer scroll */}
        <div className="sm:sticky sm:top-0 h-fit w-full">
          <div className={`relative w-full ${contenido.imagen_derecha ? "h-[500px] sm:h-[80vh]" : "h-auto"}`}>
            {contenido.imagen_derecha ? (
              <Image
                src={getStrapiMedia(contenido.imagen_derecha.url)}
                alt="Ilustración representativa derecha"
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover object-right"
              />
            ) : (
              ""
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`${contenido.tipo === "oscuro" ? "contenido_destacado" : ""} relative grid grid-cols-1 sm:grid-cols-2`}
    >
      {contenido.imagen_destacada ? (
        <div className="sm:sticky sm:top-0 h-fit w-full">
          <div className={`relative w-full h-[500px] ${contenido.tipo === "oscuro" ? "sm:h-screen" : ""}`}>
            <Image
              src={getStrapiMedia(contenido.imagen_destacada.url)}
              alt="Ilustración representativa derecha"
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      ) : (
        ""
      )}

      <div
        className={`
        ${contenido.tipo === "oscuro" ? fondosOscuros[contenido.color_fondo] || fondosOscuros.azul : ""} 
        sm:min-h-[650px] px-8 py-16 space-y-8 flex flex-col justify-center
      `}
      >
        {contenido.titulo_linea_1 || contenido.titulo_linea_2 ? (
          <h2>
            {contenido.titulo_linea_1
              ?
              <>
                <span
                  className={`${encabezado_h3} ${contenido.color_fondo === "azul" || contenido.color_fondo === null ? "bg-[#0B75B9] text-[#15428C]!" : "bg-[#15428C] text-[#0B75B9]!"} block mb-1`}
                >
                  {contenido.titulo_linea_1}
                </span>
              </>
              :
              ""
            }

            {
              contenido.titulo_linea_2
                ?
                <span
                  className={`${contenido.color_fondo === "azul" || contenido.color_fondo === null ? "text-[#0B75B9]" : "text-[#15428C]"} text-[40px] sm:text-[60px]`}
                >
                  {contenido.titulo_linea_2}
                </span>
                :
                ""
            }

          </h2>
        ) : (
          ""
        )}
        <div className={`sm:max-w-113 ${contenido.tipo === "oscuro" ? "cuerpo-oscuro" : ""}`}>
          <ReactMarkdown>{contenido.html}</ReactMarkdown>
        </div>
      </div>
    </section>
  );
};
export default ContenidoDestacado;
