import { Suspense } from "react";
import { notFound } from "next/navigation";
import { fetchAPI } from "@/app/lib/strapi";
import { getStrapiMedia } from "@/app/lib/strapi-media";
import PaginaGenerica from "@/app/components/PaginaGenerica";
import Skeleton from "@/app/components/Skeleton";

export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.institutolala.com.mx";

async function getPaginaPorSlug(slugPath) {
  const response = await fetchAPI(
    `/paginas?populate[0]=imagen_principal&populate[1]=imagen_footer&populate[2]=imagen_movil`
  );
  const paginas = response?.data || [];

  return (
    paginas.find(
      (p) => (p?.slug || "").replace(/^\/+|\/+$/g, "") === slugPath
    ) || null
  );
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slugPath = (resolvedParams?.slug || []).join("/");
  if (!slugPath) return {};

  const pagina = await getPaginaPorSlug(slugPath);
  if (!pagina) {
    return { title: "Página no encontrada" };
  }

  const title = pagina?.titulo || pagina?.Titulo || "Instituto de Nutrición Lala";
  const description =
    pagina?.descripcion ||
    "Información oficial del Instituto de Nutrición Lala.";
  const ogImage = getStrapiMedia(pagina?.imagen_principal?.url);
  const canonicalUrl = `${SITE_URL}/paginas/${slugPath}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      locale: "es_MX",
      url: canonicalUrl,
      siteName: "Instituto de Nutrición Lala",
      title,
      description,
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: pagina?.imagen_principal?.width || 1200,
            height: pagina?.imagen_principal?.height || 630,
            alt: pagina?.imagen_principal?.alternativeText || title,
          },
        ],
      }),
    },
  };
}

async function ContenidoDinamico({ params }) {
  const resolvedParams = await params;
  const slugPath = (resolvedParams?.slug || []).join("/");

  if (!slugPath) {
    notFound();
  }

  const [pagina, responseMenu, responseSociales] = await Promise.all([
    getPaginaPorSlug(slugPath),
    fetchAPI("/item-menus"),
    fetchAPI("/redes-sociales"),
  ]);

  if (!pagina) {
    notFound();
  }

  return (
    <PaginaGenerica
      pagina={pagina}
      menuItems={responseMenu?.data || []}
      socialesItems={responseSociales?.data || []}
    />
  );
}

export default function PaginaCatchAll({ params }) {
  return (
    <main>
      <Suspense fallback={<Skeleton />}>
        <ContenidoDinamico params={params} />
      </Suspense>
    </main>
  );
}