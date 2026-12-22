// ─────────────────────────────────────────────────────────────────────────────
// Contenido de la landing /cimat — balanceadoras industriales CIMAT en Argentina
//
// FUENTE ÚNICA DE VERDAD del copy y de los datos de la página.
// Reglas duras (ver BRIEF_LANDING.md):
//   · Ninguna cifra, caso, testimonio, precio ni certificación puede inventarse.
//   · Países: 59 (dato del brochure oficial impreso), NO "90+".
//   · Antigüedad de CIMAT: "desde 1987", nunca una cantidad de años calculada.
//   · Ascential Technologies: 70+ años.
//   · Unidad de medición: ROTORTEST (nomenclatura del catálogo curado en español).
//     TODO (JEREN): confirmar con fábrica si es ROTORTEST o ROTOTEST.
//   · Resguardos: ISO 21940-23:2012 (nunca ISO 7475).
//   · ISO 1940-1 solo se nombra al explicar la renumeración a ISO 21940.
//   · Terminología rioplatense: "balanceadora" / "balanceo".
// ─────────────────────────────────────────────────────────────────────────────

// ── Tipos ────────────────────────────────────────────────────────────────────

export interface CtaLink {
  label: string
  href: string
  external?: boolean
}

export interface MicroProof {
  value: string
  label: string
}

export type ProblemIcon =
  | "vibration"
  | "downtime"
  | "grade"
  | "calibration"
  | "turbo"
  | "tooling"

export interface ProblemCard {
  icon: ProblemIcon
  title: string
  body: string
}

export interface LandingImage {
  src: string
  alt: string
  width: number
  height: number
  /** Epigrafe tecnico. En industrial una foto sin epigrafe pierde valor de prueba. */
  caption?: string
}

export interface ProductLine {
  id: string
  eyebrow: string
  title: string
  claim: string
  body: string
  /** Rango principal, en una línea. El detalle vive en /cimat/especificaciones. */
  rango: string
  /** Dos beneficios operativos. No más: la tarjeta tiene que poder escanearse. */
  beneficios: string[]
  image: LandingImage
  specs: { label: string; value: string }[]
  cta: CtaLink
}

export interface SpecColumn {
  key: string
  label: string
}

export interface SpecRow {
  line: string
  family: string
  cells: Record<string, string>
}

export interface GradeRow {
  grade: string
  application: string
  sector: string
}

export interface IndustryCard {
  id: string
  name: string
  rotors: string
  lines: string
}

export type SupportIcon =
  | "engineering"
  | "customs"
  | "parts"
  | "training"
  | "warranty"
  | "calibration"

export interface SupportBlock {
  icon: SupportIcon
  title: string
  body: string
  /** Si está, el bloque lleva su propio CTA al formulario con este interés. */
  interes?: InteresValue
}

export interface FaqItem {
  question: string
  answer: string
}

// ── Constantes de contacto y destinos ────────────────────────────────────────

/** WhatsApp comercial de la línea CIMAT: +54 9 11 4157-1427. */
export const WHATSAPP_NUMERO = "5491141571427"
export const WHATSAPP_MENSAJE = "Hola, consulto por balanceadoras CIMAT"
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
  WHATSAPP_MENSAJE,
)}`

export const CATALOGO_PDF_URL = "/catalogos/cimat-balanceadoras.pdf"

export const EMAIL = "info@jeren.com"
export const TELEFONO = "(+5411) 4788-0566"
export const TELEFONO_HREF = "tel:+541147880566"

/**
 * CTA unico de todo el ecosistema: "Solicitar más información".
 *
 * Antes habia siete copys distintos apuntando al catalogo externo. El objetivo
 * de conversion ahora es uno solo — el formulario de esta misma pagina — y cada
 * CTA contextual solo cambia el `interes` que deja preseleccionado.
 *
 * WhatsApp y la descarga del catalogo quedan como canales secundarios: nunca
 * con el mismo peso visual que el CTA principal.
 */
export const CTA_LABEL = "Solicitar más información"
export const FORM_ANCHOR = "#solicitar"

/** Opciones del campo "¿Qué información necesita?" del formulario. */
export const INTERESES = [
  { value: "nueva-balanceadora", label: "Necesito una nueva balanceadora" },
  { value: "modernizacion", label: "Necesito modernizar la electrónica de una balanceadora existente" },
  { value: "inspeccion-calibracion", label: "Necesito calibrar o inspeccionar una máquina existente" },
  { value: "balanceo-de-campo", label: "Necesito equipamiento para balancear en sitio" },
  { value: "automatizacion", label: "Necesito automatizar el balanceo dentro de una línea" },
  { value: "consulta-tecnica", label: "Necesito información técnica o ayuda para especificar" },
] as const

export type InteresValue = (typeof INTERESES)[number]["value"]

/**
 * Opciones del campo "País" del formulario. El código es el ISO 3166-1 alfa-2;
 * `components/cimat/user-data.ts` lo usa para normalizar el teléfono al
 * prefijo internacional que corresponde.
 */
export const PAISES = [
  { value: "AR", label: "Argentina" },
  { value: "CL", label: "Chile" },
  { value: "UY", label: "Uruguay" },
  { value: "PY", label: "Paraguay" },
  { value: "CO", label: "Colombia" },
  { value: "PE", label: "Perú" },
  { value: "MX", label: "México" },
  { value: "EC", label: "Ecuador" },
  { value: "BO", label: "Bolivia" },
  { value: "VE", label: "Venezuela" },
  { value: "GT", label: "Guatemala" },
  { value: "HN", label: "Honduras" },
  { value: "SV", label: "El Salvador" },
  { value: "NI", label: "Nicaragua" },
  { value: "CR", label: "Costa Rica" },
  { value: "PA", label: "Panamá" },
  { value: "DO", label: "República Dominicana" },
  { value: "PR", label: "Puerto Rico" },
  { value: "OT", label: "Otro" },
] as const

export type PaisValue = (typeof PAISES)[number]["value"]

export const cta: Record<string, CtaLink> = {
  whatsapp: { label: "WhatsApp", href: WHATSAPP_URL, external: true },
  catalogoPdf: { label: "Descargar el catálogo técnico (PDF)", href: CATALOGO_PDF_URL },
}

/** Copy de la barra persistente de conversión. */
export const stickyBar = {
  titulo: "Balanceadoras CIMAT",
  texto: "representación, importación y soporte desde Argentina.",
  whatsappAria: "Escribirnos por WhatsApp sobre balanceadoras CIMAT",
}

/**
 * Navegación breve del header. Sin menú al resto de jeren.com.
 *
 * El orden sigue el de la página, así el scroll siempre baja: Inicio →
 * Soluciones → Soporte → Preguntas. Las dos últimas salen de la landing y van
 * al final, separadas, para que no corten esa secuencia.
 */
export const headerNav = [
  { label: "Inicio", href: "#top" },
  { label: "Soluciones", href: "#lineas" },
  { label: "Soporte", href: "#soporte" },
  { label: "Preguntas", href: "#faq" },
  { label: "Aplicaciones", href: "/cimat/aplicaciones", externa: true },
  { label: "Recursos", href: "/cimat/especificaciones", externa: true },
]

// ── 1. Hero ──────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Representante oficial de CIMAT en Argentina",
  h1: "Balanceadoras industriales CIMAT con soporte local desde Argentina",
  subtitle:
    "Reduzca vibraciones, paradas y retrabajos con una balanceadora industrial configurada para su rotor. Cada máquina de balanceo dinámico y estático —la balanceadora dinámica o equilibradora, la balanceadora de rotores horizontal o vertical, la de turbos— se elige por la aplicación, no de una lista. JEREN se ocupa de la ingeniería de aplicación, la importación, la puesta en marcha, la capacitación y el soporte, desde Argentina y para toda la región.",
  resumenTecnico:
    "Balanceo estático y dinámico (equilibrado dinámico) · 5 kg a 20 toneladas · ISO 21940 · Verificación ISO 2953",
  /** Tres argumentos antes del pedido de datos. Mismos datos que el resumen técnico. */
  bullets: [
    "Rotores de 5 kg a 20 toneladas, con balanceo estático y dinámico (equilibrado dinámico).",
    "Grados según ISO 21940-11 y verificación de la máquina según ISO 2953.",
    "Puesta en marcha y capacitación del personal en su planta, con soporte desde Argentina.",
  ],
  /** CTA del hero en mobile: ancla al formulario, que en mobile queda más abajo. */
  ctaMobile: CTA_LABEL,
  // Dos líneas, no tres: medido el 28/10/2026 en 896 px de alto, el botón del
  // formulario quedaba 7 px bajo el pliegue con el texto largo.
  microcopy:
    "Indíquenos qué necesita balancear. Un especialista le indica la línea y la configuración adecuadas, sin cargo.",
  image: {
    src: "/images/cimat/hero-balanceadora-horizontal-rodillo.webp",
    alt: "Balanceadora horizontal CIMAT de gran porte con un rodillo cilíndrico montado entre los soportes de la bancada",
    width: 2000,
    height: 1150,
    caption: "Horizontal de gran porte — rodillo cilíndrico montado entre soportes",
  } as LandingImage,
}

/**
 * Galería del hero. La primera es la que se precarga (es el LCP); el resto rota
 * para que se vea que la línea no es una sola máquina.
 */
export const heroGaleria: LandingImage[] = [
  hero.image,
  {
    src: "/images/cimat/linea-horizontal-universal-bancada.webp",
    alt: "Balanceadora horizontal universal CIMAT sobre bancada larga, con un tambor de gran diámetro montado entre soportes",
    width: 1167,
    height: 785,
    caption: "Horizontal universal — rotores con muñones, de 5 kg a 20 toneladas",
  },
  {
    src: "/images/cimat/linea-vertical-impulsores-discos.webp",
    alt: "Balanceadora CIMAT de eje vertical con un rotor tipo disco montado sobre la mesa",
    width: 1400,
    height: 1652,
    caption: "Vertical — discos, impulsores y rodetes sin muñones",
  },
  {
    src: "/images/cimat/linea-automatica-en-linea-produccion.webp",
    alt: "Celda automática de balanceo CIMAT integrada a una cinta transportadora",
    width: 901,
    height: 918,
    caption: "Celda automática — balanceo integrado a la línea de producción",
  },
  {
    src: "/images/cimat/reserva-celda-robotizada.webp",
    alt: "Celda de balanceo CIMAT con robot de carga y descarga junto a un rack de piezas",
    width: 1400,
    height: 1064,
    caption: "Celda robotizada — carga y descarga automática",
  },
]

/**
 * Barra de confianza. Cada dato lleva su atribucion explicita para que nadie
 * confunda los 40 años de JEREN con la antiguedad de CIMAT.
 */
export const trustBar = [
  { fuente: "JEREN", value: "40+ años", label: "representando maquinaria industrial en Argentina" },
  { fuente: "CIMAT", value: "59 países", label: "con máquinas de la fábrica en operación" },
  { fuente: "Desde Argentina", value: "3 sedes", label: "ingeniería, puesta en marcha y soporte para la región" },
]

// ── 2. Reconocimiento de problema ────────────────────────────────────────────

export const problemas = {
  eyebrow: "Reconocimiento de problema",
  title: "¿Alguna de estas situaciones está afectando su operación?",
  cards: [
    {
      icon: "vibration",
      title: "El rotor vuelve a vibrar a los tres meses",
      body: "Se cambiaron bujes, rodamientos y sellos, se alineó el conjunto, pero la vibración volvió. Si el desbalance dinámico del rotor —y no solo el estático— no fue corregido, las fuerzas centrífugas y los momentos que genera siguen actuando sobre el eje, los bujes, los rodamientos y la máquina en cada revolución.",
    },
    {
      icon: "downtime",
      title: "Paradas y demoras por tercerizar",
      body: "El rotor sale de planta, espera turno en un taller externo y vuelve sin un certificado presentable. Lo que se paga no es solamente el servicio: son los días de línea detenida.",
    },
    {
      icon: "grade",
      title: "El grado exigido no se puede certificar",
      body: "El OEM o el pliego exige G2,5 en un rotor de turbocompresor o G6,3 en un impulsor, y el equipo actual no puede demostrar que lo alcanza. Sin ese número, el trabajo no se certifica.",
    },
    {
      icon: "calibration",
      title: "La balanceadora instalada no tiene soporte",
      body: "Una máquina descalibrada emite certificados que no valen. La fábrica inspecciona y calibra balanceadoras según ISO 21940-21:2012, con certificado; en Argentina, JEREN deriva hoy esa consulta a fábrica caso por caso.",
    },
    {
      icon: "turbo",
      title: "El turbo vuelve del cliente silbando",
      body: "El conjunto central se armó con piezas dentro de tolerancia, pero el eje gira a más de cien mil revoluciones por minuto: a esa velocidad, un desbalance residual que en otro rotor sería despreciable se traduce en ruido, consumo de aceite y devolución en garantía.",
    },
    {
      icon: "tooling",
      title: "Cada rotor distinto obliga a un armado nuevo",
      body: "Sin los adaptadores y mandriles correctos, montar cada pieza lleva más tiempo que medirla, y el propio montaje introduce error. El utillaje define tanto el tiempo de ciclo como la repetibilidad del resultado.",
    },
  ] as ProblemCard[],
}

/**
 * Selector de necesidad. Cada opcion lleva al mismo formulario y deja
 * preseleccionado el interes, para que el lead llegue con contexto.
 */
export const selector = {
  eyebrow: "Por dónde empezar",
  title: "¿Qué necesita resolver?",
  intro:
    "Seleccione la situación más parecida a la suya. Todas llevan al mismo formulario, con la necesidad ya cargada.",
  opciones: [
    {
      interes: "nueva-balanceadora",
      title: "Comprar una balanceadora",
      body: "Rotores con muñones, discos e impulsores, cigüeñales, cardanes o wheelsets ferroviarios.",
      href: "#lineas",
    },
    {
      interes: "modernizacion",
      title: "Modernizar la que tengo",
      body: "Retrofit con ROTORTEST: se conserva la mecánica y se reemplaza la electrónica de medición, también en máquinas de otras marcas.",
      href: "/cimat/retrofit-de-balanceadoras",
    },
    {
      interes: "inspeccion-calibracion",
      title: "Calibrar o inspeccionar la que tengo",
      body: "La fábrica calibra según ISO 21940-21:2012, con certificado. Hoy derivamos la consulta a CIMAT caso por caso.",
      href: "#soporte",
    },
    {
      interes: "balanceo-de-campo",
      title: "Equipar a mi gente para balancear en sitio",
      body: "La portátil SmaRT mide y corrige con el rotor montado, con evaluación según DIN ISO 10816-3.",
      href: "#lineas",
    },
    {
      interes: "automatizacion",
      title: "Automatizar el balanceo en línea",
      body: "Celdas con corrección NC, trazabilidad por código de barras e integración con el ERP.",
      href: "#lineas",
    },
    {
      interes: "consulta-tecnica",
      title: "Ayuda para especificar",
      body: "Qué grado G corresponde a cada aplicación y qué configuración lo alcanza.",
      href: "/cimat/normas-y-grados",
    },
  ],
}

// ── 3. Qué es CIMAT ──────────────────────────────────────────────────────────

export const quienEs = {
  eyebrow: "Quién fabrica la máquina",
  title: "Una fábrica dedicada exclusivamente al balanceo",
  paragraphs: [
    "CIMAT Sp. z o.o. fabrica balanceadoras industriales en Bydgoszcz, Polonia, desde 1987. Diseña y produce la máquina completa —mecánica, neumática, electrónica de medición y software— y presta los servicios que la rodean: certificación de balanceadoras, mantenimiento, modernización y formación técnica.",
    "La marca integra Ascential Technologies, grupo dedicado a automatizar procesos de diagnóstico, inspección y ensayo. Hoy hay máquinas CIMAT operando en 59 países.",
  ],
  logos: [
    "Siemens",
    "ABB",
    "Pratt & Whitney",
    "Atlas Copco",
    "Ford",
    "General Motors",
    "BorgWarner",
    "Valeo",
  ],
  /** Verificaciones de norma: es la prueba disponible mientras no haya caso local. */
  verificaciones: [
    { code: "ISO 21940-11", desc: "Tolerancias de rotores rígidos: la norma con la que se emite el certificado de grado G." },
    { code: "ISO 2953", desc: "Verificación de la balanceadora: rotores de prueba y desbalance residual mínimo." },
    { code: "ISO 21940-23:2012", desc: "Requisitos de seguridad de los resguardos de las máquinas de balanceo." },
  ],
}

// ── 4. Líneas de producto ────────────────────────────────────────────────────

export const lineas: ProductLine[] = [
  {
    id: "horizontales",
    eyebrow: "Línea horizontal",
    title: "Rotores con muñones",
    claim: "Para cardanes, cigüeñales, inducidos (armaduras) y ejes, y también bombas, ventiladores, husillos, turbinas y rodillos de papelera.",
    body: "",
    rango: "5 kg – 20.000 kg · ø190 – 2.200 mm",
    beneficios: [
      "Ciclo de balanceo corto por principio de rodamientos rígidos.",
      "Serie compacta H2BS que se instala sin fundación ni obra civil.",
    ],
    image: {
      src: "/images/cimat/linea-horizontal-universal-bancada.webp",
      alt: "Balanceadora horizontal universal CIMAT sobre bancada larga, con un tambor de gran diámetro montado entre soportes",
      width: 1167,
      height: 785,
    },
    specs: [],
    cta: { label: "", href: "" },
  },
  {
    id: "verticales",
    eyebrow: "Línea vertical",
    title: "Discos, impulsores y rodetes",
    claim: "Lo que no tiene muñones se balancea de pie: rodetes, impulsores y portaherramientas.",
    body: "",
    rango: "0,5 kg – 1.000 kg · ø650 / ø850 / ø1.100 mm",
    beneficios: [
      "Corrección en estación por taladrado o fresado, con aspiración de virutas.",
      "Habilita el certificado de grado G6,3 típico de ventiladores.",
    ],
    image: {
      src: "/images/cimat/linea-vertical-impulsores-discos.webp",
      alt: "Balanceadora CIMAT de eje vertical con un rotor tipo disco montado sobre la mesa y la pantalla de medición encendida",
      width: 1400,
      height: 1652,
    },
    specs: [],
    cta: { label: "", href: "" },
  },
  {
    id: "turbo",
    eyebrow: "Línea turbo",
    title: "Núcleos de turbocompresor",
    claim: "Para el taller de remanufactura que necesita entregar el turbo con garantía.",
    body: "",
    rango: "Hasta 300.000 rpm · residual mínimo 0,05 g·mm",
    beneficios: [
      "Balanceo del conjunto central a la velocidad real de trabajo, que es lo que evita la devolución.",
      "Bancos de flujo Turbo Test para el control funcional y la calibración de geometría variable.",
    ],
    image: {
      src: "/images/cimat/linea-turbo-core-balancer.webp",
      alt: "Máquina CIMAT de doble estación para turbocompresores, con los diagramas polares de desequilibrio en pantalla",
      width: 938,
      height: 902,
    },
    specs: [],
    cta: { label: "", href: "" },
  },
  {
    id: "automatizacion",
    eyebrow: "Automatización",
    title: "Celdas integradas a la línea",
    claim: "Discos y tambores de freno, volantes bimasa, embragues, alternadores y ruedas.",
    body: "",
    rango: "Secuencia automática · corrección NC · integración con ERP",
    beneficios: [
      "Trazabilidad por código de barras, marcado láser e informe automático.",
      "Resguardos conformes a ISO 21940-23:2012.",
    ],
    image: {
      src: "/images/cimat/linea-automatica-en-linea-produccion.webp",
      alt: "Celda automática de balanceo CIMAT integrada a una cinta transportadora, con unidad de corrección por fresado",
      width: 901,
      height: 918,
    },
    specs: [],
    cta: { label: "", href: "" },
  },
]

export const balanceoCampo = {
  eyebrow: "Balanceo de campo",
  title: "Balanceo in situ: el rotor se equilibra donde está, sin desmontarlo",
  body: "La balanceadora portátil SmaRT mide y corrige el desbalance con el rotor montado en su propia máquina: horas de parada en lugar de días. Evalúa la severidad de vibración según DIN ISO 10816-3 y documenta los resultados. Es el equipo que llega al ventilador de mina, a la boca de pozo y al secadero.",
  interes: "balanceo-de-campo" as InteresValue,
}

// ── 5. Especificaciones técnicas ─────────────────────────────────────────────

export const specColumns: SpecColumn[] = [
  { key: "peso", label: "Peso de rotor" },
  { key: "diametro", label: "Ø máx. de rotor" },
  { key: "apoyos", label: "Apoyos / muñones" },
  { key: "rpm", label: "Velocidad de balanceo" },
  { key: "precision", label: "Precisión alcanzable" },
  { key: "planos", label: "Planos de corrección" },
  { key: "accionamiento", label: "Accionamiento" },
  { key: "software", label: "Software y reporte" },
]

export const specRows: SpecRow[] = [
  {
    line: "Horizontales universales sobre bancada",
    family: "CMT-5 … CMT-20000 · 13 modelos",
    cells: {
      peso: "5 – 20.000 kg",
      diametro: "190 – 2.200 mm",
      apoyos: "Muñones 4 – 420 mm",
      rpm: "600 – 1.400 rpm, infinitamente variable",
      precision: "ISO 2953: 0,05 – 35 µm · URR 98%",
      planos: "1 o 2",
      accionamiento: "Por extremo, velocidad variable",
      software: "ROTORTEST 8.5 / 9.5 · Windows 10 IoT · impresora A4 integrada",
    },
  },
  {
    line: "Compactas sin fundación",
    family: "CMT-15H2BS … CMT-100H2BS · 5 modelos",
    cells: {
      peso: "15 – 130 kg",
      diametro: "200 – 700 mm",
      apoyos: "Muñones 5 – 140 mm según modelo",
      rpm: "Motor 1.500 / 3.000 rpm · 0,4 – 1,1 kW",
      precision: "ISO 2953: 0,1 – 0,2 µm · URR 98%",
      planos: "1 o 2",
      accionamiento: "Monofásico 110/240 V o trifásico 220/400 V",
      software: "ROTORTEST · no requiere fundación ni obra civil",
    },
  },
  {
    line: "Verticales para discos e impulsores",
    family: "CMT-15 V2 … CMT-500 V2",
    cells: {
      peso: "15 / 30 / 50 / 100 / 200 / 500 kg",
      diametro: "ø650 · ø850 · ø1100 mm según modelo",
      apoyos: "Adaptador de sujeción neumático (6 bar) o manual",
      rpm: "Motor AC con inversor",
      precision: "—",
      planos: "1 o 2",
      accionamiento: "AC con inversor · servo Siemens o Mitsubishi en las automáticas",
      software: "ROTORTEST · corrección en estación por taladrado o fresado",
    },
  },
  {
    line: "Wheelsets ferroviarios",
    family: "CMT-1000 / CMT-3000 / CMT-5000",
    cells: {
      peso: "1.000 – 5.000 kg",
      diametro: "hasta ø1.980 mm",
      apoyos: "Placa de rodillos, plataforma hidráulica opcional",
      rpm: "—",
      precision: "—",
      planos: "—",
      accionamiento: "Husillo con engranaje y acoplamiento flotante de desacople automático",
      software: "ROTORTEST · corrección con torneado excéntrico",
    },
  },
  {
    line: "Cardanes y árboles de transmisión",
    family: "Serie CMT-DS · 6 modelos",
    cells: {
      peso: "hasta 250 kg",
      diametro: "ø tubo 170 mm · largo hasta 4.600 mm",
      apoyos: "Pedestales reforzados para la carga axial del estriado",
      rpm: "hasta 5.000 rpm",
      precision: "—",
      planos: "4 simultáneos",
      accionamiento: "Árboles de 1 a 4 tramos",
      software: "Convierte la masa de corrección en longitud de fleje a soldar",
    },
  },
  {
    line: "Cigüeñales",
    family: "CMT-700 H2K",
    cells: {
      peso: "7 – 700 kg",
      diametro: "—",
      apoyos: "Muñones de bancada",
      rpm: "—",
      precision: "—",
      planos: "Distribución automática entre contrapesos",
      accionamiento: "Estación de taladrado móvil en máquina",
      software: "Reportes PDF / CSV / XLS",
    },
  },
  {
    line: "Turbo — core balancer de alta velocidad",
    family: "Serie CMT-VSR · 7 configuraciones",
    cells: {
      peso: "Núcleo (CHRA) de turbocompresor",
      diametro: "Núcleo hasta ø240 mm · rueda de compresor hasta ø179 mm en la versión Big",
      apoyos: "Placa adaptadora con dos abrazaderas",
      rpm: "hasta 300.000 rpm",
      precision: "Residual mínimo 0,05 g·mm · URR ≥ 95% en Big Basic",
      planos: "Punto de corrección calculado automáticamente",
      accionamiento: "Aire comprimido 8 bar · válvula servoaccionada en la versión Pro",
      software: "Curva de vibración vs. velocidad con la posición angular del desbalance",
    },
  },
  {
    line: "Turbo — núcleo de baja velocidad",
    family: "CMT-TR",
    cells: {
      peso: "hasta 16 kg de núcleo",
      diametro: "—",
      apoyos: "Adaptador de núcleo",
      rpm: "4.000 – 40.000 rpm",
      precision: "0,02 – 0,3 g·mm en camión ligero · 0,15 – 0,9 g·mm en camión pesado",
      planos: "2",
      accionamiento: "Aire comprimido 8 bar",
      software: "Unidades en mg y g·mm · calibración específica o de fabricante",
    },
  },
]

export const specNotas = [
  "Un guion (—) significa que el fabricante no publica ese parámetro para esa línea. No lo estimamos acá: se define en la ingeniería de aplicación.",
  "El grado G alcanzable no es una propiedad de la máquina sola: depende de la masa del rotor, de su velocidad de servicio y del radio de corrección disponible. Por eso no figura como columna: indíquenos qué grado exige el OEM y le confirmamos qué configuración lo alcanza.",
  "Todas las máquinas se prueban según ISO 2953 y se suministran con resguardos conformes a ISO 21940-23:2012.",
]

// ── 6. Normativas y grados de calidad ────────────────────────────────────────

export const grados = {
  eyebrow: "Grados de calidad",
  title: "Cuando el OEM exige G2,5 y no está claro si el equipo llega",
  intro:
    "Ese número define qué máquina hace falta, y es la primera pregunta de la ingeniería de aplicación. La tabla está aplicada a equipos habituales de planta, no es la lista genérica de la norma.",
  rows: [
    {
      grade: "G0,4",
      application: "Husillos de rectificadora, armaduras de precisión",
      sector: "Metalúrgica",
    },
    {
      grade: "G1",
      application: "Husillos de máquina herramienta, accionamientos especiales",
      sector: "Metalúrgica",
    },
    {
      grade: "G2,5",
      application:
        "Turbinas de gas y vapor, turbocompresores, turbogeneradores, motores eléctricos de más de 950 rpm, ventiladores industriales",
      sector: "Oil & Gas, energía",
    },
    {
      grade: "G6,3",
      application:
        "Impulsores de bomba, volantes, rodillos de papelera, ventiladores comunes, motores estándar",
      sector: "Papelera, agro, industria general",
    },
    {
      grade: "G16",
      application: "Ejes cardánicos, partes de maquinaria agrícola y vial",
      sector: "Agro, minería",
    },
    { grade: "G40", application: "Ruedas y llantas de automotor", sector: "Automotriz" },
  ] as GradeRow[],
  normaParagraph:
    "El grado se escribe indistintamente G2,5 o G2.5 según la convención decimal. En 2016 la serie ISO 1940 fue renumerada como ISO 21940; ISO 21940-11 reemplaza a ISO 1940-1 manteniendo los mismos principios y valores de grado, por lo que las especificaciones antiguas siguen siendo válidas. La verificación de la balanceadora en sí se rige por ISO 2953, que define rotores de prueba y ensayos de desempeño.",
  normas: [
    {
      code: "ISO 21940-11",
      desc: "Tolerancias de rotores rígidos: la norma con la que se emite el certificado de grado G.",
    },
    {
      code: "ISO 2953",
      desc: "Verificación de la balanceadora: rotores de prueba, desbalance residual mínimo y relación de reducción.",
    },
    {
      code: "ISO 21940-21:2012",
      desc: "Descripción y evaluación de balanceadoras: bajo esta norma CIMAT calibra máquinas de cualquier marca.",
    },
    {
      code: "ISO 21940-23:2012",
      desc: "Requisitos de seguridad de los resguardos y guardas de las máquinas de balanceo.",
    },
    {
      code: "DIN ISO 10816-3",
      desc: "Severidad de vibración medida en partes no rotativas: la referencia del balanceo de campo.",
    },
    {
      code: "Directiva 2006/42/CE",
      desc: "Directiva Europea de Máquinas: seguridad y ergonomía declaradas por las verticales CIMAT.",
    },
  ],
}

// ── 7. Aplicaciones por industria ────────────────────────────────────────────

export const industrias: IndustryCard[] = [
  {
    id: "oil-gas",
    name: "Oil & Gas",
    rotors:
      "Rotores de turbocompresor, bombas centrífugas de proceso e inyección, turboexpansores, armaduras de motores de accionamiento",
    lines: "Horizontales universales · Rotores de turbinas · Armaduras eléctricas · Balanceo de campo",
  },
  {
    id: "mineria",
    name: "Minería",
    rotors:
      "Rotores de molinos y chancadoras, bombas de pulpa, ventiladores de ventilación de mina, rodillos de cintas, cardanes de equipo pesado",
    lines:
      "Horizontales universales · Verticales para ventiladores · Cardanes CMT-DS · Balanceo de campo",
  },
  {
    id: "automotriz",
    name: "Automotriz",
    rotors:
      "Cigüeñales, volantes mono y bimasa, embragues, cardanes, turbos, discos y tambores de freno, alternadores, llantas",
    lines: "Línea automotriz completa · Línea turbo · Automatización en línea",
  },
  {
    id: "transporte-pesado",
    name: "Transporte pesado",
    rotors:
      "Árboles cardánicos de camión y semirremolque, cigüeñales y volantes de motor diésel, turbos, ventiladores de radiador, tambores y discos de freno",
    lines: "Cardanes CMT-DS · CMT-700 H2K · Línea turbo · Horizontales universales",
  },
  {
    id: "agro",
    name: "Agro",
    rotors:
      "Rotores y sinfines de cosechadora, molinos de martillo, ventiladores de secadora y de silo, cigüeñales de motores agrícolas, turbos de tractor",
    lines: "Horizontales universales · Verticales para ventiladores · CMT-700 H2K · Línea turbo",
  },
  {
    id: "energia",
    name: "Energía",
    rotors:
      "Turbogeneradores, rotores de turbinas de vapor y gas, turbinas hidráulicas chicas, ventiladores de tiro forzado e inducido",
    lines: "Horizontales universales · Rotores de turbinas · Armaduras eléctricas",
  },
  {
    id: "metalurgica",
    name: "Metalúrgica",
    rotors:
      "Husillos, rodillos de laminación, herramientas rotativas y portaherramientas, ventiladores de horno",
    lines: "Horizontales universales · Verticales V2T y V2MD · Compactas H2BS",
  },
  {
    id: "ferroviario",
    name: "Ferroviario",
    rotors:
      "Ejes montados de coches y locomotoras, ruedas ferroviarias, discos de freno, motores de tracción",
    lines: "Wheelsets CMT-1000/3000/5000 · Célula CMT-750 FW · Armaduras eléctricas",
  },
  {
    id: "papelera",
    name: "Papelera",
    rotors:
      "Rodillos y cilindros de máquina de papel, rodillos de transportadores, sierras circulares",
    lines: "Horizontales para rodillos CMT-50 … CMT-20000 · Verticales para herramientas",
  },
]

export const numeros = {
  eyebrow: "La fábrica en números",
  items: [
    { value: "5 kg – 20 t", label: "Rango de peso de rotor que cubre la línea completa" },
    { value: "300.000 rpm", label: "Velocidad máxima de trabajo, línea turbo" },
    { value: "0,05 µm", label: "Precisión mínima alcanzable, verificada según ISO 2953" },
    { value: "98 %", label: "Reducción de desbalance en una sola corrida (URR)" },
    { value: "59", label: "Países con máquinas CIMAT en operación" },
    { value: "1987", label: "Fundada en Bydgoszcz, Polonia — dedicada solo a balanceo" },
  ] as MicroProof[],
}

export const industriasImagenes: LandingImage[] = [
  {
    src: "/images/cimat/aplicacion-rotor-motor-electrico.webp",
    alt: "Rotor de motor eléctrico montado dentro de una balanceadora CIMAT encapsulada, con el HMI en columna al costado",
    width: 1400,
    height: 823,
    caption:
      "Rotor de motor eléctrico en balanceadora encapsulada, con medición y corrección en dos planos.",
  },
  {
    src: "/images/cimat/aplicacion-rotor-bomba-impulsor.webp",
    alt: "Impulsor de bomba de bronce apoyado sobre la mesa de una balanceadora vertical CIMAT, con el cabezal de corrección arriba",
    width: 1068,
    height: 431,
    caption:
      "Impulsor de bomba sobre balanceadora vertical, con el cabezal de corrección en el eje.",
  },
  {
    src: "/images/cimat/aplicacion-ventilador-industrial.webp",
    alt: "Rodete de ventilador industrial montado sobre el plato de una balanceadora vertical CIMAT",
    width: 1400,
    height: 403,
    caption:
      "Rodete de ventilador industrial sobre plato vertical: corrección por agregado o remoción de masa.",
  },
  {
    src: "/images/cimat/aplicacion-arbol-cardan.webp",
    alt: "Árbol de cardán completo con sus crucetas montado en una balanceadora horizontal CIMAT de bancada",
    width: 1400,
    height: 788,
    caption:
      "Árbol de cardán completo con sus crucetas, balanceado como conjunto en bancada horizontal.",
  },
]

export const industriaBanner: LandingImage = {
  src: "/images/cimat/aplicacion-rueda-ferroviaria.webp",
  alt: "Eje montado ferroviario con sus dos ruedas dentro de la celda de balanceo CIMAT, en planta",
  width: 1400,
  height: 476,
}

// ── 8. Evidencia ─────────────────────────────────────────────────────────────
//
// La seccion de caso documentado se retiro: un caso "en preparacion" comunica
// ausencia de evidencia. Vuelve cuando exista empresa o industria identificable,
// situacion inicial, equipo, resultado medido, certificado y testimonio
// autorizado. Mientras tanto la prueba disponible son las referencias globales
// del fabricante (con su aclaracion) y las verificaciones de norma, ambas en
// `quienEs`.

// ── 9. Soporte, repuestos y servicio en Argentina ────────────────────────────

export const soporte = {
  eyebrow: "El diferencial",
  title: "Fabricada en Polonia. Respaldada desde Argentina.",
  intro:
    "En cualquier industria, la calidad de una empresa no se mide solo por sus productos, sino también por la experiencia de quienes la representan cuando el cliente los necesita. Ese respaldo es la parte que completa la calidad de la máquina, y se presta desde Argentina para operaciones de toda la región.",
  blocks: [
    {
      icon: "engineering",
      title: "Ingeniería de aplicación propia",
      body: "Definimos junto al cliente el rotor —masa, geometría, velocidad de servicio, grado exigido, planos de corrección y volumen— y de ahí sale la configuración de máquina y utillaje. No de un número de modelo elegido de una lista.",
    },
    {
      icon: "customs",
      title: "Importación y nacionalización",
      body: "En Argentina, el cliente no importa nada: la compra es a JEREN SRL, con factura local. Gestionamos importación, nacionalización, aranceles y logística hasta la planta.",
    },
    {
      icon: "customs",
      title: "Fuera de Argentina",
      body: "Para operaciones en el resto de la región, la máquina se exporta desde fábrica o desde Argentina y usted nacionaliza con su agente de aduana. La puesta en marcha y la capacitación se hacen en su planta por técnicos de JEREN, y el soporte de software y medición es remoto, por el router Wi-Fi integrado en la unidad de medición.",
    },
    {
      icon: "training",
      title: "Puesta en marcha y capacitación",
      body: "Instalamos, calibramos y capacitamos al personal sobre la máquina y los rotores propios de la planta. CIMAT dicta además formación teórica y práctica en fábrica, con certificado de asistencia.",
    },
    {
      icon: "warranty",
      title: "Garantía, diagnóstico y soporte",
      body: "Cada máquina lleva un router Wi-Fi integrado en la unidad de medición: la mayoría de las incidencias de software y medición se resuelven por conexión remota desde fábrica. La garantía in situ queda a cargo de JEREN, con sedes en CABA, Ushuaia y Río Grande.",
    },
    {
      icon: "calibration",
      title: "Repuestos y condiciones",
      body: "El kit de repuestos críticos se define antes de la entrega, según el perfil de uso; el resto se pide por canal directo con la planta. Plazo de entrega, garantía y condiciones de pago se detallan en cada cotización. La modernización de la electrónica de una máquina existente, también de otra marca, la cotiza JEREN; la calibración es un servicio de fábrica que hoy derivamos a CIMAT caso por caso.",
      interes: "inspeccion-calibracion",
    },
  ] as SupportBlock[],
  detalleImagen: {
    src: "/images/cimat/detalle-medicion-portaherramientas.webp",
    alt: "Detalle de un portaherramientas sujeto en el husillo de una balanceadora vertical CIMAT, con los sensores de medición",
    width: 1400,
    height: 1044,
  } as LandingImage,
  sedes: [
    { ciudad: "CABA", detalle: "Av. Juramento 2089, Piso 4° of. 405 (C1428DNG)" },
    { ciudad: "Ushuaia", detalle: "Paseo de la Plaza 2065 (CP 9410), Tierra del Fuego" },
    { ciudad: "Río Grande", detalle: "Padre Forgacs 1411 (CP 9420), Tierra del Fuego" },
  ],
}

// ── 10. Qué evaluar antes de comprar ─────────────────────────────────────────
//
// Reemplaza la comparativa competitiva. La version anterior generalizaba sobre
// marcas premium y equipos de bajo costo con frases difíciles de respaldar.
// Cumplir la misma norma tampoco demuestra igual precision ni robustez, asi que
// eso tampoco se afirma.

export const evaluar = {
  eyebrow: "Guía de selección",
  title: "Qué evaluar antes de comprar una balanceadora",
  intro:
    "Sirve para auditar cualquier propuesta recibida, la nuestra incluida. Son los criterios que definen el costo real del equipo a lo largo de su vida útil.",
  criterios: [
    {
      title: "Adecuación al rotor",
      body: "Masa, geometría, tipo de apoyo, velocidad de servicio y radio disponible para la corrección.",
    },
    {
      title: "Precisión y repetibilidad",
      body: "Desbalance residual alcanzable y relación de reducción, medidos y no estimados.",
    },
    {
      title: "Verificación y normas",
      body: "Verificación de la máquina según ISO 2953 y grados según ISO 21940-11, con reporte emitido.",
    },
    {
      title: "Seguridad",
      body: "Resguardos conformes a ISO 21940-23:2012 y declaración de conformidad de máquina.",
    },
    {
      title: "Tooling",
      body: "Adaptadores, mandriles y utillaje para los rotores concretos, presupuestados desde el inicio.",
    },
    {
      title: "Reportes y trazabilidad",
      body: "Formato del certificado, exportación de datos e integración con el sistema de calidad.",
    },
    {
      title: "Capacitación",
      body: "Quién forma al operador, sobre qué máquina y con qué documentación queda el equipo.",
    },
    {
      title: "Repuestos y soporte",
      body: "Quién responde en el país, con qué canal a fábrica y con qué kit crítico definido.",
    },
    {
      title: "Costo total de propiedad",
      body: "Inversión inicial más logística de servicio, repuestos, capacitación y paradas no programadas.",
    },
  ],
}

// ── 11. FAQ ──────────────────────────────────────────────────────────────────

export const faqs: FaqItem[] = [
  {
    question: "¿Cómo se identifica la balanceadora adecuada?",
    answer:
      "A partir del rotor, no del catálogo. Necesitamos masa, geometría, tipo de apoyo, velocidad de servicio, el grado exigido y el volumen de trabajo. Con eso definimos línea, modelo, utillaje y tipo de corrección. No es necesario contar con todos esos datos para escribirnos: los completamos juntos.",
  },
  {
    question: "¿JEREN gestiona la importación y la puesta en marcha?",
    answer:
      "En Argentina, sí: la compra es a JEREN SRL, con factura local, y nosotros gestionamos importación, nacionalización, aranceles y logística hasta la planta. Fuera de Argentina, la máquina se exporta desde fábrica o desde Argentina y usted nacionaliza con su agente de aduana. En ambos casos, la instalación, la calibración inicial y la capacitación del personal en su planta quedan a cargo de técnicos de JEREN.",
  },
  {
    question: "¿Quién repara la máquina en el país y con qué certificación?",
    answer:
      "JEREN atiende desde sus tres sedes —CABA, Ushuaia y Río Grande— todo el territorio argentino, y acompaña operaciones en el resto de la región. El kit de repuestos críticos se define antes de la entrega según el perfil de uso, y el resto del listado se pide por canal directo con la planta de Bydgoszcz. Cada máquina lleva un router Wi-Fi integrado en la unidad de medición, así que buena parte de las incidencias de software y medición se resuelven por conexión remota desde fábrica.",
  },
  {
    question: "¿Se puede calibrar o modernizar una máquina existente?",
    answer:
      "Sí. JEREN comercializa el retrofit con ROTORTEST de CIMAT: se conserva la mecánica de la máquina —bancada, soportes y accionamiento— y se reemplaza la electrónica de medición, también en balanceadoras de otras marcas. La compatibilidad se confirma con fábrica para cada modelo. La inspección y calibración según ISO 21940-21:2012, con certificado, es un servicio de fábrica que hoy derivamos a CIMAT caso por caso. En los dos casos, indíquelo en el formulario con la marca y el modelo de su máquina.",
  },
  {
    question: "¿Se puede balancear sin desmontar el rotor?",
    answer:
      "Sí. La balanceadora portátil SmaRT mide y corrige el desbalance con el rotor montado en su propia máquina y evalúa la severidad de vibración según DIN ISO 10816-3, con documentación de resultados. Es la opción para ventiladores de mina, rotores en boca de pozo o secaderos, donde el equipo no se puede mover.",
  },
  {
    question: "¿Cómo solicito información técnica o una propuesta?",
    answer:
      "Con el formulario de esta página. Indíquenos qué necesita resolver y, si los tiene a mano, el tipo de rotor, el peso, la velocidad de servicio y el grado requerido. Un especialista revisa la aplicación y responde con la línea recomendada y los próximos pasos.",
  },
]

/** Qué pasa después del CTA. Responde la pregunta que hoy nadie contesta. */
export const proceso = {
  eyebrow: "Cómo trabajamos",
  title: "Qué ocurre después de la consulta",
  intro:
    "No es necesario tener definida la máquina ni todos los parámetros técnicos. El primer paso es entender la aplicación.",
  pasos: [
    {
      n: "1",
      title: "Nos plantea la necesidad",
      body: "Alcanza con la situación: qué rotor está dando problemas o qué se necesita poder certificar.",
    },
    {
      n: "2",
      title: "Revisamos la aplicación",
      body: "Rotor, proceso, volumen, precisión requerida y nivel de automatización. Si falta un dato, lo buscamos en conjunto.",
    },
    {
      n: "3",
      title: "Recibe información concreta",
      body: "Línea recomendada, configuración y próximos pasos. Cuando corresponde, la cotización dentro de las 48 horas hábiles.",
    },
  ],
}

// ── 12. CTA final ────────────────────────────────────────────────────────────

export const ctaFinal = {
  eyebrow: "Solicitud de información",
  title: "Indíquenos qué necesita balancear",
  body: "Un especialista de JEREN revisa la aplicación y responde con la línea recomendada y los próximos pasos. Si aún no cuenta con los datos técnicos del rotor, escríbanos igual.",
}

/** Copy del formulario. Es el mismo componente en la landing y en las páginas técnicas. */
export const formulario = {
  ayudaRotor:
    "Si dispone de ellos, puede incluir tipo de rotor, peso, diámetro, velocidad de servicio o grado requerido.",
  privacidad:
    "Utilizamos sus datos únicamente para responder esta consulta. No los compartimos con terceros.",
  asesoramiento: "Asesoramiento sin cargo y cotización en 48 horas hábiles.",
  confirmacion:
    "Gracias. Recibimos su consulta. Un especialista de JEREN se pondrá en contacto para revisar su necesidad.",
  respuesta: "Respondemos el día hábil siguiente por email o WhatsApp.",
  cotizacion: "Le enviamos la cotización dentro de las 48 horas hábiles.",
}

// ── 13. Footer ───────────────────────────────────────────────────────────────

export const footer = {
  descripcion:
    "JEREN SRL representa en Argentina a CIMAT, fabricante de balanceadoras industriales de Bydgoszcz, Polonia, marca de Ascential Technologies.",
  sedes: [
    {
      ciudad: "Buenos Aires",
      razon: "JEREN SRL",
      lineas: ["Av. Juramento 2089, Piso 4° oficina 405", "(C1428DNG) C.A.B.A."],
      mapsUrl: "https://maps.google.com/?q=Av.+Juramento+2089,+Buenos+Aires,+Argentina",
    },
    {
      ciudad: "Ushuaia",
      razon: "Tecnomaq SRL",
      lineas: ["Paseo de la Plaza 2065", "(CP 9410) Tierra del Fuego"],
      mapsUrl:
        "https://maps.google.com/?q=Paseo+de+la+Plaza+2065,+Ushuaia,+Tierra+del+Fuego,+Argentina",
    },
    {
      ciudad: "Río Grande",
      razon: "Tecnomaq SRL",
      lineas: ["Padre Forgacs 1411", "(CP 9420) Tierra del Fuego"],
      mapsUrl:
        "https://maps.google.com/?q=Padre+Forgacs+1411,+R%C3%ADo+Grande,+Tierra+del+Fuego,+Argentina",
    },
  ],
  normas: "ISO 21940 · ISO 2953 · Directiva de Máquinas 2006/42/CE",
}

// ── 14. Subpáginas por rotor ─────────────────────────────────────────────────
//
// Una URL por grupo de anuncios, con la keyword literal en el H1. Todo número
// sale de `specRows` (por el nombre de la línea) o de `grados.rows` (por el
// código G): acá no se escribe ninguna capacidad nueva.

export interface RotorPage {
  /** Segmento de la URL bajo /cimat/. */
  slug: string
  /** Nombre corto del rotor, para el CTA "Pedir propuesta para [rotor]" y las migas. */
  rotor: string
  eyebrow: string
  h1: string
  /** Sinónimos y forma en que se lo nombra en otros mercados. Va debajo del H1. */
  subtitle: string
  /** Dos párrafos de introducción, en usted. */
  intro: [string, string]
  /** Tres argumentos concretos, con los números de las líneas. */
  bullets: string[]
  /** Nombres de `specRows.line` que se muestran en esta página, en orden. */
  specLines: string[]
  /** Qué línea resuelve cada cosa; va encima de la tabla. */
  lineasTexto: string
  imagenes: LandingImage[]
  /** Códigos de `grados.rows` que aplican, en orden. */
  gradosCodigos: string[]
  gradoNota: string
  /**
   * Cómo se trabaja ese rotor en la máquina, paso a paso. Es el contenido que
   * distingue a la página de una ficha de catálogo: todo sale de `specRows` y
   * de `lineas`, sin datos nuevos.
   */
  explicacion?: { titulo: string; intro: string; pasos: { titulo: string; texto: string }[] }
  faqs: FaqItem[]
  /** Título de la sección de preguntas, si "Lo que se pregunta sobre la [rotor]" no se lee bien. */
  faqTitulo?: string
  /**
   * Hero de conversión para páginas de país (Perú, 28/10/2026): titular corto,
   * una frase, tres pruebas, dos acciones, foto protagonista y una franja de
   * cifras. Sin esto la página usa el hero de rotor (párrafo + viñetas + foto de
   * catálogo), que para una landing comercial se leía como la página de un libro.
   * `bullets` y `subtitle` no se pierden: pasan a la sección de introducción.
   */
  heroPais?: {
    /** Una sola frase debajo del H1, dos líneas en desktop como máximo. */
    subtitulo: string
    /** Tres pruebas cortas, una línea cada una. */
    claims: string[]
    /** Cifras de la franja de confianza, con la fuente de cada una. */
    cifras: { fuente: string; valor: string; etiqueta: string }[]
    /** Foto grande, apaisada. */
    imagen: LandingImage
    /** País preseleccionado en el formulario: quien entra a /cimat/peru no debería tener que elegirlo. */
    pais: PaisValue
  }
  interes: InteresValue
  /** Valor de `product_line` que viaja con el lead (mismo campo que `?linea=`). */
  linea: string
  seo: { title: string; description: string }
}

export const rotores: RotorPage[] = [
  {
    slug: "balanceadora-industrial",
    rotor: "balanceadora industrial",
    eyebrow: "Para plantas industriales y talleres de balanceo",
    h1: "Balanceadora industrial CIMAT: máquina de balanceo dinámico",
    subtitle:
      "Equipo de balanceo dinámico y estático para planta y taller —también llamado balanceadora dinámica, equilibradora dinámica o máquina balanceadora de rotores—, en versión horizontal, vertical, compacta sin fundación o automática, con soporte desde Argentina.",
    intro: [
      "Una balanceadora industrial mide el desbalance de un rotor mientras gira y le indica al operador cuánta masa agregar o quitar, y en qué ángulo, en cada plano de corrección. La máquina de balanceo dinámico corrige en dos planos a la vez: además de la fuerza que desplaza el centro de masa (desbalance estático), compensa el par que hace cabecear al rotor (desbalance dinámico), que es el que aparece en rotores largos como ejes, inducidos, cardanes y rodillos.",
      "CIMAT fabrica balanceadoras en Bydgoszcz, Polonia, desde 1987 y se dedica solo al balanceo. La elección entre horizontal, vertical, compacta o automática sale del rotor —masa, geometría, tipo de apoyo, velocidad de servicio y grado exigido— y no de un número de modelo. JEREN se ocupa de esa ingeniería de aplicación, de la importación, la puesta en marcha y la capacitación, con asesoramiento sin cargo.",
    ],
    bullets: [
      "Balanceadora horizontal para rotores con muñones —ejes, inducidos, rodillos, bombas y turbinas—, sobre bancada o en versión compacta que se instala sin fundación ni obra civil.",
      "Balanceadora vertical para lo que no tiene muñones —discos, impulsores y rodetes—, con corrección en la misma estación por taladrado o fresado.",
      "Celdas automáticas para producción en serie de discos y tambores de freno, volantes bimasa, embragues y alternadores, con corrección NC y trazabilidad por código de barras.",
      "Grados según ISO 21940-11 (la antigua ISO 1940-1) y verificación de la máquina según ISO 2953.",
    ],
    specLines: [
      "Horizontales universales sobre bancada",
      "Compactas sin fundación",
      "Verticales para discos e impulsores",
    ],
    lineasTexto:
      "Las tres líneas de uso general, con los rangos que publica el fabricante. Para cardanes, cigüeñales y turbos hay máquinas específicas, cada una con su página; las celdas automáticas para discos de freno, volantes y embragues se configuran por proyecto.",
    imagenes: [
      {
        src: "/images/cimat/linea-horizontal-universal-bancada.webp",
        alt: "Balanceadora industrial horizontal CIMAT sobre bancada larga, con un tambor de gran diámetro montado entre soportes",
        width: 1167,
        height: 785,
        caption: "Balanceadora horizontal universal: el rotor gira apoyado sobre sus muñones.",
      },
      {
        src: "/images/cimat/linea-vertical-impulsores-discos.webp",
        alt: "Balanceadora vertical CIMAT con un rotor tipo disco montado sobre la mesa y la pantalla de medición encendida",
        width: 1400,
        height: 1652,
        caption: "Balanceadora vertical: discos, impulsores y rodetes, con corrección en estación.",
      },
    ],
    gradosCodigos: ["G6,3", "G2,5"],
    gradoNota:
      "G6,3 es el grado de referencia de impulsores de bomba, volantes, rodillos y motores estándar; G2,5 el de turbinas, turbocompresores, ventiladores industriales y motores eléctricos de más de 950 rpm, según ISO 21940-11. El grado alcanzable depende de la masa, la velocidad de servicio y el radio de corrección: lo confirmamos en la ingeniería de aplicación.",
    explicacion: {
      titulo: "Cómo se hace el balanceo dinámico en una balanceadora CIMAT",
      intro:
        "El ciclo es el mismo en todas las líneas; lo que cambia es cómo se apoya el rotor y cómo se corrige.",
      pasos: [
        {
          titulo: "Montaje",
          texto:
            "El rotor se apoya sobre sus muñones en la horizontal, o se sujeta en el adaptador neumático o manual de la vertical. El utillaje define la repetibilidad del resultado, por eso se presupuesta junto con la máquina.",
        },
        {
          titulo: "Medición",
          texto:
            "La máquina hace girar el rotor a la velocidad de balanceo y la unidad de medición, con el software ROTORTEST, calcula el desbalance en uno o dos planos: cuánta masa y en qué ángulo.",
        },
        {
          titulo: "Corrección",
          texto:
            "El operador agrega o quita masa donde indica la pantalla. En las verticales y en las celdas automáticas la corrección se hace en la misma estación, por taladrado o fresado.",
        },
        {
          titulo: "Control y reporte",
          texto:
            "Una corrida de control confirma que el desbalance residual quedó dentro del grado exigido según ISO 21940-11, y la máquina emite el reporte del resultado.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué diferencia hay entre balanceo estático y dinámico?",
        answer:
          "El desbalance estático es el que desplaza el centro de masa del eje de giro: alcanza con corregirlo en un solo plano, y es el caso de los discos angostos. El dinámico aparece cuando la masa está repartida a lo largo del rotor y genera un par que lo hace cabecear: se corrige en dos planos. Las balanceadoras CIMAT trabajan en uno o dos planos según el rotor, así que resuelven los dos casos.",
      },
      {
        question: "¿Balanceadora horizontal o vertical: cuál necesito?",
        answer:
          "Depende de cómo se apoya el rotor. Si tiene muñones o eje propio —inducidos, ejes, rodillos, rotores de bomba— va en una horizontal. Si no los tiene —discos, impulsores, rodetes— se balancea de pie en una vertical, sobre un adaptador. Si no está seguro, indíquenos el rotor en el formulario y lo definimos juntos.",
      },
      {
        question: "¿JEREN presta el servicio de balanceo?",
        answer:
          "No. JEREN vende, importa, pone en marcha y da soporte a las balanceadoras CIMAT, y capacita a su personal para que el balanceo se haga en su propia planta o taller. No balancea rotores de terceros.",
      },
    ],
    interes: "nueva-balanceadora",
    linea: "industrial",
    seo: {
      title: "Balanceadora industrial CIMAT | Máquina de balanceo dinámico | JEREN",
      description:
        "Balanceadora industrial CIMAT para balanceo dinámico y estático de rotores: horizontal, vertical, compacta sin fundación o automática, verificada según ISO 2953. Ingeniería de aplicación, importación, puesta en marcha y soporte desde Argentina.",
    },
  },
  {
    slug: "balanceadora-de-cardanes-y-ciguenales",
    rotor: "cardanes y cigüeñales",
    eyebrow: "Para talleres de cardanes y rectificadoras de motores",
    h1: "Balanceadora de cardanes, cigüeñales e inducidos CIMAT",
    subtitle:
      "Balanceadora de ejes y árboles de transmisión (balanceadora de cardán o flecha cardán, también llamada equilibradora de cardanes), balanceadora de cigüeñales y balanceadora de inducidos (armaduras de motores eléctricos), con soporte desde Argentina.",
    intro: [
      "Si su taller balancea cardanes de camión, semirremolque, tractores y cosechadoras o equipo pesado, cigüeñales de motores diésel o inducidos de motores eléctricos, la máquina se elige por el rotor y no por el número de modelo. CIMAT fabrica una línea específica para cada uno: la serie CMT-DS para árboles cardánicos de 1 a 4 tramos, la CMT-700 H2K para cigüeñales con estación de taladrado en máquina, y la línea horizontal universal para inducidos, armaduras y ejes con muñones.",
      "JEREN se ocupa de la ingeniería de aplicación, la importación, la puesta en marcha y la capacitación del personal sobre los rotores propios del taller. Indíquenos qué cardán, cigüeñal o inducido necesita balancear y le respondemos con la configuración que lo resuelve, con asesoramiento sin cargo.",
    ],
    bullets: [
      "Cardanes de hasta 4.600 mm de largo y 250 kg, con corrección en 4 planos simultáneos (serie CMT-DS).",
      "Cigüeñales de 7 a 700 kg sobre muñones de bancada, con distribución automática entre contrapesos (CMT-700 H2K).",
      "Inducidos, armaduras y ejes con muñones desde 5 kg en la línea horizontal, en versión compacta sin fundación (H2BS) o sobre bancada.",
    ],
    specLines: ["Cardanes y árboles de transmisión", "Cigüeñales"],
    lineasTexto:
      "Las dos líneas específicas de esta página. Los inducidos (armaduras de motores eléctricos) y los ejes con muñones van en la línea horizontal universal, de 5 a 20.000 kg, o en la compacta H2BS de 15 a 130 kg: sus rangos completos están en la tabla técnica.",
    imagenes: [
      {
        src: "/images/cimat/aplicacion-arbol-cardan.webp",
        alt: "Árbol de cardán completo con sus crucetas montado en una balanceadora horizontal CIMAT de bancada",
        width: 1400,
        height: 788,
        caption:
          "Árbol de cardán completo con sus crucetas, balanceado como conjunto en bancada horizontal.",
      },
    ],
    gradosCodigos: ["G16", "G6,3"],
    gradoNota:
      "G16 es el grado de referencia para ejes cardánicos según ISO 21940-11; G6,3 el de volantes y motores estándar. El grado alcanzable depende de la masa, la velocidad de servicio y el radio de corrección: lo confirmamos en la ingeniería de aplicación.",
    explicacion: {
      titulo: "Cómo se balancea un cardán y un cigüeñal en estas máquinas",
      intro:
        "Cada línea está pensada para la forma en que ese rotor se corrige en el taller, no adaptada de una máquina universal.",
      pasos: [
        {
          titulo: "Cardán completo, de 1 a 4 tramos",
          texto:
            "El árbol se monta armado sobre pedestales reforzados para la carga axial del estriado, y la CMT-DS lo hace girar hasta 5.000 rpm midiendo en 4 planos simultáneos.",
        },
        {
          titulo: "Corrección con fleje",
          texto:
            "El software convierte la masa de corrección en longitud de fleje a soldar, que es como se corrige un cardán en el taller: el operador no tiene que hacer la cuenta.",
        },
        {
          titulo: "Cigüeñal sobre sus muñones de bancada",
          texto:
            "En la CMT-700 H2K la corrección se distribuye automáticamente entre los contrapesos y se taladra con la estación móvil de la misma máquina.",
        },
        {
          titulo: "Reporte",
          texto:
            "El resultado queda documentado en reportes PDF, CSV o XLS, para entregarlo con el trabajo o cargarlo en el sistema de calidad.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué largo de cardán admite la balanceadora?",
        answer:
          "La serie CMT-DS admite árboles cardánicos de hasta 4.600 mm de largo, con tubo de hasta ø170 mm y hasta 250 kg, de 1 a 4 tramos, y balancea hasta 5.000 rpm con 4 planos de corrección simultáneos. El software convierte la masa de corrección en longitud de fleje a soldar, que es como se corrige en el taller de cardanes. Los pedestales están reforzados para la carga axial del estriado.",
      },
      {
        question: "¿Balancea el cigüeñal con el volante?",
        answer:
          "La CMT-700 H2K balancea cigüeñales de 7 a 700 kg apoyados sobre sus muñones de bancada, con distribución automática de la corrección entre contrapesos y estación de taladrado móvil en la misma máquina. El volante es un rotor con su propio grado de referencia (G6,3 según ISO 21940-11). Si necesita balancear el conjunto cigüeñal-volante, indíquelo en la consulta: la configuración y el utillaje se definen en la ingeniería de aplicación, con los rotores reales del taller.",
      },
    ],
    interes: "nueva-balanceadora",
    linea: "cardanes",
    seo: {
      title: "Balanceadora de cardanes, cigüeñales e inducidos CIMAT | JEREN",
      description:
        "Balanceadora de cardanes hasta 4.600 mm (serie CMT-DS), de cigüeñales de 7 a 700 kg (CMT-700 H2K) y de inducidos y ejes. Para talleres de cardanes y rectificadoras. Importación, puesta en marcha y soporte desde Argentina.",
    },
  },
  {
    slug: "balanceadora-de-ventiladores-e-impulsores",
    rotor: "ventiladores e impulsores",
    eyebrow: "Para fabricantes y reparadores de ventiladores, bombas y motores",
    h1: "Balanceadora de ventiladores e impulsores CIMAT",
    subtitle:
      "Balanceadora de rodetes, impulsores de bomba y ventiladores industriales, y balanceadora de rotores eléctricos (armaduras o inducidos, según cómo se los llame en su taller), con soporte desde Argentina.",
    intro: [
      "Un rodete de ventilador o un impulsor de bomba no tiene muñones: se balancea de pie, sobre una balanceadora vertical, con corrección en la misma estación por taladrado o fresado. Un rotor eléctrico —armadura o inducido— sí tiene muñones y se balancea en horizontal. CIMAT fabrica las dos líneas: la vertical CMT-V2 para discos, impulsores y rodetes, y la compacta horizontal H2BS, que se instala sin fundación ni obra civil y cubre rotores de 15 a 130 kg.",
      "JEREN define con usted la máquina y el utillaje a partir del rotor real —masa, diámetro, velocidad de servicio y grado exigido—, gestiona la importación y hace la puesta en marcha y la capacitación en su planta. Indíquenos qué ventilador, impulsor o rotor eléctrico necesita balancear y le respondemos con asesoramiento sin cargo.",
    ],
    bullets: [
      "Verticales de 15 a 500 kg y hasta ø1.100 mm, con adaptador de sujeción neumático y corrección en estación.",
      "Horizontal compacta H2BS de 15 a 130 kg y hasta ø700 mm, sin fundación, monofásica o trifásica.",
      "Grado G6,3 de ventiladores e impulsores certificable según ISO 21940-11, con máquina verificada según ISO 2953.",
    ],
    specLines: ["Verticales para discos e impulsores", "Compactas sin fundación"],
    lineasTexto:
      "La vertical para lo que no tiene muñones —rodetes, impulsores, discos— y la horizontal compacta para rotores eléctricos, armaduras e inducidos. Para ventiladores de mayor porte, la línea horizontal universal llega a 20.000 kg y ø2.200 mm.",
    imagenes: [
      {
        src: "/images/cimat/aplicacion-ventilador-industrial.webp",
        alt: "Rodete de ventilador industrial montado sobre el plato de una balanceadora vertical CIMAT",
        width: 1400,
        height: 403,
        caption:
          "Rodete de ventilador industrial sobre plato vertical: corrección por agregado o remoción de masa.",
      },
      {
        src: "/images/cimat/aplicacion-rotor-motor-electrico.webp",
        alt: "Rotor de motor eléctrico montado dentro de una balanceadora CIMAT encapsulada, con el HMI en columna al costado",
        width: 1400,
        height: 823,
        caption:
          "Rotor de motor eléctrico en balanceadora encapsulada, con medición y corrección en dos planos.",
      },
    ],
    gradosCodigos: ["G6,3", "G2,5"],
    gradoNota:
      "G6,3 es el grado de referencia de ventiladores comunes, impulsores de bomba y motores estándar; G2,5 el de ventiladores industriales y motores eléctricos de más de 950 rpm. El grado alcanzable depende de la masa, la velocidad de servicio y el radio de corrección: lo confirmamos en la ingeniería de aplicación.",
    explicacion: {
      titulo: "Cómo se balancea un rodete de ventilador en la balanceadora vertical",
      intro:
        "La pieza no se desmonta entre la medición y la corrección: es lo que acorta el ciclo cuando entran muchos rodetes iguales.",
      pasos: [
        {
          titulo: "Sujeción",
          texto:
            "El rodete o el impulsor se monta sobre el adaptador de la mesa, con sujeción neumática (6 bar) o manual. Un adaptador por familia de piezas reduce el armado entre una y la siguiente.",
        },
        {
          titulo: "Medición",
          texto:
            "La máquina hace girar la pieza con un motor AC con inversor y la unidad ROTORTEST calcula la masa y el ángulo de corrección en uno o dos planos.",
        },
        {
          titulo: "Corrección en estación",
          texto:
            "La corrección se hace en la misma estación, por taladrado o fresado, con aspiración de virutas y sin sacar la pieza de la máquina.",
        },
        {
          titulo: "Ejes y rotores eléctricos, en horizontal",
          texto:
            "Armaduras, inducidos y ejes tienen muñones: la balanceadora de ejes y de rotores eléctricos es la compacta H2BS, que se instala sin fundación y funciona con alimentación monofásica o trifásica.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Qué tamaño de rodete o impulsor admite?",
        answer:
          "La línea vertical CMT-V2 tiene modelos de 15, 30, 50, 100, 200 y 500 kg, con mesas de ø650, ø850 y ø1.100 mm según el modelo, adaptador de sujeción neumático (6 bar) o manual, y corrección en la misma estación por taladrado o fresado con aspiración de virutas. Para rodetes de mayor porte, la línea horizontal universal cubre de 5 a 20.000 kg y hasta ø2.200 mm.",
      },
      {
        question: "¿Sirve para rotores eléctricos, armaduras o inducidos?",
        answer:
          "Sí. Los rotores eléctricos —armaduras o inducidos— tienen muñones y se balancean en horizontal: la compacta H2BS cubre de 15 a 130 kg, muñones de 5 a 140 mm según modelo y diámetros de 200 a 700 mm, con precisión ISO 2953 de 0,1 a 0,2 µm, y se instala sin fundación. Para armaduras de mayor peso, la horizontal universal llega a 20.000 kg.",
      },
    ],
    interes: "nueva-balanceadora",
    linea: "ventiladores",
    seo: {
      title: "Balanceadora de ventiladores e impulsores CIMAT | JEREN",
      description:
        "Balanceadora de ventiladores, rodetes e impulsores (vertical, de 15 a 500 kg) y de rotores eléctricos, armaduras e inducidos (horizontal compacta sin fundación). Grado G6,3 según ISO 21940-11. Soporte desde Argentina.",
    },
  },
  {
    slug: "balanceadora-de-turbos",
    rotor: "turbos",
    eyebrow: "Para el taller de remanufactura de turbocompresores",
    h1: "Balanceadora de turbos CIMAT",
    subtitle:
      "También llamada equilibradora de turbos o balanceadora de turbinas: balancea el conjunto central (CHRA) del turbocompresor a la velocidad real de trabajo, hasta 300.000 rpm.",
    intro: [
      "El turbo vuelve del cliente silbando aunque se haya armado con piezas dentro de tolerancia: a más de cien mil revoluciones por minuto, un desbalance residual que en otro rotor sería despreciable se traduce en ruido, consumo de aceite y devolución en garantía. Por eso la balanceadora de turbos CIMAT balancea el conjunto central a la velocidad real de trabajo, con la curva de vibración contra velocidad y la posición angular del desbalance en pantalla.",
      "Hay dos máquinas según el flujo del taller: la serie CMT-VSR, core balancer de alta velocidad hasta 300.000 rpm, y la CMT-TR para el balanceo del núcleo a baja velocidad, de 4.000 a 40.000 rpm. JEREN importa la máquina, la pone en marcha y capacita al personal sobre los turbos reales del taller, con asesoramiento sin cargo desde la primera consulta.",
    ],
    bullets: [
      "Conjunto central (CHRA) hasta ø240 mm balanceado hasta 300.000 rpm, con residual mínimo de 0,05 g·mm (serie CMT-VSR).",
      "Núcleo de hasta 16 kg a 4.000 – 40.000 rpm en 2 planos, con unidades en mg y g·mm (CMT-TR).",
      "Grado G2,5 de turbocompresores según ISO 21940-11, con máquina verificada según ISO 2953.",
    ],
    specLines: ["Turbo — core balancer de alta velocidad", "Turbo — núcleo de baja velocidad"],
    lineasTexto:
      "Las dos máquinas de la línea turbo, con los rangos que publica el fabricante. Los bancos de flujo Turbo Test para el control funcional y la calibración de geometría variable se cotizan aparte.",
    imagenes: [
      {
        src: "/images/cimat/linea-turbo-core-balancer.webp",
        alt: "Máquina CIMAT de doble estación para turbocompresores, con los diagramas polares de desequilibrio en pantalla",
        width: 938,
        height: 902,
        caption:
          "Core balancer de doble estación, con los diagramas polares de desbalance en pantalla.",
      },
    ],
    gradosCodigos: ["G2,5"],
    gradoNota:
      "G2,5 es el grado de referencia de turbocompresores y turbinas según ISO 21940-11. En el conjunto central el fabricante publica el residual alcanzable en g·mm, que es lo que el taller certifica.",
    explicacion: {
      titulo: "Qué hace cada máquina en el taller de turbos",
      intro:
        "El núcleo y el conjunto central se balancean en máquinas distintas; el control funcional va aparte.",
      pasos: [
        {
          titulo: "Núcleo a baja velocidad",
          texto:
            "La CMT-TR balancea el núcleo de hasta 16 kg entre 4.000 y 40.000 rpm, en 2 planos, accionada con aire comprimido a 8 bar y con lectura en mg o g·mm.",
        },
        {
          titulo: "Conjunto central a velocidad real",
          texto:
            "El CHRA armado se fija en la placa adaptadora con dos abrazaderas y la CMT-VSR lo acelera con aire a 8 bar hasta la velocidad de trabajo, hasta 300.000 rpm.",
        },
        {
          titulo: "Lectura del desbalance",
          texto:
            "La pantalla muestra la curva de vibración contra velocidad con la posición angular del desbalance, y la máquina calcula el punto de corrección.",
        },
        {
          titulo: "Control funcional",
          texto:
            "Los bancos de flujo Turbo Test controlan el funcionamiento del turbo y calibran la geometría variable. Se cotizan aparte.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Balancea el CHRA a velocidad real?",
        answer:
          "Sí. La serie CMT-VSR balancea el conjunto central del turbocompresor a la velocidad real de trabajo, hasta 300.000 rpm, accionado por aire comprimido a 8 bar. La máquina muestra la curva de vibración contra velocidad con la posición angular del desbalance y calcula el punto de corrección automáticamente. El residual mínimo es de 0,05 g·mm y la relación de reducción (URR) es de al menos 95% en la versión Big Basic; admite núcleos de hasta ø240 mm y ruedas de compresor de hasta ø179 mm en la versión Big.",
      },
      {
        question: "¿Qué diferencia hay entre la CMT-VSR y la CMT-TR?",
        answer:
          "La CMT-VSR es el core balancer de alta velocidad: balancea el conjunto central armado, a la velocidad real, hasta 300.000 rpm, en 7 configuraciones. La CMT-TR balancea el núcleo a baja velocidad, de 4.000 a 40.000 rpm, en 2 planos, con núcleos de hasta 16 kg y precisión de 0,02 a 0,3 g·mm en camión ligero y de 0,15 a 0,9 g·mm en camión pesado. Cuál conviene depende del volumen y del tipo de turbo que entra al taller: lo definimos en la ingeniería de aplicación.",
      },
    ],
    interes: "nueva-balanceadora",
    linea: "turbo",
    seo: {
      title: "Balanceadora de turbos CIMAT (equilibradora de turbos) | JEREN",
      description:
        "Balanceadora de turbos CIMAT: conjunto central (CHRA) balanceado a velocidad real hasta 300.000 rpm, residual mínimo 0,05 g·mm. Serie CMT-VSR y CMT-TR. Importación, puesta en marcha y soporte desde Argentina.",
    },
  },
  {
    slug: "retrofit-de-balanceadoras",
    rotor: "retrofit de balanceadoras",
    eyebrow: "Para plantas y talleres con una balanceadora en uso",
    h1: "Modernización de balanceadoras: retrofit con ROTORTEST de CIMAT",
    subtitle:
      "Retrofit de balanceadoras existentes —también llamado modernización o actualización de la electrónica de medición—, para máquinas CIMAT y de otras marcas, con soporte desde Argentina.",
    intro: [
      "En una balanceadora, la mecánica —bancada, soportes y accionamiento— dura décadas; la electrónica de medición no. Cuando los sensores fallan, no hay repuestos para la unidad de medición o el software corre en una computadora que ya nadie puede reparar, la máquina queda parada aunque la bancada esté sana. El retrofit reemplaza solo esa parte: sensores, unidad de medición y software, y la máquina vuelve a medir con electrónica actual.",
      "CIMAT moderniza balanceadoras con ROTORTEST, la misma unidad de medición de sus máquinas nuevas, también sobre equipos de otras marcas. JEREN evalúa su máquina con usted, confirma con fábrica la compatibilidad para ese modelo y le envía la propuesta, con asesoramiento sin cargo.",
    ],
    bullets: [
      "Se conserva la mecánica —bancada, soportes y accionamiento— y se reemplaza la electrónica de medición: sensores, unidad de medición y software ROTORTEST.",
      "Para balanceadoras CIMAT y de otras marcas, como Schenck, Hofmann, CEMB o de fabricación nacional; la compatibilidad se confirma con fábrica para cada modelo.",
      "Medición en uno o dos planos con el mismo software de las balanceadoras CIMAT nuevas, con reporte del resultado.",
    ],
    specLines: [],
    lineasTexto: "",
    imagenes: [
      {
        src: "/images/cimat/detalle-medicion-portaherramientas.webp",
        alt: "Detalle de un portaherramientas sujeto en el husillo de una balanceadora CIMAT, con los sensores de medición",
        width: 1400,
        height: 1044,
        caption: "Los sensores y la unidad de medición son la parte que el retrofit reemplaza.",
      },
    ],
    gradosCodigos: [],
    gradoNota: "",
    explicacion: {
      titulo: "Cómo se hace el retrofit de una balanceadora",
      intro: "El punto de partida es su máquina, no un kit de catálogo.",
      pasos: [
        {
          titulo: "Evaluación",
          texto:
            "Con la marca, el modelo, fotos de la placa y de la unidad de medición actual y los rotores que balancea, revisamos el estado de la mecánica y confirmamos con fábrica la compatibilidad.",
        },
        {
          titulo: "Propuesta",
          texto:
            "Le enviamos el alcance —sensores, unidad de medición y software— con plazo y condiciones. Si la mecánica no justifica la inversión, se lo decimos y lo comparamos con una máquina nueva.",
        },
        {
          titulo: "Instalación",
          texto:
            "Se reemplaza la electrónica sobre la máquina en su planta, sin cambiar la bancada ni la fundación, y se capacita al personal en el software ROTORTEST.",
        },
        {
          titulo: "Control y reporte",
          texto:
            "Una corrida de control con rotor de prueba confirma la medición, y la máquina queda emitiendo el reporte de cada balanceo.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Conviene modernizar la balanceadora o comprar una nueva?",
        answer:
          "Conviene modernizar cuando la mecánica está sana y la máquina sigue cubriendo los rotores que usted balancea: el retrofit le devuelve la medición sin cambiar la bancada ni la fundación. Si cambiaron los rotores, necesita otro rango de peso o quiere automatizar la corrección, conviene una máquina nueva. Lo definimos en la evaluación, con su máquina y sus rotores.",
      },
      {
        question: "¿Qué datos necesito para pedir la evaluación?",
        answer:
          "Marca, modelo y año de la máquina, fotos de la placa y de la unidad de medición actual, y qué rotores balancea: tipo, peso y velocidad. Si no tiene todos los datos, escríbanos igual y los completamos juntos.",
      },
      {
        question: "¿JEREN presta el servicio de balanceo?",
        answer:
          "No. JEREN moderniza y vende balanceadoras, las pone en marcha y capacita a su personal para que el balanceo se haga en su propia planta o taller. No balancea rotores de terceros.",
      },
    ],
    interes: "modernizacion",
    linea: "retrofit",
    seo: {
      title: "Retrofit de balanceadoras con ROTORTEST | Modernización CIMAT | JEREN",
      description:
        "Modernización de balanceadoras existentes, CIMAT y de otras marcas: se conserva la mecánica y se reemplaza la electrónica de medición por ROTORTEST de CIMAT. Evaluación sin cargo y soporte desde Argentina.",
    },
  },
  {
    // Destino de los grupos "Balanceo en sitio" (22/12/2026): tenían el mejor
    // CTR de la cuenta y caían en /cimat, que casi no nombra la portátil.
    // No hay fila en `specRows` ni foto propia de la SmaRT: la página no
    // publica capacidades; solo lo que ya decía `balanceoCampo` y las FAQ.
    slug: "balanceadora-portatil",
    rotor: "balanceo en sitio",
    eyebrow: "Para balancear en sitio, sin desmontar el rotor",
    h1: "Balanceadora portátil CIMAT",
    subtitle:
      "También llamada balanceador dinámico portátil o equipo de balanceo dinámico portátil: la SmaRT mide y corrige el desbalance en sitio (in situ), con el rotor montado en su propia máquina.",
    intro: [
      "Hay rotores que no conviene o no se pueden llevar al taller: el ventilador de mina, el rotor en boca de pozo, el secadero. Desmontarlos y trasladarlos significa días de parada. La balanceadora portátil SmaRT de CIMAT es el equipo de balanceo en campo para esos casos: mide y corrige el desbalance con el rotor montado en su propia máquina, en horas de parada en lugar de días.",
      "Además de balancear, la SmaRT evalúa la severidad de vibración según DIN ISO 10816-3 y documenta los resultados, de modo que el trabajo queda respaldado ante el cliente o ante mantenimiento. JEREN define con usted la configuración a partir de los rotores que balancea, gestiona la importación y capacita a su personal, con asesoramiento sin cargo desde la primera consulta.",
    ],
    bullets: [
      "Mide y corrige el desbalance con el rotor montado, sin desmontarlo ni trasladarlo.",
      "Evalúa la severidad de vibración según DIN ISO 10816-3 y documenta los resultados.",
      "Importación, capacitación y soporte de JEREN desde Argentina para toda la región.",
    ],
    specLines: [],
    lineasTexto: "",
    imagenes: [
      {
        src: "/images/cimat/aplicacion-ventilador-industrial.webp",
        alt: "Rodete de ventilador industrial montado sobre el plato de una balanceadora vertical CIMAT",
        width: 1400,
        height: 403,
        caption:
          "El ventilador industrial es el caso típico de balanceo en sitio. En la foto, el mismo rodete sobre una balanceadora vertical de taller.",
      },
    ],
    gradosCodigos: [],
    gradoNota: "",
    explicacion: {
      titulo: "Cómo se balancea en sitio con la portátil",
      intro: "El rotor no sale de su máquina: el equipo va hasta donde está.",
      pasos: [
        {
          titulo: "Medición con el rotor montado",
          texto:
            "La SmaRT mide el desbalance con el rotor en su propia máquina, sin desmontarlo ni llevarlo al taller.",
        },
        {
          titulo: "Corrección en el lugar",
          texto:
            "El desbalance se corrige ahí mismo, en horas de parada en lugar de los días que lleva desmontar y trasladar.",
        },
        {
          titulo: "Evaluación de la vibración",
          texto:
            "El equipo evalúa la severidad de vibración según DIN ISO 10816-3, la norma con la que mantenimiento juzga el estado de la máquina.",
        },
        {
          titulo: "Resultados documentados",
          texto:
            "Los resultados quedan documentados, para entregar al cliente o archivar en el historial del equipo.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Se puede balancear sin desmontar el rotor?",
        answer:
          "Sí. La balanceadora portátil SmaRT mide y corrige el desbalance con el rotor montado en su propia máquina y evalúa la severidad de vibración según DIN ISO 10816-3, con documentación de resultados. Es la opción para ventiladores de mina, rotores en boca de pozo o secaderos, donde el equipo no se puede mover.",
      },
      {
        question: "¿Cuándo conviene una portátil y cuándo una balanceadora de taller?",
        answer:
          "La portátil resuelve el rotor que no se puede mover. La balanceadora de taller permite recibir rotores de distintas plantas y entregar un certificado de grado según ISO 21940-11. Muchas empresas de servicio trabajan con las dos: la portátil para el balanceo en sitio que ya hacen y una horizontal universal para lo que hoy tercerizan. Lo definimos con usted según los rotores que balancea.",
      },
      {
        question: "¿JEREN presta el servicio de balanceo en sitio?",
        answer:
          "No. JEREN vende la balanceadora portátil y capacita a su personal para que el balanceo lo haga su propio equipo. No balancea rotores de terceros.",
      },
    ],
    faqTitulo: "Lo que se pregunta sobre la balanceadora portátil",
    interes: "balanceo-de-campo",
    linea: "portatil",
    seo: {
      title: "Balanceadora portátil CIMAT SmaRT | Balanceo en sitio | JEREN",
      description:
        "Balanceadora portátil CIMAT SmaRT: equipo de balanceo dinámico portátil que mide y corrige el desbalance en sitio, con el rotor montado. Evaluación de vibración según DIN ISO 10816-3. Importación, capacitación y soporte de JEREN.",
    },
  },
  {
    // Página de país, no de rotor: reusa la plantilla porque el recorrido es el
    // mismo (argumento, líneas, grado, cómo se trabaja, formulario). JEREN
    // atiende México por decisión de Ariel del 15/10; el alcance territorial por
    // escrito de CIMAT sigue pendiente, así que acá no se dice "representante
    // oficial en México".
    slug: "mexico",
    rotor: "balanceadoras para México",
    eyebrow: "Para talleres y plantas de México",
    h1: "Balanceadora industrial CIMAT en México: máquina de balanceo dinámico",
    subtitle:
      "Máquina balanceadora para talleres de turbocargadores, rebobinado de motores, rectificadoras y autopartistas del Bajío, Monterrey y todo México: balanceadora dinámica de rotores, horizontal o vertical, o equipo de balanceo dinámico específico para su pieza, con ingeniería de aplicación, puesta en marcha y soporte de JEREN.",
    intro: [
      "CIMAT fabrica balanceadoras en Bydgoszcz, Polonia, desde 1987 y se dedica solo al balanceo: horizontales para rotores con muñones, verticales para discos e impulsores, líneas específicas para turbocargadores, cigüeñales y flechas cardán, y celdas automáticas para producción en serie. La máquina se elige por el rotor —masa, geometría, velocidad de servicio y grado exigido—, no por un número de modelo. Una balanceadora industrial mide el desbalance de un rotor mientras gira y le indica al operador cuánta masa agregar o quitar, y en qué ángulo, en cada plano de corrección.",
      "JEREN atiende México para CIMAT: define la configuración con usted, le envía la propuesta y se ocupa de la puesta en marcha y la capacitación en su planta. La máquina se exporta desde fábrica y usted la importa con su agente aduanal; el soporte de software y medición es remoto, por el router Wi-Fi integrado en la unidad de medición.",
    ],
    bullets: [
      "Talleres de turbocargadores: conjunto central (CHRA) hasta 300.000 rpm con la serie CMT-VSR y núcleo de hasta 16 kg con la CMT-TR.",
      "Rebobinado de motores: balanceadora de rotores eléctricos horizontal, compacta sin fundación para inducidos y armaduras desde 15 kg, o sobre bancada hasta 20.000 kg.",
      "Rectificadoras: cigüeñales de 7 a 700 kg con taladrado en la misma máquina (CMT-700 H2K); flechas cardán de hasta 4.600 mm (serie CMT-DS).",
      "¿Ya tiene una balanceadora? El retrofit con ROTORTEST moderniza la electrónica de medición sin cambiar la mecánica, también en máquinas de otras marcas.",
    ],
    specLines: [
      "Turbo — core balancer de alta velocidad",
      "Compactas sin fundación",
      "Horizontales universales sobre bancada",
      "Cigüeñales",
    ],
    lineasTexto:
      "Las líneas que más se usan en talleres de turbos, rebobinado y rectificado, con los rangos que publica el fabricante. Verticales, flechas cardán, el balanceador de núcleo de turbo y wheelsets están en la tabla técnica completa; las celdas automáticas se configuran por proyecto.",
    imagenes: [
      {
        src: "/images/cimat/linea-horizontal-universal-bancada.webp",
        alt: "Balanceadora industrial horizontal CIMAT sobre bancada larga, con un tambor de gran diámetro montado entre soportes",
        width: 1167,
        height: 785,
        caption: "Balanceadora horizontal universal: el rotor gira apoyado sobre sus muñones.",
      },
    ],
    gradosCodigos: ["G2,5", "G6,3"],
    gradoNota:
      "G2,5 es el grado de referencia de turbocargadores, turbinas y motores eléctricos de más de 950 rpm; G6,3 el de impulsores, volantes, rodillos y motores estándar, según ISO 21940-11. El grado alcanzable depende de la masa, la velocidad de servicio y el radio de corrección: lo confirmamos en la ingeniería de aplicación.",
    explicacion: {
      titulo: "Cómo se compra una balanceadora CIMAT desde México",
      intro: "Del rotor a la máquina funcionando en su planta, en cuatro pasos.",
      pasos: [
        {
          titulo: "Aplicación",
          texto:
            "Nos cuenta qué rotores balancea —tipo, peso, velocidad y grado— y definimos línea, modelo y utillaje. Asesoramiento sin cargo.",
        },
        {
          titulo: "Propuesta",
          texto:
            "Le enviamos la cotización dentro de las 48 horas hábiles, con plazo de entrega, garantía y condiciones de pago.",
        },
        {
          titulo: "Importación",
          texto:
            "La máquina se exporta desde fábrica y usted la importa con su agente aduanal. Le pasamos la documentación técnica y comercial que necesita.",
        },
        {
          titulo: "Puesta en marcha",
          texto:
            "Técnicos de JEREN instalan, calibran y capacitan a su personal en planta; después, soporte remoto de software y medición.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Quién atiende en México?",
        answer:
          "JEREN, desde Argentina: ingeniería de aplicación, propuesta, puesta en marcha y capacitación en su planta, y soporte remoto de software y medición por el router Wi-Fi de la unidad de medición. Escríbanos por el formulario o por WhatsApp y le respondemos el día hábil siguiente.",
      },
      {
        question: "¿Quién importa la máquina?",
        answer:
          "Usted, con su agente aduanal. La máquina se exporta desde la fábrica de CIMAT en Polonia y le entregamos la documentación que pide la importación. El costo de importación depende de la fracción arancelaria y de su régimen: conviene que lo confirme su agente aduanal con la cotización en mano.",
      },
      {
        question: "¿JEREN presta el servicio de balanceo?",
        answer:
          "No. JEREN vende, pone en marcha y da soporte a las balanceadoras CIMAT, y capacita a su personal para que el balanceo se haga en su propio taller o planta. No balancea rotores de terceros.",
      },
    ],
    faqTitulo: "Lo que se pregunta desde México",
    interes: "nueva-balanceadora",
    linea: "mexico",
    seo: {
      title: "Balanceadora industrial CIMAT en México | Máquina de balanceo dinámico | JEREN",
      description:
        "Balanceadora industrial y dinámica CIMAT para talleres de turbocargadores, rebobinado de motores, rectificadoras y autopartistas en México. Ingeniería de aplicación, cotización en 48 horas, puesta en marcha y capacitación en planta.",
    },
  },
  {
    // Página de país para el Perú. CIMAT incluye el Perú en el alcance de JEREN
    // (Ariel, 27/10/2026); el contacto sale por el mismo WhatsApp y la misma
    // casilla que Argentina. En el Perú el balanceo industrial lo hacen sobre
    // todo empresas de servicio (en sitio con equipo portátil o recibiendo
    // rotores en taller): son el comprador principal de una balanceadora, no la
    // competencia, y por eso la página abre con ellas. Vocabulario local: "el
    // Perú", eje cardán, agente de aduana, SUNAT, DAM, IGV, ad valorem. Sin
    // "exclusivo", sin stock local prometido y sin casos inventados: lo que
    // falte lo aporta Fabián.
    slug: "peru",
    rotor: "balanceadoras para el Perú",
    eyebrow: "Para empresas de servicio, talleres y plantas del Perú",
    h1: "Balanceadoras industriales CIMAT en el Perú",
    subtitle:
      "Máquinas de balanceo dinámico para empresas de servicio de balanceo, talleres de turbos y rebobinado, y plantas de minería, pesca, cemento y agroindustria en Lima, Callao, Arequipa, Trujillo y todo el Perú, con ingeniería de aplicación, puesta en marcha y soporte de JEREN.",
    intro: [
      "CIMAT fabrica balanceadoras en Bydgoszcz, Polonia, desde 1987 y se dedica solo al balanceo: horizontales para rotores con muñones, verticales para discos e impulsores, líneas específicas para turbocargadores, cigüeñales y ejes cardán, la portátil SmaRT para balancear en sitio y celdas automáticas para producción en serie. La máquina se elige por el rotor —masa, geometría, velocidad de servicio y grado exigido—, no por un número de modelo. Cada balanceadora industrial CIMAT de taller es una máquina de balanceo dinámico: una balanceadora dinámica de rotores que mide el desbalance mientras la pieza gira e indica cuánta masa agregar o quitar, y en qué ángulo.",
      "En el Perú buena parte del balanceo industrial lo hacen empresas de servicio que van a la planta con equipo portátil o reciben rotores en su taller. Una balanceadora propia les permite hacer en taller, con certificado de grado, lo que hoy se terceriza o se resuelve en campo: rotores de ventiladores de mina y de secado, bombas de pulpa, poleas, zarandas, motores rebobinados, turbos. JEREN define la configuración con usted, le envía la propuesta y se ocupa de la puesta en marcha y la capacitación en su taller o planta; el soporte de software y medición es remoto, por el router Wi-Fi integrado en la unidad de medición.",
    ],
    bullets: [
      "Empresas de servicio de balanceo: horizontales universales sobre bancada para recibir en taller rotores de unos pocos kilos a 20.000 kg, y la portátil SmaRT para el balanceo en sitio que ya hacen, con evaluación de vibración según DIN ISO 10816-3 y reporte para el cliente.",
      "Minería y plantas de proceso: rotores de ventiladores de mina y de secado, bombas de pulpa, poleas, zarandas y motores eléctricos de gran porte; grado G6,3 o G2,5 según ISO 21940-11, con el certificado que exige el área de mantenimiento.",
      "Pesca, azúcar, cemento y agroindustria: rotores de secadores, centrífugas, separadoras, ventiladores de tiro y rodillos de plantas de harina de pescado, ingenios, cementeras y aceiteras.",
      "Talleres de turbocargadores: conjunto central (CHRA) hasta 300.000 rpm con la serie CMT-VSR y núcleo de hasta 16 kg con la CMT-TR.",
      "Rebobinado y rectificado: horizontales compactas sin fundación para inducidos y armaduras desde 15 kg; cigüeñales de 7 a 700 kg con taladrado en la misma máquina (CMT-700 H2K); ejes cardán de hasta 4.600 mm (serie CMT-DS).",
      "¿Ya tiene una balanceadora? El retrofit con ROTORTEST moderniza la electrónica de medición sin cambiar la mecánica, también en máquinas de otras marcas.",
    ],
    specLines: [
      "Horizontales universales sobre bancada",
      "Compactas sin fundación",
      "Turbo — core balancer de alta velocidad",
      "Cigüeñales",
    ],
    lineasTexto:
      "Las líneas que más se usan en empresas de servicio de balanceo, mantenimiento minero e industrial, talleres de turbos, rebobinado y rectificado, con los rangos que publica el fabricante. Verticales, ejes cardán, la portátil SmaRT, el balanceador de núcleo de turbo y wheelsets están en la tabla técnica completa; las celdas automáticas se configuran por proyecto.",
    imagenes: [
      {
        src: "/images/cimat/linea-horizontal-universal-bancada.webp",
        alt: "Balanceadora industrial horizontal CIMAT sobre bancada larga, con un tambor de gran diámetro montado entre soportes",
        width: 1167,
        height: 785,
        caption: "Balanceadora horizontal universal: el rotor gira apoyado sobre sus muñones. Es la máquina de un taller de servicio que recibe rotores de distintas plantas.",
      },
    ],
    gradosCodigos: ["G2,5", "G6,3"],
    gradoNota:
      "G2,5 es el grado de referencia de turbocargadores, turbinas y motores eléctricos de más de 950 rpm; G6,3 el de ventiladores de mina y de proceso, impulsores de bombas, poleas, volantes, rodillos y motores estándar, según ISO 21940-11. El grado alcanzable depende de la masa, la velocidad de servicio y el radio de corrección: lo confirmamos en la ingeniería de aplicación, y la máquina lo documenta en cada rotor.",
    explicacion: {
      titulo: "Cómo se compra una balanceadora CIMAT desde el Perú",
      intro: "Del rotor a la máquina funcionando en su taller o planta, en cuatro pasos.",
      pasos: [
        {
          titulo: "Aplicación",
          texto:
            "Nos cuenta qué rotores balancea —tipo, peso, velocidad, grado y cuántos por mes— y definimos línea, modelo y utillaje. Asesoramiento sin cargo, por WhatsApp o videollamada.",
        },
        {
          titulo: "Propuesta",
          texto:
            "Le enviamos la cotización dentro de las 48 horas hábiles, con plazo de entrega desde fábrica, garantía y condiciones de pago.",
        },
        {
          titulo: "Importación",
          texto:
            "La venta es EXW fábrica de CIMAT en Polonia. Su agente de aduana realiza la tramitación ante la SUNAT y el transporte de la máquina; le entregamos la factura, la lista de empaque, la documentación de origen y la ficha técnica.",
        },
        {
          titulo: "Puesta en marcha",
          texto:
            "Técnicos de JEREN viajan a su taller o planta, instalan, calibran y capacitan a su personal; después, soporte remoto de software y medición por el router Wi-Fi de la unidad de medición.",
        },
      ],
    },
    faqs: [
      {
        question: "¿Quién atiende en el Perú?",
        answer:
          "JEREN, desde Argentina: ingeniería de aplicación, propuesta, puesta en marcha y capacitación en su taller o planta, y soporte remoto de software y medición. Escríbanos por el formulario o por WhatsApp y le respondemos el día hábil siguiente. Lima está dos horas detrás de Buenos Aires: le contestamos en su horario de oficina.",
      },
      {
        question: "¿Quién importa la máquina?",
        answer:
          "La cotización y la venta son EXW fábrica de CIMAT en Polonia. Su agente de aduana realiza la tramitación ante la SUNAT y el transporte de la máquina; nosotros le entregamos la factura, la lista de empaque, la documentación de origen y la ficha técnica.",
      },
      {
        question: "Somos una empresa de servicio de balanceo. ¿Nos conviene una máquina propia?",
        answer:
          "Si hoy tercerizan rotores que no pueden balancear en campo, o rechazan trabajos por falta de máquina, sí: una horizontal universal les permite recibir rotores de distintas plantas en su taller y entregar un certificado de grado según ISO 21940-11. La portátil SmaRT cubre el balanceo en sitio que ya hacen. Cuéntenos qué rotores y cuántos por mes, y le decimos qué máquina y con qué utillaje.",
      },
      {
        question: "¿Y los repuestos y el soporte después de la puesta en marcha?",
        answer:
          "El soporte de software y medición es remoto, por el router Wi-Fi integrado en la unidad de medición, y los repuestos se gestionan desde fábrica a través de JEREN. En la cotización le detallamos la garantía y el kit de repuestos críticos recomendado para su máquina.",
      },
    ],
    faqTitulo: "Lo que se pregunta desde el Perú",
    heroPais: {
      subtitulo:
        "Máquinas de balanceo dinámico para empresas de servicio de balanceo, talleres de turbos y rebobinado, y plantas de minería, pesca y agroindustria en todo el Perú. Ingeniería de aplicación, puesta en marcha y soporte de JEREN.",
      claims: [
        "Rotores de unos pocos kilos a 20.000 kg, balanceados en taller con certificado de grado según ISO 21940-11.",
        "Turbos hasta 300.000 rpm, cigüeñales, ejes cardán y la portátil SmaRT para seguir balanceando en sitio.",
        "Cotización en 48 h hábiles, puesta en marcha y capacitación en su planta, soporte remoto desde Argentina.",
      ],
      cifras: [
        { fuente: "Fabricante", valor: "Desde 1987", etiqueta: "CIMAT fabrica solo balanceadoras, en Bydgoszcz, Polonia" },
        { fuente: "Capacidad", valor: "20.000 kg", etiqueta: "peso máximo de rotor en las horizontales sobre bancada" },
        { fuente: "Turbos", valor: "300.000 rpm", etiqueta: "conjunto central de turbo en la serie CMT-VSR" },
        { fuente: "Propuesta", valor: "48 h hábiles", etiqueta: "cotización con plazo de entrega, garantía y condiciones de pago" },
      ],
      imagen: {
        src: "/images/cimat/hero-balanceadora-horizontal-rodillo.webp",
        alt: "Balanceadora horizontal CIMAT de gran porte con un rodillo cilíndrico montado entre los soportes de la bancada",
        width: 2000,
        height: 1150,
        caption: "Horizontal de gran porte: la máquina de un taller de servicio que recibe rotores de distintas plantas.",
      },
      pais: "PE",
    },
    interes: "nueva-balanceadora",
    linea: "peru",
    seo: {
      title: "Balanceadoras industriales CIMAT en el Perú | Servicio de balanceo, minería y turbos | JEREN",
      description:
        "Balanceadoras CIMAT para empresas de servicio de balanceo, talleres de turbos y rebobinado y plantas de minería, pesca y agroindustria en el Perú. Ingeniería de aplicación, cotización en 48 horas, importación con su agente de aduana, puesta en marcha y capacitación.",
    },
  },
]

/** Enlaces de la navegación secundaria de la landing, uno por rotor, con la palabra literal. */
export const rotorNav = rotores.map((r) => ({
  label: r.h1.replace(" CIMAT", ""),
  href: `/cimat/${r.slug}`,
}))

// ── SEO ──────────────────────────────────────────────────────────────────────

export const seo = {
  title: "Balanceadoras industriales CIMAT en Argentina | JEREN",
  description:
    "Balanceadora industrial CIMAT para balanceo dinámico y estático de rotores, con ingeniería de aplicación, importación, puesta en marcha, capacitación y soporte desde Argentina para toda la región. JEREN SRL, representante oficial de CIMAT.",
  keywords: [
    "balanceadora industrial",
    "balanceo dinámico de rotores",
    "máquina de balanceo dinámico",
    "balanceadora CIMAT",
    "balanceadora portátil SmaRT",
    "balanceo in situ",
    "ISO 21940",
    "ISO 1940-1",
    "grado de calidad de balanceo G2.5",
    "balanceo de turbinas",
    "balanceo de rotores de bomba",
    "balanceo de impulsores",
    "balanceo de ventiladores industriales",
    "balanceo de cigüeñales",
    "balanceo de rodillos",
    "balanceo de turbocompresores",
    "equilibrado dinámico",
  ],
  canonical: "https://www.jeren.com/cimat",
}
