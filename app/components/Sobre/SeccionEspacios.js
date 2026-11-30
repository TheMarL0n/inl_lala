"use client";
import { encabezado_h3 } from "@/app/utils/CSS_clases";
import { motion, MotionConfig } from "framer-motion";
import SomosSwiper from "../Swipers/SomosSwiper";

const EASE_OUT = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const SeccionEspacios = ({ contenido }) => {
  if (!Array.isArray(contenido) || contenido.length === 0) {
    return null;
  }

  return (
    <div className="py-20">
      <div className="w-full sm:w-5xl mx-auto pb-20 px-4">
        <h2>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className={`inline-block ${encabezado_h3} text-white bg-[#164190] text-[46px]`}
            >
              Tres espacios
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
              className={`inline-block ${encabezado_h3} ml-6 sm:ml-20 text-white bg-[#164190] leading-20! text-[70px]!`}
            >
              de impacto
            </motion.span>
          </h2>
      </div>

      <SomosSwiper contenido={contenido} tipo={"destacado"} />
      
    </div>
  );
};

export default SeccionEspacios;