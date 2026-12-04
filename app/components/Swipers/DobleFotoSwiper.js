"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import ReactMarkdown from "react-markdown";
import { stroke_text } from "@/app/utils/CSS_clases";
import { getStrapiMedia } from "@/app/lib/strapi-media";

const extraerH2Markdown = (markdownText) => {
  if (!markdownText) return "";
  const match = markdownText.match(/^##\s+(.+)$/m);
  return match ? match[1] : "";
};

const DobleFotoSwiper = ({ contenido, tipo }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!Array.isArray(contenido) || contenido.length === 0) {
    return null;
  }

  if (tipo === "simple") {
    const fondosOscuros = {
      blanco: "bg-transparent",
      azul: "bg-[#15428C]",
      rojo: "bg-[#FF0000]",
      verde: "bg-[#009638]",
      celeste: "bg-[#0B75B9]",
    };

    return (
      <section aria-label="Sección de etapas de la vida">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          autoHeight={true}
          navigation={true}
          autoplay={{
            delay: 4500,
            pauseOnMouseEnter: true,
            disableOnInteraction: false,
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          modules={[Navigation, Autoplay]}
          className="dobleFotoSwiper"
        >
          {contenido.map((item, idx) => (
            <SwiperSlide
              key={item?.id ?? idx}
              className={`${fondosOscuros[item.color_fondo] || fondosOscuros.azul} !h-auto`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-6 mx-auto relative overflow-hidden z-2 w-full">
                {item.imagen_izquierda && (
                  <div className="relative min-h-[260px] sm:min-h-[420px] sm:h-full sm:col-span-2">
                    <Image
                      src={getStrapiMedia(item.imagen_izquierda.url)}
                      alt={
                        item.imagen_izquierda?.alternativeText ||
                        `Ilustración representativa: ${item.titulo || ""}`
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div
                  className={`w-full ${
                    item.imagen_izquierda && item.imagen_derecha
                      ? "sm:col-span-2"
                      : item.imagen_izquierda || item.imagen_derecha
                      ? "sm:col-span-4"
                      : "sm:col-span-6"
                  } flex flex-col items-start justify-center p-8 ${
                    item.modo_oscuro ? "modo-oscuro" : ""
                  }`}
                >
                  <ReactMarkdown>{item.contenido}</ReactMarkdown>
                </div>

                {item.imagen_derecha && (
                  <div className="relative min-h-[260px] sm:min-h-[420px] sm:h-full sm:col-span-2">
                    <Image
                      src={getStrapiMedia(item.imagen_derecha.url)}
                      alt={
                        item.imagen_derecha?.alternativeText ||
                        `Ilustración representativa: ${item.titulo || ""}`
                      }
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    );
  }

  return (
    <section aria-label="Sección de etapas de la vida">
      {tipo === "original" && (
        <div className="max-w-xl mx-auto flex flex-wrap justify-between items-start gap-4 mb-12">
          {contenido.map((item, idx) => {
            const tituloH2 = extraerH2Markdown(item.contenido);
            const isActive = activeIndex === idx;

            return (
              <div
                key={`num-${item?.id ?? idx}`}
                className="flex flex-col items-center text-center"
              >
                <span
                  className={`${stroke_text} ${
                    isActive ? "text-[#15428C]!" : ""
                  } [-webkit-text-stroke-color:#15428C] text-center text-[80px] sm:text-[120px]! leading-tight uppercase`}
                >
                  {idx + 1 < 10 ? "0" : ""}
                  {idx + 1}.
                </span>

                {tituloH2 && (
                  <span
                    className={`text-[20px] text-[#15428C] capitalize ${
                      isActive ? "font-bold" : "font-normal"
                    }`}
                  >
                    {tituloH2}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        autoHeight={true}
        navigation={true}
        autoplay={{
          delay: 4500,
          pauseOnMouseEnter: true,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        modules={[Navigation, Autoplay]}
        className="dobleFotoSwiper"
      >
        {contenido.map((item, idx) => (
          <SwiperSlide
            key={item?.id ?? idx}
            className={`${item.modo_oscuro ? "bg-[#15428C]" : ""} !h-auto`}
          >
            <div
              className={`grid grid-cols-1 ${
                tipo === "alternativo" ? "sm:grid-cols-6" : "sm:grid-cols-4"
              } mx-auto relative overflow-hidden z-2 w-full`}
            >
              <div
                className={`relative min-h-[260px] sm:min-h-[450px] sm:h-full ${
                  tipo === "alternativo" ? "sm:col-span-2" : ""
                }`}
              >
                {tipo === "alternativo" && (
                  <span
                    className={`${stroke_text} ${
                      item.modo_oscuro
                        ? "[-webkit-text-stroke-color:#ffffff]"
                        : "[-webkit-text-stroke-color:#15428C]"
                    } text-center text-[90px] sm:text-[210px]! leading-none uppercase absolute z-9 right-6 sm:right-20 top-8 sm:top-12`}
                  >
                    {idx + 1 < 10 ? "0" : ""}
                    {idx + 1}.
                  </span>
                )}

                {item.imagen_izquierda && (
                  <Image
                    src={getStrapiMedia(item.imagen_izquierda.url)}
                    alt={
                      item.imagen_izquierda?.alternativeText ||
                      `Ilustración representativa: ${item.titulo || ""}`
                    }
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>

              <div
                className={`w-full ${
                  tipo === "alternativo" ? "sm:col-span-3" : "sm:col-span-2"
                } flex flex-col items-start justify-center p-8 ${
                  item.modo_oscuro ? "modo-oscuro" : ""
                }`}
              >
                <ReactMarkdown>{item.contenido}</ReactMarkdown>
              </div>

              <div className="relative min-h-[260px] sm:min-h-[450px] sm:h-full">
                {item.imagen_derecha && (
                  <Image
                    src={getStrapiMedia(item.imagen_derecha.url)}
                    alt={
                      item.imagen_derecha?.alternativeText ||
                      `Ilustración representativa: ${item.titulo || ""}`
                    }
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default DobleFotoSwiper;