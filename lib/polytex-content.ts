// ─────────────────────────────────────────────────────────────────────────────
// Contenido de la landing /polytex — dispensadores automáticos de uniformes y
// ropa de trabajo Polytex, con trazabilidad RFID, comercializados por JEREN
// para Latinoamérica.
//
// FUENTE ÚNICA DE VERDAD del copy. Todo lo que se dice del producto sale del
// sitio del fabricante (polytex-technologies.com/es/, leído el 22/12/2026) y de
// `docs/ads/expertos/polytex_datos.md`. Reglas:
//   · Las cifras (instalaciones, capacidades) son del fabricante: siempre con
//     su aclaración. El fabricante no publica porcentajes de ahorro: no se
//     inventan.
//   · NO se dice "representante oficial" ni "distribuidor autorizado": la
//     vigencia y el alcance del acuerdo con Polytex están sin confirmar
//     (pendiente de Ariel, 22/12/2026). Se dice lo que JEREN hace: comercializa,
//     instala y da soporte.
//   · Único cliente que se nombra: Tenaris Siderca (OK de Ariel, 29/12/2026). Se dice solo lo que
//     está en los mails de dic 2019 – ene 2020: compró a JEREN un dispensador Polytex D300 para su
//     planta de Campana. No se afirma que esté instalado ni en operación (no hay constancia).
//   · Trato de usted, como /cimat: la campaña es para toda Latinoamérica.
// ─────────────────────────────────────────────────────────────────────────────

export const CANONICAL = "https://www.jeren.com/polytex"
export const FORM_ANCHOR = "#solicitar"
export const CTA_LABEL = "Solicitar más información"

/** Mismo WhatsApp comercial que las líneas CIMAT y CribMaster (Fabián Naveira). */
export const WHATSAPP_NUMERO = "5491141571427"
export const WHATSAPP_MENSAJE = "Hola, consulto por los dispensadores de uniformes Polytex"
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`

export const EMAIL = "info@jeren.com"
export const TELEFONO = "(+5411) 4788-0566"
export const TELEFONO_HREF = "tel:+541147880566"
export const SITIO_FABRICANTE = "https://polytex-technologies.com/es/"

export const seo = {
  title: "Dispensador automático de uniformes y ropa de trabajo con RFID | Polytex · JEREN",
  description:
    "Dispensadores automáticos de uniformes y ropa de trabajo Polytex, unidades de retorno y trazabilidad RFID de prendas para hospitales, industria, hoteles y lavanderías industriales. Relevamiento, instalación y soporte de JEREN para Latinoamérica.",
  keywords: [
    "dispensador de uniformes",
    "dispensador automático de ropa de trabajo",
    "control de uniformes",
    "gestión de ropa hospitalaria",
    "RFID textil",
    "RFID lavandería",
    "trazabilidad de prendas",
    "Polytex",
  ],
}

export const headerNav = [
  { label: "Inicio", href: "#top" },
  { label: "Cómo funciona", href: "#caso" },
  { label: "Qué resuelve", href: "#resuelve" },
  { label: "Soluciones", href: "#soluciones" },
  { label: "Dónde aplica", href: "#aplica" },
]

// ── 1. Hero ──────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Polytex · Uniformes y ropa de trabajo · Trazabilidad RFID",
  h1: "Dispensador automático de uniformes: cada prenda entregada y devuelta, con registro.",
  subtitle:
    "Los dispensadores Polytex entregan uniformes y ropa de trabajo las 24 horas a personal identificado con su tarjeta, y las unidades de retorno reciben la ropa usada. Cada prenda lleva una etiqueta RFID: el sistema sabe quién la retiró, cuándo la devolvió y cuántos lavados tiene.",
  bullets: [
    "Entrega 24/7 sin personal en la ropería: el usuario se identifica y retira su prenda.",
    "Control de uniformes por persona, con trazabilidad RFID de cada prenda.",
    "Relevamiento, instalación y soporte de JEREN, en español, para Latinoamérica.",
  ],
  microcopy:
    "Cuéntenos cómo entrega hoy los uniformes. Le proponemos la configuración y una demostración, sin cargo.",
  image: {
    src: "/images/brands/polytex/d300-pro.png",
    alt: "Dispensador automático de uniformes Polytex D300 PRO, con pantalla táctil y lector de tarjetas",
    width: 594,
    height: 496,
    caption: "Polytex D300 PRO · dispensador automático de ropa de trabajo",
  },
}

export const trustBar = [
  { fuente: "JEREN", value: "40+ años", label: "comercializando, instalando y dando soporte a equipamiento industrial" },
  { fuente: "Polytex", value: "6.000+", label: "instalaciones en todo el mundo, según el fabricante" },
  { fuente: "En Argentina", value: "Tenaris Siderca", label: "compró a JEREN un dispensador Polytex D300 para su planta de Campana" },
]

// ── 2. Cómo funciona (cifras del fabricante) ─────────────────────────────────

export const caso = {
  eyebrow: "Cómo funciona",
  title: "La persona pasa su tarjeta, retira su prenda y devuelve la prenda usada en la unidad de retorno",
  stats: [
    { value: "24/7", label: "entrega en autoservicio, sin depender del horario de la ropería" },
    { value: "1.200", label: "prendas en un solo dispensador D300 PRO; 600 en el D200 PRO" },
    { value: "RFID", label: "en cada prenda: quién la tiene, cuándo volvió y cuántos lavados lleva" },
    { value: "6.000+", label: "instalaciones de Polytex en el mundo, en más de 20 años" },
  ],
  aclaracion: "Capacidades y cantidad de instalaciones según publicación del fabricante; la capacidad varía con el tipo de prenda.",
}

// ── 3. Qué resuelve ──────────────────────────────────────────────────────────

export type ResuelveIcon = "persona" | "stock" | "sitio" | "tablero"

export const resuelve = {
  eyebrow: "Qué resuelve en la operación",
  title: "Menos prendas perdidas, menos compras de reposición y ropa limpia disponible en cada turno",
  cards: [
    {
      icon: "persona" as ResuelveIcon,
      numero: "01",
      title: "Cada prenda con responsable",
      body: "El retiro y la devolución quedan registrados por persona. Se termina el acopio en los casilleros y se sabe qué prendas no volvieron.",
    },
    {
      icon: "stock" as ResuelveIcon,
      numero: "02",
      title: "Stock justo, no de más",
      body: "Con el inventario a la vista se compra y se lava lo que hace falta.",
    },
    {
      icon: "sitio" as ResuelveIcon,
      numero: "03",
      title: "Ropa limpia en el punto de uso",
      body: "El dispensador se instala junto al vestuario o al ingreso del área: el personal retira su ropa en cualquier turno, sin esperar a que abra la ropería.",
    },
    {
      icon: "tablero" as ResuelveIcon,
      numero: "04",
      title: "Higiene y cumplimiento demostrables",
      body: "El registro de cada prenda y de sus ciclos de lavado respalda las auditorías de higiene en salud, alimentos, farmacéutica y salas limpias.",
    },
  ],
}

// ── 4. Soluciones ────────────────────────────────────────────────────────────

export const soluciones = {
  eyebrow: "Soluciones Polytex",
  title: "Del dispensador al tablero: el circuito completo de la prenda",
  lead:
    "El sistema combina unidades de entrega y de retorno con etiquetas RFID y un mismo software. Se dimensiona por cantidad de usuarios, prendas por persona y frecuencia de cambio.",
  items: [
    {
      categoria: "Dispensadores automáticos",
      modelos: "D200 · D300 · D200 PRO · D300 PRO",
      body: "Dispensador de uniformes y ropa de trabajo con identificación por tarjeta. Entrega las prendas a cada usuario identificado, las 24 horas.",
    },
    {
      categoria: "Unidades de retorno",
      modelos: "R110 · R210 · R310 PRO",
      body: "Reciben la ropa usada y leen su etiqueta RFID: la devolución queda registrada por persona.",
    },
    {
      categoria: "Trazabilidad RFID de prendas",
      modelos: "Etiquetas HF y UHF",
      body: "RFID textil cosido o sellado en la prenda. Registra cada movimiento y la cantidad de lavados.",
    },
    {
      categoria: "Ropa plana",
      modelos: "Cabina de lectura · armarios inteligentes",
      body: "Control de sábanas, toallas y mantelería con lectura masiva RFID, para hospitales, hoteles y lavanderías.",
    },
    {
      categoria: "Software de gestión",
      modelos: "Total Care Manager",
      body: "Plataforma en la nube con tablero, informes de uso, inventario y costos, alertas, y conexión con el ERP o con el sistema de la lavandería.",
    },
  ],
}

// ── 5. Dónde aplica ──────────────────────────────────────────────────────────

export const aplica = {
  eyebrow: "Dónde aplica",
  title: "Para toda operación donde el uniforme se entrega, se lava y vuelve",
  items: [
    "Hospitales y clínicas: ambos y ropa quirúrgica",
    "Lavanderías industriales y alquiler de ropa",
    "Industria alimenticia y farmacéutica",
    "Salas limpias y electrónica",
    "Plantas industriales con vestuario",
    "Hoteles y gimnasios: uniformes y toallas",
  ],
}

// ── 6. JEREN ─────────────────────────────────────────────────────────────────

export const jeren = {
  eyebrow: "Quién lo instala y lo mantiene",
  title: "Polytex con relevamiento, instalación y soporte de JEREN",
  paragraphs: [
    "JEREN SRL comercializa, instala y da soporte a equipamiento industrial desde hace más de 40 años, con oficinas en la Ciudad de Buenos Aires y atención en español para toda Latinoamérica.",
    "Relevamos la operación, proponemos la configuración de dispensadores, retornos y etiquetas, y acompañamos la puesta en marcha y la integración con sus sistemas.",
  ],
  antecedente: {
    eyebrow: "Antecedente en Argentina",
    texto: "Tenaris Siderca compró a JEREN un dispensador automático de uniformes Polytex D300 para su planta de Campana, Buenos Aires.",
  },
}

// ── 7. Formulario y cierre ───────────────────────────────────────────────────

export const ctaFinal = {
  eyebrow: "Demostración o propuesta",
  title: "Consúltenos por una demostración o una propuesta para su operación",
  body: "Cuéntenos cuántas personas usan uniforme, cuántas prendas tiene cada una y si la lavandería es propia o tercerizada. Un especialista de JEREN le responde con la configuración sugerida y los próximos pasos.",
}

/** Países del formulario: el código ISO sirve para normalizar el teléfono (components/cimat/user-data.ts). */
export { PAISES, type PaisValue } from "@/lib/cimat-content"

export const formulario = {
  ayudaOperacion:
    "Por ejemplo: cuántas personas usan uniforme, cuántas prendas por persona, cuántos sitios, y si la lavandería es propia o tercerizada.",
  placeholderOperacion: "Opcional: cuántas personas usan uniforme, cuántos sitios, lavandería propia o tercerizada.",
  privacidad: "Usamos sus datos solo para responder esta consulta.",
  respuesta: "Le respondemos el día hábil siguiente por email o WhatsApp.",
  confirmacion:
    "Gracias. Recibimos su consulta. Un especialista de JEREN se va a contactar para relevar su operación y coordinar la demostración.",
}

export const stickyBar = {
  titulo: "Polytex",
  texto: "relevamiento, instalación y soporte de JEREN.",
  whatsappAria: "Escribirnos por WhatsApp sobre Polytex",
}

export const footer = {
  descripcion:
    "JEREN SRL comercializa, instala y da soporte a los dispensadores automáticos de uniformes, las unidades de retorno y la trazabilidad RFID de prendas de Polytex.",
  legal:
    "Polytex es una marca de Polytex Ltd. Capacidades y cifras según publicación del fabricante. Imágenes: Polytex.",
  sedes: [
    {
      ciudad: "Buenos Aires",
      razon: "JEREN SRL",
      lineas: ["Av. Juramento 2089, Piso 4° oficina 405", "(C1428DNG) C.A.B.A."],
      mapsUrl: "https://maps.google.com/?q=Av.+Juramento+2089,+Buenos+Aires,+Argentina",
    },
    {
      ciudad: "Río Grande",
      razon: "Tecnomaq SRL",
      lineas: ["Padre Forgacs 1411", "(CP 9420) Tierra del Fuego"],
      mapsUrl:
        "https://maps.google.com/?q=Padre+Forgacs+1411,+R%C3%ADo+Grande,+Tierra+del+Fuego,+Argentina",
    },
    {
      ciudad: "Ushuaia",
      razon: "Tecnomaq SRL",
      lineas: ["Paseo de la Plaza 2065", "(CP 9410) Tierra del Fuego"],
      mapsUrl:
        "https://maps.google.com/?q=Paseo+de+la+Plaza+2065,+Ushuaia,+Tierra+del+Fuego,+Argentina",
    },
  ],
}
