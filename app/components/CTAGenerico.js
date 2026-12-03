import { BlueButton, parrafo_normal } from "../utils/CSS_clases";
import CustomLink from "./Auxiliares/CustomLinks";

const CTAGenerico = ({ array, parent }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <h2 className="text-white text-[30px] sm:text-[50px] leading-[30px] sm:leading-[80px] ml-auto uppercase font-[600] py-2 w-fit font-black! text-[#15428C]! text-[28px]! m-0! capitalize!">Temas relacionados:</h2>
      {array.map((item, idx) => (
              <div
                key={idx}
                className="border-b border-[#164190] py-8 gap-4 grid grid-cols-3 sm:grid-cols-4 items-center"
              >
                <div className="col-span-2 sm:col-span-3">
                  <h3>
                    <CustomLink
                      href={`/paginas/${parent}/${item.slug}`}
                      className={`${parrafo_normal} text-[#164190] font-bold`}
                    >
                      {item.titulo_linea_1} {item.titulo_linea_2}
                    </CustomLink>
                  </h3>
                  <p className={`${parrafo_normal} text-[#164190]`}>
                    {item.descripcion}
                  </p>
                </div>
                <CustomLink
                  href={`/paginas/${parent}/${item.slug}`}
                  className={`${BlueButton} w-fit ml-auto`}
                >
                  Ver más
                  <span className="sr-only">{item.descripcion}</span>
                </CustomLink>
              </div>
            ))
        }
    </div>
  );
};
export default CTAGenerico
