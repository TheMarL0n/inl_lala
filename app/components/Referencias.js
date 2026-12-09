"use client";
import { useState, useSyncExternalStore } from "react";
import { encabezado_h2 } from "@/app/utils/CSS_clases";
import { ChevronDown } from "@/app/utils/SVG_Icons";
import ReactMarkdown from "react-markdown";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const Referencias = ({ contenido }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isClient = useIsClient();

  return (
    <section className="seccion-referencias px-4 py-10 sm:pb-10 ">
      <div className="max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between gap-2 cursor-pointer text-left focus:outline-none w-full group"
        >
          <h2
            className={`${encabezado_h2} font-black! text-[#15428C]! text-[28px]! m-0! capitalize!`}
          >
            Referencias:
          </h2>
          <ChevronDown
            className={`transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`}
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden text-[#15428C]!">
            {isClient && contenido ? (
              <ReactMarkdown
                components={{
                  a: ({ node, ref, href, children, ...props }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80 break-all"
                      {...props}
                    >
                      {children}
                    </a>
                  ),
                  ul: ({ node, ref, children, ...props }) => (
                    <ul
                      className="list-disc pl-5 space-y-2 text-sm sm:text-base"
                      {...props}
                    >
                      {children}
                    </ul>
                  ),
                }}
              >
                {contenido}
              </ReactMarkdown>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Referencias;