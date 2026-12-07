import { parrafo_normal } from "../utils/CSS_clases"
import CustomLink from "./Auxiliares/CustomLinks"

const Breadcrumbs = ({ title, parent, url }) => {
    return (
        <div className="page_descripcion max-w-7xl mx-4 sm:mx-auto bg-white -mt-10 sm:-mt-34 py-4 px-6 relative z-2 sm:min-h-37.5">
            <nav aria-label="Breadcrumb">
                <ol className="flex flex-row items-center space-x-2">
                    <li className="leading-[12px]!">
                        <CustomLink href="/" className={`${parrafo_normal} leading-[12px]! text-[12px]! sm:text-[16px]! text-[#164190] uppercase`}>
                            Inicio
                        </CustomLink>
                    </li>
                    
                    <li><span className={`${parrafo_normal} text-[16px]! text-[#164190] `}>|</span></li>
                    
                    <li className="leading-[12px]!">
                        <CustomLink href={url} className={`${parrafo_normal} leading-[12px]! text-[12px]! sm:text-[16px]! text-[#164190] uppercase`}>
                            {parent}
                        </CustomLink>
                    </li>

                    <li><span className={`${parrafo_normal} text-[16px]! text-[#164190] `}>|</span></li>
                   
                    <li className="leading-[12px]!">
                        <span className={`${parrafo_normal} leading-[12px]! text-[12px]! sm:text-[16px]! text-[#164190] uppercase`} title={title}>
                            {title}
                        </span>
                    </li>
                </ol>
            </nav>
        </div>
    )
}
export default Breadcrumbs