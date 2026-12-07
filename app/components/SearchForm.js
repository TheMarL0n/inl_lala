'use client'
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { BlueButton } from "../utils/CSS_clases"

const SearchForm = () => {
    const [showOnMobile, setShowOnMobile] = useState(false);
    const [criteria, setCriteria] = useState("");
    const containerRef = useRef(null);
    const router = useRouter();

    const handleShow = () => {
        setShowOnMobile(prev => !prev);
    };

    useEffect(() => {
        if (!showOnMobile) return;

        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setShowOnMobile(false);
            }
        };

        const handleScroll = () => {
            setShowOnMobile(false);
        };

        // Usamos pointerdown para cubrir mouse y touch de forma uniforme en móvil
        document.addEventListener("pointerdown", handleClickOutside);
        // passive: true mejora el rendimiento del scroll en dispositivos móviles
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            document.removeEventListener("pointerdown", handleClickOutside);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [showOnMobile]);

    const handleSearch = (e) => {
        e.preventDefault();

        const trimmedCriteria = criteria.trim();
        if (!trimmedCriteria) return;

        const encodedCriteria = encodeURIComponent(trimmedCriteria);
        router.push(`/buscar?criteria=${encodedCriteria}`);
        setShowOnMobile(false);
    };

    return (
        <div ref={containerRef}>
            <form
                onSubmit={handleSearch}
                className={`${showOnMobile ? "flex absolute left-0 top-20 z-50 w-full px-6 bg-white/90 backdrop-blur-md py-4 shadow-md" : "sm:flex hidden"} items-center gap-6`}
            >
                <input
                    type="text"
                    name="criteria"
                    value={criteria}
                    onChange={(e) => setCriteria(e.target.value)}
                    placeholder="¿Qué estás buscando?"
                    className="border-[#164190] bg-white/70 border py-2 px-4 h-11.5 w-full sm:w-86.25 focus:outline-0 text-[#164190] text-[18px] font-[500] placeholder:text-[#164190] placeholder:text-[18px] placeholder:italic placeholder:font-[500]"
                />
                <button type="submit" className={`${BlueButton} text-[14px]! sm:text-[18px]!`}>Buscar</button>
            </form>
            <button
                type="button"
                onClick={handleShow}
                className={`${BlueButton} sm:hidden block text-[14px]! sm:text-[18px]! h-8! sm:h-11.5!`}
            >
                Buscar
            </button>
        </div>
    );
};

export default SearchForm;