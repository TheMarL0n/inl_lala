import PagesJumbotron from "@/app/components/PagesJumbotron";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import { Suspense } from "react";
import { fetchAPI } from "@/app/lib/strapi";
import Skeleton from "@/app/components/Skeleton";
import { getStrapiMedia } from "@/app/lib/strapi-media";
import CTAGenerico from "@/app/components/CTAGenerico";

export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://institutolala.com.mx";
const PAGE_SLUG = "reciente-en-nutricion";
const PAGE_PATH = `/paginas/${PAGE_SLUG}`;
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

// Ajusta el endpoint de Strapi si tu colección tiene otro nombre (ej. /reciente-en-nutricions o /articulos)
const STRAPI_COLLECTION_ENDPOINT = "/profesionales?populate[0]=imagen_principal";

export async function generateMetadata({ searchParams }) {
    const resolvedSearchParams = await searchParams;
    const hasFilter = Boolean(resolvedSearchParams?.criteria);

    const responseContenido = await fetchAPI(
        `/paginas?populate[0]=imagen_principal&populate[1]=imagen_footer`
    );
    const contenidoFromStrapi = responseContenido?.data || [];
    const data = contenidoFromStrapi.find((pagina) => pagina.slug === PAGE_SLUG);

    const title = data?.titulo || "Lo más reciente en nutrición";
    const description =
        data?.descripcion ||
        "Descubre las investigaciones, novedades y actualizaciones científicas más recientes en nutrición y salud.";
    const ogImage = getStrapiMedia(data?.imagen_principal?.url);

    return {
        title,
        description,
        alternates: {
            canonical: CANONICAL_URL,
        },
        robots: hasFilter
            ? { index: false, follow: true }
            : {
                index: true,
                follow: true,
                googleBot: {
                    index: true,
                    follow: true,
                    "max-snippet": -1,
                    "max-image-preview": "large",
                },
            },
        openGraph: {
            type: "website",
            locale: "es_MX",
            url: CANONICAL_URL,
            siteName: "Instituto de Nutrición Lala",
            title,
            description,
            ...(ogImage && {
                images: [
                    {
                        url: ogImage,
                        width: data?.imagen_principal?.width || 1200,
                        height: data?.imagen_principal?.height || 630,
                        alt: data?.imagen_principal?.alternativeText || title,
                    },
                ],
            }),
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            ...(ogImage && { images: [ogImage] }),
        },
    };
}

async function RecienteEnNutricionContent() {
    const [
        responseContenido,
        responseProfesionales,
        responseMenu,
        responseSociales,
    ] = await Promise.all([
        fetchAPI(`/paginas?populate[0]=imagen_principal&populate[1]=imagen_movil`),
        fetchAPI(STRAPI_COLLECTION_ENDPOINT),
        fetchAPI(`/item-menus`),
        fetchAPI(`/redes-sociales`),
    ]);

    const contenidoFromStrapi = responseContenido?.data || [];
    const allProfesionalesFromStrapi = responseProfesionales?.data || [];
    const menuItems = responseMenu?.data || [];
    const socialesItems = responseSociales?.data || [];
    const data = contenidoFromStrapi.find((pagina) => pagina.slug === PAGE_SLUG);

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "@id": `${CANONICAL_URL}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Inicio",
                        item: SITE_URL,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: data?.titulo || "Lo más reciente en nutrición",
                        item: CANONICAL_URL,
                    },
                ],
            },
            {
                "@type": "CollectionPage",
                "@id": `${CANONICAL_URL}#webpage`,
                url: CANONICAL_URL,
                name: data?.titulo || "Lo más reciente en nutrición",
                description:
                    data?.descripcion ||
                    "Descubre las investigaciones, novedades y actualizaciones científicas más recientes en nutrición y salud.",
                inLanguage: "es-MX",
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${SITE_URL}#website`,
                    name: "Instituto de Nutrición Lala",
                    url: SITE_URL,
                },
                publisher: {
                    "@type": "Organization",
                    name: "Instituto de Nutrición Lala",
                    url: SITE_URL,
                },
                breadcrumb: {
                    "@id": `${CANONICAL_URL}#breadcrumb`,
                },
                about: {
                    "@type": "Thing",
                    name: "Nutrición, ciencia de los alimentos y salud",
                },
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <Header menuI_tems={menuItems} socialesI_tems={socialesItems} />
            <PagesJumbotron
                titulo={data?.titulo}
                subtitulo={data?.subtitulo}
                background={data?.imagen_principal}
                background_movil={data?.imagen_movil}
                titulo_descripcion={data?.titulo_descripcion}
                descripcion={data?.descripcion}
            />

            <CTAGenerico notExplorer={true} array={allProfesionalesFromStrapi} parent={"profesionales"} />

            <Footer menuI_tems={menuItems} socialesI_tems={socialesItems} />
        </>
    );
}

export default function RecienteEnNutricion({ searchParams }) {
    return (
        <main>
            <Suspense fallback={<Skeleton />}>
                <RecienteEnNutricionContent searchParams={searchParams} />
            </Suspense>
        </main>
    );
}