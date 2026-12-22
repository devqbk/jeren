import type { Metadata } from "next"
import { CimatTokens } from "@/components/cimat/ui"
import { StickyCta, WhatsappFlotante } from "@/components/polytex/cliente"
import { PolytexFooter, PolytexHeader } from "@/components/polytex/layout"
import {
  AplicaSection,
  CasoSection,
  CtaFinalSection,
  HeroSection,
  ResuelveSection,
  SolucionesSection,
} from "@/components/polytex/secciones"
import { PolytexTokens } from "@/components/polytex/tokens"
import { CANONICAL, EMAIL, SITIO_FABRICANTE, TELEFONO, hero, seo } from "@/lib/polytex-content"

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: CANONICAL,
    siteName: "Jeren SRL",
    title: seo.title,
    description: seo.description,
    images: [{ url: hero.image.src, width: hero.image.width, height: hero.image.height, alt: hero.image.alt }],
  },
  // Noindex hasta que Ariel confirme la vigencia y el alcance del acuerdo con Polytex (22/12/2026).
  // Los anuncios funcionan igual; al confirmar: index true y sumar /polytex a app/sitemap.ts.
  robots: { index: false, follow: false },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${CANONICAL}#jeren`,
      name: "JEREN SRL",
      url: "https://www.jeren.com",
      email: EMAIL,
      telephone: TELEFONO,
      areaServed: "Latinoamérica",
      description:
        "JEREN SRL comercializa, instala y da soporte a los dispensadores automáticos de uniformes y la trazabilidad RFID de prendas de Polytex.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Juramento 2089, Piso 4° oficina 405",
        postalCode: "C1428DNG",
        addressLocality: "Ciudad Autónoma de Buenos Aires",
        addressCountry: "AR",
      },
    },
    {
      "@type": "Product",
      "@id": `${CANONICAL}#producto`,
      name: "Dispensadores automáticos de uniformes y ropa de trabajo Polytex",
      description: seo.description,
      brand: { "@type": "Brand", name: "Polytex", url: SITIO_FABRICANTE },
      manufacturer: { "@type": "Organization", name: "Polytex Ltd." },
      category: "Gestión de uniformes y ropa de trabajo",
      url: CANONICAL,
      image: `https://www.jeren.com${hero.image.src}`,
    },
  ],
}

export default function PolytexPage() {
  return (
    <div data-cimat data-polytex className="min-h-screen antialiased">
      <CimatTokens />
      <PolytexTokens />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PolytexHeader />

      <main>
        <HeroSection />
        <CasoSection />
        <ResuelveSection />
        <SolucionesSection />
        <AplicaSection />
        <CtaFinalSection />
      </main>

      <PolytexFooter />
      <StickyCta />
      <WhatsappFlotante />
    </div>
  )
}
